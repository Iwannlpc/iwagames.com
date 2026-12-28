var he=1001,cl=1003,ll=1006,hl=1008,i=1009,a=1014,o=1015,s=1016,c=1023,l=1026,u=1027,d=1030,f=2300,p=`srgb`,m=`srgb-linear`,h=`linear`,g=`srgb`;function _(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var v={};function y(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function b(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function x(...e){e=b(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function S(...e){e=b(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function C(...e){let t=e.join(` `);t in v||(v[t]=!0,x(...e))}var w={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},T=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},E=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),D=Math.PI/180,O=180/Math.PI;function k(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(E[e&255]+E[e>>8&255]+E[e>>16&255]+E[e>>24&255]+`-`+E[t&255]+E[t>>8&255]+`-`+E[t>>16&15|64]+E[t>>24&255]+`-`+E[n&63|128]+E[n>>8&255]+`-`+E[n>>16&255]+E[n>>24&255]+E[r&255]+E[r>>8&255]+E[r>>16&255]+E[r>>24&255]).toLowerCase()}function A(e,t,n){return Math.max(t,Math.min(n,e))}function j(e,t,n){return(1-n)*e+n*t}function M(e){return 2**Math.floor(Math.log2(e))}function N(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(A(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},F=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:x(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(A(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(R.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(R.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this.z=A(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this.z=A(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return L.copy(this).projectOnVector(e),this.sub(L)}reflect(e){return this.sub(L.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(A(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},L=new I,R=new F,z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return C(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ee.makeScale(e,t)),this}rotate(e){return C(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ee.makeRotation(-e)),this}translate(e,t){return C(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ee.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ee=new z,te=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ne=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),B=function(){let e={enabled:!0,workingColorSpace:m,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=V(e.r),e.g=V(e.g),e.b=V(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=re(e.r),e.g=re(e.g),e.b=re(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?h:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[m]:{primaries:t,whitePoint:r,transfer:h,toXYZ:te,fromXYZ:ne,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:p},outputColorSpaceConfig:{drawingBufferColorSpace:p}},[p]:{primaries:t,whitePoint:r,transfer:g,toXYZ:te,fromXYZ:ne,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:p}}}),e}();function V(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function re(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var H,ie=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{H===void 0&&(H=_(`canvas`)),H.width=e.width,H.height=e.height;let t=H.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=H}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=V(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(V(t[e]/255)*255):t[e]=V(t[e]);return{data:t,width:e.width,height:e.height}}return x(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ae=0,oe=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ae++}),this.uuid=k(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(se(r[t].image)):e.push(se(r[t]))}else e=se(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ie.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(x(`Texture: Unable to serialize Texture.`),{})}var ce=0,le=new I,ue=class e extends T{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=he,a=he,o=ll,s=hl,l=c,u=i,d=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ce++}),this.uuid=k(),this.name=``,this.source=new oe(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(le).x}get height(){return this.source.getSize(le).y}get depth(){return this.source.getSize(le).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){x(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?x(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case he:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case he:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ue.DEFAULT_IMAGE=null,ue.DEFAULT_MAPPING=300,ue.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=A(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this.z=A(this.z,e.z,t.z),this.w=A(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this.z=A(this.z,e,t),this.w=A(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fe=class extends T{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ll,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new de(0,0,e,t),this.scissorTest=!1,this.viewport=new de(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ue({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ll,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oe(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pe=class extends fe{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},me=class extends ue{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cl,this.minFilter=cl,this.wrapR=he,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ue{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cl,this.minFilter=cl,this.wrapR=he,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ge=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_e.setFromMatrixColumn(e,0).length(),i=1/_e.setFromMatrixColumn(e,1).length(),a=1/_e.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tt,e,nt)}lookAt(e,t,n){let r=this.elements;return G.subVectors(e,t),G.lengthSq()===0&&(G.z=1),G.normalize(),U.crossVectors(n,G),U.lengthSq()===0&&(Math.abs(n.z)===1?G.x+=1e-4:G.z+=1e-4,G.normalize(),U.crossVectors(n,G)),U.normalize(),W.crossVectors(G,U),r[0]=U.x,r[4]=W.x,r[8]=G.x,r[1]=U.y,r[5]=W.y,r[9]=G.y,r[2]=U.z,r[6]=W.z,r[10]=G.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_e.set(r[0],r[1],r[2]).length(),o=_e.set(r[4],r[5],r[6]).length(),s=_e.set(r[8],r[9],r[10]).length();i<0&&(a=-a),et.copy(this);let c=1/a,l=1/o,u=1/s;return et.elements[0]*=c,et.elements[1]*=c,et.elements[2]*=c,et.elements[4]*=l,et.elements[5]*=l,et.elements[6]*=l,et.elements[8]*=u,et.elements[9]*=u,et.elements[10]*=u,t.setFromRotationMatrix(et),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_e=new I,et=new ge,tt=new I(0,0,0),nt=new I(1,1,1),U=new I,W=new I,G=new I,rt=new ge,it=new F,at=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(A(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-A(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(A(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-A(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(A(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-A(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:x(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return it.setFromEuler(this),this.setFromQuaternion(it,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};at.DEFAULT_ORDER=`XYZ`;var ot=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},st=0,ct=new I,lt=new F,K=new ge,ut=new I,dt=new I,ft=new I,q=new F,pt=new I(1,0,0),mt=new I(0,1,0),ht=new I(0,0,1),gt={type:`added`},_t={type:`removed`},en={type:`childadded`,child:null},tn={type:`childremoved`,child:null},nn=!0,rn=!0,an=class e extends T{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=k(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new at,r=new F,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new z}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=nn,this.matrixWorldAutoUpdate=rn,this.matrixWorldNeedsUpdate=!1,this.layers=new ot,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lt.setFromAxisAngle(e,t),this.quaternion.multiply(lt),this}rotateOnWorldAxis(e,t){return lt.setFromAxisAngle(e,t),this.quaternion.premultiply(lt),this}rotateX(e){return this.rotateOnAxis(pt,e)}rotateY(e){return this.rotateOnAxis(mt,e)}rotateZ(e){return this.rotateOnAxis(ht,e)}translateOnAxis(e,t){return ct.copy(e).applyQuaternion(this.quaternion),this.position.add(ct.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pt,e)}translateY(e){return this.translateOnAxis(mt,e)}translateZ(e){return this.translateOnAxis(ht,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(K.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ut.copy(e):ut.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),dt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?K.lookAt(dt,ut,this.up):K.lookAt(ut,dt,this.up),this.quaternion.setFromRotationMatrix(K),r&&(K.extractRotation(r.matrixWorld),lt.setFromRotationMatrix(K),this.quaternion.premultiply(lt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?S(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gt),en.child=e,this.dispatchEvent(en),en.child=null):S(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_t),tn.child=e,this.dispatchEvent(tn),tn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),K.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),K.multiply(e.parent.matrixWorld)),e.applyMatrix4(K),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gt),en.child=e,this.dispatchEvent(en),en.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,e,ft),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,q,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return C(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),nn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){C(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),nn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return C(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),rn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){C(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),rn=e}};an.DEFAULT_UP=new I(0,1,0);var on=class extends an{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sn={type:`move`},cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ln={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},un={h:0,s:0,l:0},dn={h:0,s:0,l:0};function fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=p){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,B.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=B.workingColorSpace){return this.r=e,this.g=t,this.b=n,B.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=B.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=A(t,0,1),n=A(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fn(i,r,e+1/3),this.g=fn(i,r,e),this.b=fn(i,r,e-1/3)}return B.colorSpaceToWorking(this,r),this}setStyle(e,t=p){function n(t){t!==void 0&&parseFloat(t)<1&&x(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:x(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);x(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=p){let n=ln[e.toLowerCase()];return n===void 0?x(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=V(e.r),this.g=V(e.g),this.b=V(e.b),this}copyLinearToSRGB(e){return this.r=re(e.r),this.g=re(e.g),this.b=re(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=p){return B.workingToColorSpace(mn.copy(this),e),Math.round(A(mn.r*255,0,255))*65536+Math.round(A(mn.g*255,0,255))*256+Math.round(A(mn.b*255,0,255))}getHexString(e=p){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=B.workingColorSpace){B.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,i=mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=B.workingColorSpace){return B.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=p){B.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(un),this.setHSL(un.h+e,un.s+t,un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(un),e.getHSL(dn),un.s===0&&(un.h=dn.h),dn.s===0&&(dn.h=un.h);let n=j(un.h,dn.h,t),r=j(un.s,dn.s,t),i=j(un.l,dn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new pn;pn.NAMES=ln;var hn=class extends an{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new at,this.environmentIntensity=1,this.environmentRotation=new at,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gn=new I,_n=new I,er=new I,tr=new I,nr=new I,rr=new I,ir=new I,ar=new I,or=new I,sr=new I,cr=new de,lr=new de,ur=new de,dr=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gn.subVectors(r,t),_n.subVectors(n,t),er.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(_n),s=gn.dot(er),c=_n.dot(_n),l=_n.dot(er),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tr)!==null&&tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tr.x),s.addScaledVector(a,tr.y),s.addScaledVector(o,tr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cr.setScalar(0),lr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(e,t),lr.fromBufferAttribute(e,n),ur.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cr,i.x),a.addScaledVector(lr,i.y),a.addScaledVector(ur,i.z),a}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),_n.subVectors(e,t),gn.cross(_n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),gn.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nr.subVectors(r,n),rr.subVectors(i,n),ar.subVectors(e,n);let s=nr.dot(ar),c=rr.dot(ar);if(s<=0&&c<=0)return t.copy(n);or.subVectors(e,r);let l=nr.dot(or),u=rr.dot(or);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nr,a);sr.subVectors(e,i);let f=nr.dot(sr),p=rr.dot(sr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ir.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ir,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mr):mr.fromBufferAttribute(r,t),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ii),ai.subVectors(this.max,ii),gr.subVectors(e.a,ii),_r.subVectors(e.b,ii),ei.subVectors(e.c,ii),!li(ci,gr,_r,ei,ai)))return!1;ti.subVectors(_r,gr),ni.subVectors(ei,_r),ri.subVectors(gr,ei);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-ri.z,ri.y,ti.z,0,-ti.x,ni.z,0,-ni.x,ri.z,0,-ri.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-ri.y,ri.x,0];return li(t,gr,_r,ei,ai)?(oi.crossVectors(ti,ni),t=[oi.x,oi.y,oi.z],li(t,gr,_r,ei,ai)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new I,new I,new I,new I,new I,new I,new I,new I],mr=new I,hr=new fr,gr=new I,_r=new I,ei=new I,ti=new I,ni=new I,ri=new I,ii=new I,ai=new I,oi=new I,si=new I,ci=[1,0,0,0,1,0,0,0,1];function li(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){si.fromArray(e,a);let o=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),s=t.dot(si),c=n.dot(si),l=r.dot(si);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ui=new I,di=new P,fi=0,pi=class extends T{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=o,this.version=0,this._normalizationScale=e===void 0?void 0:N(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXY(t,di.x,di.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=N(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=N(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},mi=class extends pi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hi=class extends pi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},gi=class extends pi{constructor(e,t,n){super(new Float32Array(e),t,n)}},_i=new fr,ea=new I,ta=new I,na=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_i.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ea,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(ta)),this.expandByPoint(ea.copy(e.center).sub(ta)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ra=0,ia=new ge,aa=new an,oa=new I,sa=new fr,ca=new fr,la=new I,ua=new I,da=new I,fa=class e extends T{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=k(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?hi:mi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ia.makeRotationFromQuaternion(e),this.applyMatrix4(ia),this}rotateX(e){return ia.makeRotationX(e),this.applyMatrix4(ia),this}rotateY(e){return ia.makeRotationY(e),this.applyMatrix4(ia),this}rotateZ(e){return ia.makeRotationZ(e),this.applyMatrix4(ia),this}translate(e,t,n){return ia.makeTranslation(e,t,n),this.applyMatrix4(ia),this}scale(e,t,n){return ia.makeScale(e,t,n),this.applyMatrix4(ia),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new gi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&x(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)S(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sa.setFromBufferAttribute(n),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,sa.min),da.addVectors(this.boundingBox.max,sa.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(sa.min),this.boundingBox.expandByPoint(sa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&S(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)S(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(sa.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ca.setFromBufferAttribute(n),this.morphTargetsRelative?(ua.addVectors(sa.min,ca.min),da.addVectors(sa.max,ca.max),sa.expandByPoint(ua),sa.expandByPoint(da)):(sa.expandByPoint(ca.min),sa.expandByPoint(ca.max))}sa.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)la.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(la));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)la.fromBufferAttribute(a,t),o&&(oa.fromBufferAttribute(e,t),la.add(oa)),r=Math.max(r,n.distanceToSquared(la))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&S(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){S(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new pi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new P,p=new P,m=new P,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,C=new I;function w(e){x.fromBufferAttribute(r,e),C.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(C.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(C,y).normalize()),b.crossVectors(C,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new pi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)la.fromBufferAttribute(e,t),la.normalize(),e.setXYZ(t,la.x,la.y,la.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new pi(a,r,i)}if(this.index===null)return x(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pa=new I,ma=new I,ha=new z,ga=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pa.subVectors(n,t).cross(ma.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ha.getNormalMatrix(e),r=this.coplanarPoint(pa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_a=0,eo=class extends T{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=k(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){x(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?x(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ga().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},to=new I,no=new I,ro=new I,io=new I,ao=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,to)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=to.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(to.copy(this.origin).addScaledVector(this.direction,t),to.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){no.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),io.copy(this.origin).sub(no);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=io.dot(this.direction),s=-io.dot(ro),c=io.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(no).addScaledVector(ro,d),f}intersectSphere(e,t){if(e.radius<0)return null;to.subVectors(e.center,this.origin);let n=to.dot(this.direction),r=to.dot(to)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,to)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,ee=k-F*A,te=j-P*N,ne=M-F*N,B=te*ee-ne*z,V=L*ne-R*te,re=z*R-ee*L;if(r){if(B<0||V<0||re<0)return null}else if((B<0||V<0||re<0)&&(B>0||V>0||re>0))return null;let H=B+V+re;if(H===0)return null;let ie=I*(B*D+V*A+re*N);return(H>0?ie<0:ie>0)?null:this.at(ie/H,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oo=class extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},so=new ge,co=new ao,lo=new na,uo=new I,fo=new I,po=new I,mo=new I,ho=new I,go=new I,_o=new I,es=new P,ts=new P,ns=new P,rs=new de,is=new de,as=new I,os=new I,J=class extends an{constructor(e=new fa,t=new oo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){is.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(rs.fromBufferAttribute(a[e],t),o?is.addScaledVector(rs,r):is.addScaledVector(rs.sub(n),r))}n.add(is)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),co.copy(e.ray).recast(e.near),lo.containsPoint(co.origin)===!1&&(co.intersectSphere(lo,uo)===null||co.origin.distanceToSquared(uo)>(e.far-e.near)**2)||(so.copy(i).invert(),co.copy(e.ray).applyMatrix4(so),(n.boundingBox===null||co.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ss(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fo),e.getVertexAttribute(`position`,c,po),e.getVertexAttribute(`position`,l,mo);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;os.copy(s),os.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(os);return c<n.near||c>n.far?null:{distance:c,point:os.clone(),object:e}}(e,t,n,r,fo,po,mo,as);if(u){let t=new I;dr.getBarycoord(as,fo,po,mo,t),i&&(e.getVertexAttribute(`uv`,s,es),e.getVertexAttribute(`uv`,c,ts),e.getVertexAttribute(`uv`,l,ns),u.uv=new P().addScaledVector(es,t.x).addScaledVector(ts,t.y).addScaledVector(ns,t.z)),a&&(e.getVertexAttribute(`uv1`,s,es),e.getVertexAttribute(`uv1`,c,ts),e.getVertexAttribute(`uv1`,l,ns),u.uv1=new P().addScaledVector(es,t.x).addScaledVector(ts,t.y).addScaledVector(ns,t.z)),o&&(e.getVertexAttribute(`normal`,s,ho),e.getVertexAttribute(`normal`,c,go),e.getVertexAttribute(`normal`,l,_o),u.normal=new I().addScaledVector(ho,t.x).addScaledVector(go,t.y).addScaledVector(_o,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};dr.getNormal(fo,po,mo,n.normal),u.face=n,u.barycoord=t}return u}var cs=class extends ue{constructor(e=null,t=1,n=1,r,i,a,o,s,c=cl,l=cl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ls=class extends pi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new ge,ds=new ge,fs=[],ps=new fr,ms=new ge,hs=new J,gs=new na,_s=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ms)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),ps.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(ps)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),gs.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,us),ds.multiplyMatrices(n,us),hs.matrixWorld=ds,hs.raycast(e,fs);for(let e=0,n=fs.length;e<n;e++){let n=fs[e];n.instanceId=i,n.object=this,t.push(n)}fs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(r*this.count),r,this.count,1028,o));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let s=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return i[c]=s,i.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ec=new na,tc=new P(.5,.5),nc=new I,rc=class{constructor(e=new ga,t=new ga,n=new ga,r=new ga,i=new ga,a=new ga){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ec.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ec.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ec)}intersectsSprite(e){return ec.center.set(0,0,0),ec.radius=.7071067811865476+tc.distanceTo(e.center),ec.applyMatrix4(e.matrixWorld),this.intersectsSphere(ec)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nc.x=r.normal.x>0?e.max.x:e.min.x,nc.y=r.normal.y>0?e.max.y:e.min.y,nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ic=new ge,ac=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rc),n[e].setFromProjectionMatrix(ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},oc=class extends eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new pn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sc=new ge,cc=new ao,lc=new na,uc=new I,dc=class extends an{constructor(e=new fa,t=new oc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),lc.radius+=i,e.ray.intersectsSphere(lc)===!1)return;sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);uc.fromBufferAttribute(l,n),fc(uc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)uc.fromBufferAttribute(l,a),fc(uc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fc(e,t,n,r,i,a,o){let s=cc.distanceSqToPoint(e);if(s<n){let n=new I;cc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pc=class extends ue{constructor(e,t,n,r,i=ll,a=ll,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},mc=class extends ue{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends ue{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gc=class extends ue{constructor(e,t,n=a,r,i,o,s=cl,c=cl,u,d=l,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},r,i,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oe(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_c=class extends gc{constructor(e,t=a,n=301,r,i,o=cl,s=cl,c,u=l){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,i,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends ue{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tl=class e extends fa{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new gi(c,3)),this.setAttribute(`normal`,new gi(l,3)),this.setAttribute(`uv`,new gi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nl=class e extends fa{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new gi(a,3)),this.setAttribute(`normal`,new gi(o,3)),this.setAttribute(`uv`,new gi(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rl=class e extends fa{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new gi(u,3)),this.setAttribute(`normal`,new gi(d,3)),this.setAttribute(`uv`,new gi(f,2));function _(n){let i=p,a=new P,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},il=class e extends rl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class e extends fa{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new I,t=new I,n=new I,r=new I,o=new P,s=new P,c=new P;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new gi(i,3)),this.setAttribute(`normal`,new gi(i.slice(),3)),this.setAttribute(`uv`,new gi(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ol=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){x(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new P:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new ge;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(A(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(A(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sl=class extends ol{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends sl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ul=new I,dl=new I,fl=new n,pl=new n,ml=new n,r=class extends ol{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(dl.subVectors(n[0],n[1]).add(n[0]),s=dl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ul.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ul),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ml.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ml.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fl.calc(o),pl.calc(o),ml.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _l(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function eu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var tu=class extends ol{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends ol{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y),eu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ru=class extends ol{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends ol{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends ol{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2;return t.set(_l(e,n.x,r.x,i.x),_l(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends ol{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(_l(e,n.x,r.x,i.x),_l(e,n.y,r.y,i.y),_l(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends ol{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gl(a,o.x,s.x,c.x,l.x),gl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:tu,CubicBezierCurve3:nu,EllipseCurve:sl,LineCurve:ru,LineCurve3:iu,QuadraticBezierCurve:au,QuadraticBezierCurve3:ou,SplineCurve:su}),lu=class extends ol{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},uu=class extends lu{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ru(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new au(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new tu(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new su([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},du=class extends uu{constructor(e){super(e),this.uuid=k(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new uu().fromJSON(n))}return this}};function fu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(od(o))}i.sort(nd);for(let e=0;e<i.length;e++)n=rd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hu(a,o,n,s,c,l,0),o}function pu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_d(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_d(i/r|0,e[i],e[i+1],a);return a&&dd(a,a.next)&&(ef(a),a=a.next),a}function mu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(dd(n,n.next)||ud(n.prev,n,n.next)===0)){if(ef(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ad(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_u(e,r,i,a):gu(e))t.push(c.i,e.i,l.i),ef(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ed(mu(e),t),hu(e,t,n,r,i,a,2)):o===2&&td(e,t,n,r,i,a):hu(mu(e),t,n,r,i,a,1);break}}}function gu(e){let t=e.prev,n=e.next;if(ud(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&cd(r,o,i,s,a,c,p.x,p.y)&&ud(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _u(e,t,n,r){let i=e.prev,a=e.next;if(ud(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ad(f,p,t,n,r),_=ad(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&cd(o,l,s,u,c,d,v.x,v.y)&&ud(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&cd(o,l,s,u,c,d,y.x,y.y)&&ud(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&cd(o,l,s,u,c,d,v.x,v.y)&&ud(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&cd(o,l,s,u,c,d,y.x,y.y)&&ud(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ed(e,t){let n=e;do{let r=n.prev,i=n.next.next;!dd(r,i)&&fd(r,n,n.next,i)&&hd(r,i)&&hd(i,r)&&(t.push(r.i,n.i,i.i),ef(n),ef(n.next),n=e=i),n=n.next}while(n!==e);return mu(n)}function td(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ld(o,e)){let s=gd(o,e);o=mu(o,o.next),s=mu(s,s.next),hu(o,t,n,r,i,a,0),hu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function nd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function rd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(dd(e,n))return n;do{if(dd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);hd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&id(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=gd(n,e);return mu(r,r.next),mu(n,n.next)}function id(e,t){return ud(e.prev,e,t.prev)<0&&ud(t.next,e,e.next)<0}function ad(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function od(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sd(e,t,n,r,i,a,o,s)}function ld(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(hd(e,t)&&hd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(ud(e.prev,e,t.prev)||ud(e,t.prev,t))||dd(e,t)&&ud(e.prev,e,e.next)>0&&ud(t.prev,t,t.next)>0)}function ud(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dd(e,t){return e.x===t.x&&e.y===t.y}function fd(e,t,n,r){let i=md(ud(e,t,n)),a=md(ud(e,t,r)),o=md(ud(n,r,e)),s=md(ud(n,r,t));return!!(i!==a&&o!==s||i===0&&pd(e,n,t)||a===0&&pd(e,r,t)||o===0&&pd(n,e,r)||s===0&&pd(n,t,r))}function pd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function md(e){return e>0?1:e<0?-1:0}function hd(e,t){return ud(e.prev,e,e.next)<0?ud(e,t,e.next)>=0&&ud(e,e.prev,t)>=0:ud(e,t,e.prev)<0||ud(e,e.next,t)<0}function gd(e,t){let n=tf(e.i,e.x,e.y),r=tf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _d(e,t,n,r){let i=tf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ef(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var nf=class{static triangulate(e,t,n=2){return fu(e,t,n)}},rf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];af(e),of(n,e);let a=e.length;t.forEach(af);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,of(n,t[e]);let o=nf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function af(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function of(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sf=class e extends fa{constructor(e=new du([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new gi(r,3)),this.setAttribute(`uv`,new gi(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new I,b=new I,x=new I}l||(f=d=u=p=0);let C=e.extractPoints(o),w=C.shape,T=C.holes;rf.isClockWise(w)||(w=w.reverse());for(let e=0,t=T.length;e<t;e++){let t=T[e];rf.isClockWise(t)&&(T[e]=t.reverse())}function E(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}E(w),T.forEach(E);let D=T.length,O=w;for(let e=0;e<D;e++){let t=T[e];w=w.concat(t)}function k(e,t,n){return t||S(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let A=w.length;function j(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new P(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let M=[];for(let e=0,t=O.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),M[e]=j(O[e],O[n],O[r]);let N=[],F,L=M.concat();for(let e=0,t=D;e<t;e++){let t=T[e];F=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),F[e]=j(t[e],t[r],t[i]);N.push(F),L=L.concat(F)}let R;if(p===0)R=rf.triangulateShape(O,T);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=O.length;t<n;t++){let n=k(O[t],M[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=D;e<n;e++){let n=T[e];F=N[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=k(n[e],F[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}R=rf.triangulateShape(e,t)}let z=R.length,ee=d+f;for(let e=0;e<A;e++){let t=l?k(w[e],L[e],ee):w[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<A;t++){let n=l?k(w[t],L[t],ee):w[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],M[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=T.length;e<t;e++){let t=T[e];F=N[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],F[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=A*e;for(let e=0;e<z;e++){let n=R[e];B(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=A*e;for(let e=0;e<z;e++){let n=R[e];B(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<z;e++){let t=R[e];B(t[2],t[1],t[0])}for(let e=0;e<z;e++){let t=R[e];B(t[0]+A*s,t[1]+A*s,t[2]+A*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(O,t),t+=O.length;for(let e=0,n=T.length;e<n;e++){let n=T[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=A*e,a=A*(e+1);V(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function B(e,t,i){re(e),re(t),re(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[2])}function V(e,t,i,a){re(e),re(t),re(a),re(t),re(i),re(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);H(s[0]),H(s[1]),H(s[3]),H(s[1]),H(s[2]),H(s[3])}function re(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function H(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cu[i.type]().fromJSON(i)),new e(r,t.options)}},cf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}},lf=class e extends al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uf=class e extends fa{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new gi(p,3)),this.setAttribute(`normal`,new gi(m,3)),this.setAttribute(`uv`,new gi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},df=class e extends fa{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new gi(p,3)),this.setAttribute(`normal`,new gi(m,3)),this.setAttribute(`uv`,new gi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ff=class e extends fa{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new gi(c,3)),this.setAttribute(`normal`,new gi(l,3)),this.setAttribute(`uv`,new gi(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hf(i))i.isRenderTargetTexture?(x(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mf(e){let t={};for(let n=0;n<e.length;n++){let r=pf(e[n]);for(let e in r)t[e]=r[e]}return t}function hf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:B.workingColorSpace}var _f={clone:pf,merge:mf},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,np=class extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new de().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rp=class extends np{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ip=class extends eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new pn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ap=class extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},op=class extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function cp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var lp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},up=class extends lp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},dp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pp=class extends lp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=gp(n,t,g,y,r);i[p]=mp(x,o,_,b,m)}return i}};function mp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function hp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function gp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=mp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=hp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _p=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=sp(t,this.TimeBufferType),this.values=sp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sp(e.times,Array),values:sp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),cp(e.settings)&&(n.settings={inTangents:sp(e.settings.inTangents,Array),outTangents:sp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case f:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return x(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return f;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;cp(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;cp(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(S(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(S(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){S(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){S(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){S(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,cp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function em(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_p.prototype.ValueTypeName=``,_p.prototype.TimeBufferType=Float32Array,_p.prototype.ValueBufferType=Float32Array,_p.prototype.DefaultInterpolation=2301;var nm=class extends _p{constructor(e,t,n){super(e,t,n)}};nm.prototype.ValueTypeName=`bool`,nm.prototype.ValueBufferType=Array,nm.prototype.DefaultInterpolation=f,nm.prototype.InterpolantFactoryMethodLinear=void 0,nm.prototype.InterpolantFactoryMethodSmooth=void 0;var rm=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}};rm.prototype.ValueTypeName=`color`;var im=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}};im.prototype.ValueTypeName=`number`;var am=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)F.slerpFlat(i,0,a,c-o,a,c,s);return i}},om=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new am(this.times,this.values,this.getValueSize(),e)}};om.prototype.ValueTypeName=`quaternion`,om.prototype.InterpolantFactoryMethodSmooth=void 0;var sm=class extends _p{constructor(e,t,n){super(e,t,n)}};sm.prototype.ValueTypeName=`string`,sm.prototype.ValueBufferType=Array,sm.prototype.DefaultInterpolation=f,sm.prototype.InterpolantFactoryMethodLinear=void 0,sm.prototype.InterpolantFactoryMethodSmooth=void 0;var cm=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}};cm.prototype.ValueTypeName=`vector`;var lm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(um(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!um(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function um(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var dm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},fm=class{constructor(e){this.manager=e===void 0?dm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var pm=new WeakMap,mm=class extends fm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=lm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=pm.get(a);e===void 0&&(e=[],pm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=_(`img`);function s(){l(),t&&t(this);let n=pm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}pm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),lm.remove(`image:${e}`);let n=pm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}pm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},hm=class extends fm{constructor(e){super(e)}load(e,t,n,r){let i=new ue,a=new mm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},gm=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new pn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_m=new ge,eh=new I,th=new I,nh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=i,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rc,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_m,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_m)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=new I,ih=new F,ah=new I,oh=class extends an{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rh,ih,ah),ah.x===1&&ah.y===1&&ah.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,ih,ah.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rh,ih,ah),ah.x===1&&ah.y===1&&ah.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,ih,ah.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sh=new I,ch=new P,lh=new P,uh=class extends oh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=O*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(D*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return O*2*Math.atan(Math.tan(D*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sh.x,sh.y).multiplyScalar(-e/sh.z),sh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sh.x,sh.y).multiplyScalar(-e/sh.z)}getViewSize(e,t){return this.getViewBounds(e,ch,lh),t.subVectors(lh,ch)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(D*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends nh{constructor(){super(new uh(90,1,.5,500)),this.isPointLightShadow=!0}},fh=class extends gm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ph=class extends oh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends fa{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hh=-90,gh=1,_h=class extends an{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uh(hh,gh,e,t);r.layers=this.layers,this.add(r);let i=new uh(hh,gh,e,t);i.layers=this.layers,this.add(i);let a=new uh(hh,gh,e,t);a.layers=this.layers,this.add(a);let o=new uh(hh,gh,e,t);o.layers=this.layers,this.add(o);let s=new uh(hh,gh,e,t);s.layers=this.layers,this.add(s);let c=new uh(hh,gh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eg=class extends uh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tg=RegExp(`[\\[\\]\\.:\\/]`,`g`),ng=`[^\\[\\]\\.:\\/]`,rg=`((?:WC+[\\/:])*)`.replace(`WC`,ng),ig=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ng),ag=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ng),og=RegExp(`^`+rg+`([^\\[\\]:\\/]+)?`+ig+ag+`$`),sg=[`material`,`materials`,`bones`,`map`],cg=[`__proto__`,`constructor`,`prototype`],lg=class{constructor(e,t,n){let r=n||ug.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ug=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tg,``)}static parseTrackName(e){let t=og.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){x(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cg.includes(r)||cg.includes(n.objectIndex)||cg.includes(i)||cg.includes(a)){S(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){S(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){S(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){S(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){S(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){S(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){S(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){S(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){S(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){S(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){S(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){S(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ug.Composite=lg,ug.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ug.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ug.prototype.GetterByBindingType=[ug.prototype._getValue_direct,ug.prototype._getValue_array,ug.prototype._getValue_arrayElement,ug.prototype._getValue_toArray],ug.prototype.SetterByBindingTypeAndVersioning=[[ug.prototype._setValue_direct,ug.prototype._setValue_direct_setNeedsUpdate,ug.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_array,ug.prototype._setValue_array_setNeedsUpdate,ug.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_arrayElement,ug.prototype._setValue_arrayElement_setNeedsUpdate,ug.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_fromArray,ug.prototype._setValue_fromArray_setNeedsUpdate,ug.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dg=new ge,fg=class{constructor(e,t,n=0,r=1/0){this.ray=new ao(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ot,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):S(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dg),this}intersectObject(e,t=!0,n=[]){return mg(e,this,n,t),n.sort(pg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mg(e[r],this,n,t);return n.sort(pg),n}};function pg(e,t){return e.distance-t.distance}function mg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)mg(r[e],t,n,!0)}}function hg(e,t,n,r){let l=function(e){switch(e){case i:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case s:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case a:case 1013:case o:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/l.components*l.byteLength;case d:case 1031:return e*t*2/l.components*l.byteLength;case 1022:return e*t*3/l.components*l.byteLength;case c:case 1033:return e*t*4/l.components*l.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?x(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _g(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var e_={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},t_=class extends pe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tl(5,5,5),i=new np({name:`CubemapFromEquirect`,uniforms:pf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ll),new _h(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},n_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _h(1,10,null),this._boxMesh=new J(new tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=o_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function r_(e,t,n){return new t_(e,{minFilter:hl,generateMipmaps:t,type:s,colorSpace:m,depthBuffer:n})}function i_(e,t,n){return new np({name:e,uniforms:t,vertexShader:e_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function a_(e){return i_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function o_(e){return i_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s_=256,c_=256,l_=512,u_=class{constructor(e){this._cubeMapGenerator=new n_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(M(6/i),16),s_),o=Math.min(2*a,c_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=r_(a,!1,!1),n.texture.minFilter=ll);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(M(n),c_),l_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=r_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new pn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pn(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new pn(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},d_={basic:{uniforms:mf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:e_.meshbasic_vert,fragmentShader:e_.meshbasic_frag},lambert:{uniforms:mf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new pn(0)},envMapIntensity:{value:1}}]),vertexShader:e_.meshlambert_vert,fragmentShader:e_.meshlambert_frag},phong:{uniforms:mf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new pn(0)},specular:{value:new pn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:e_.meshphong_vert,fragmentShader:e_.meshphong_frag},standard:{uniforms:mf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new pn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:e_.meshphysical_vert,fragmentShader:e_.meshphysical_frag},toon:{uniforms:mf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new pn(0)}}]),vertexShader:e_.meshtoon_vert,fragmentShader:e_.meshtoon_frag},matcap:{uniforms:mf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:e_.meshmatcap_vert,fragmentShader:e_.meshmatcap_frag},points:{uniforms:mf([Y.points,Y.fog]),vertexShader:e_.points_vert,fragmentShader:e_.points_frag},dashed:{uniforms:mf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:e_.linedashed_vert,fragmentShader:e_.linedashed_frag},depth:{uniforms:mf([Y.common,Y.displacementmap]),vertexShader:e_.depth_vert,fragmentShader:e_.depth_frag},normal:{uniforms:mf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:e_.meshnormal_vert,fragmentShader:e_.meshnormal_frag},sprite:{uniforms:mf([Y.sprite,Y.fog]),vertexShader:e_.sprite_vert,fragmentShader:e_.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:e_.background_vert,fragmentShader:e_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:e_.backgroundCube_vert,fragmentShader:e_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:e_.cube_vert,fragmentShader:e_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:e_.equirect_vert,fragmentShader:e_.equirect_frag},distance:{uniforms:mf([Y.common,Y.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:e_.distance_vert,fragmentShader:e_.distance_frag},shadow:{uniforms:mf([Y.lights,Y.fog,{color:{value:new pn(0)},opacity:{value:1}}]),vertexShader:e_.shadow_vert,fragmentShader:e_.shadow_frag}};d_.physical={uniforms:mf([d_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new pn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new pn(0)},specularColor:{value:new pn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:e_.meshphysical_vert,fragmentShader:e_.meshphysical_frag};var f_={r:0,b:0,g:0},p_=new ge,m_=new z;m_.set(-1,0,0,0,1,0,0,0,1);function h_(e,t,n,r,i,a){let o=new pn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new u_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function _(t,r){t.getRGB(f_,gf(e)),n.buffers.color.setClear(f_.r,f_.g,f_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new tl(1,1,1),new np({name:`BackgroundCubeMaterial`,uniforms:pf(d_.backgroundCube.uniforms),vertexShader:d_.backgroundCube.vertexShader,fragmentShader:d_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m_),l.material.toneMapped=B.getTransfer(i.colorSpace)!==g,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new uf(2,2),new np({name:`BackgroundMaterial`,uniforms:pf(d_.background.uniforms),vertexShader:d_.background.vertexShader,fragmentShader:d_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=B.getTransfer(i.colorSpace)!==g,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function g_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function __(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function e1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(x(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&x(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&x(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function t1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ga,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var n1=256,r1=3,i1=20,a1=256,o1=16,s1=3,c1=new I,l1=new pn,u1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new n_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=c1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(l1));let h=new _h(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(n1,M(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?n1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=r_(e,!1,!1),n=Math.log2(e)-r1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=r_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a1}u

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
	`),this._integrationMaterial=i_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o1}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/o1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-s1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(a1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function d1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new u1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new u1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new t_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function f1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&C(`WebGLRenderer: `+e+` extension not supported.`),t}}}function p1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?hi:mi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function m1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function h1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:S(`WebGLInfo: Unknown draw mode:`,r)}}}}function g1(e,t,n){let r=new WeakMap,i=new de;return{update:function(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,a=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new me(g,m,h,d);_.type=o,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new P(m,h)},r.set(s,f),s.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function _1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var e0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function t0(e,t,n,r,i,a){let o=new pe(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,d=null,f=new fa;f.setAttribute(`position`,new gi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new gi([0,2,0,0,2,0],2));let p=new rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new J(f,p),h=new ph(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&c===null&&(c=new pe(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}),l=new pe(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new gc(t,n),a===!0&&(d.format=u,d.type=1020)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},B.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=e0[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var n0=new ue,r0=new gc(1,1),i0=new _c(1),a0=new me,o0=new e,s0=new mc,c0=[],l0=[],u0=new Float32Array(16),d0=new Float32Array(9),f0=new Float32Array(4);function p0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=c0[i];if(a===void 0&&(a=new Float32Array(i),c0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function m0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function h0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function g0(e,t){let n=l0[t];n===void 0&&(n=new Int32Array(t),l0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m0(n,t))return;e.uniform2fv(this.addr,t),h0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(m0(n,t))return;e.uniform3fv(this.addr,t),h0(n,t)}}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m0(n,t))return;e.uniform4fv(this.addr,t),h0(n,t)}}function rv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),h0(n,t)}else{if(m0(n,r))return;f0.set(r),e.uniformMatrix2fv(this.addr,!1,f0),h0(n,r)}}function iv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),h0(n,t)}else{if(m0(n,r))return;d0.set(r),e.uniformMatrix3fv(this.addr,!1,d0),h0(n,r)}}function av(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),h0(n,t)}else{if(m0(n,r))return;u0.set(r),e.uniformMatrix4fv(this.addr,!1,u0),h0(n,r)}}function ov(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m0(n,t))return;e.uniform2iv(this.addr,t),h0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m0(n,t))return;e.uniform3iv(this.addr,t),h0(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m0(n,t))return;e.uniform4iv(this.addr,t),h0(n,t)}}function uv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m0(n,t))return;e.uniform2uiv(this.addr,t),h0(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m0(n,t))return;e.uniform3uiv(this.addr,t),h0(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m0(n,t))return;e.uniform4uiv(this.addr,t),h0(n,t)}}function mv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mv(r0):n0,n.setTexture2D(t||a,i)}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||o0,i)}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mv(i0):s0,n.setTextureCube(t||a,i)}function ey(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||a0,i)}function ty(e,t){e.uniform1fv(this.addr,t)}function ny(e,t){let n=p0(t,this.size,2);e.uniform2fv(this.addr,n)}function ry(e,t){let n=p0(t,this.size,3);e.uniform3fv(this.addr,n)}function iy(e,t){let n=p0(t,this.size,4);e.uniform4fv(this.addr,n)}function ay(e,t){let n=p0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function oy(e,t){let n=p0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sy(e,t){let n=p0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cy(e,t){e.uniform1iv(this.addr,t)}function ly(e,t){e.uniform2iv(this.addr,t)}function uy(e,t){e.uniform3iv(this.addr,t)}function dy(e,t){e.uniform4iv(this.addr,t)}function fy(e,t){e.uniform1uiv(this.addr,t)}function py(e,t){e.uniform2uiv(this.addr,t)}function my(e,t){e.uniform3uiv(this.addr,t)}function hy(e,t){e.uniform4uiv(this.addr,t)}function gy(e,t,n){let r=this.cache,i=t.length,a=g0(n,i),o;m0(r,a)||(e.uniform1iv(this.addr,a),h0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mv(r0):n0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _y(e,t,n){let r=this.cache,i=t.length,a=g0(n,i);m0(r,a)||(e.uniform1iv(this.addr,a),h0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||o0,a[e])}function e2(e,t,n){let r=this.cache,i=t.length,a=g0(n,i),o;m0(r,a)||(e.uniform1iv(this.addr,a),h0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mv(i0):s0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t2(e,t,n){let r=this.cache,i=t.length,a=g0(n,i);m0(r,a)||(e.uniform1iv(this.addr,a),h0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||a0,a[e])}var n2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _0;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return rv;case 35675:return iv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return sv;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return ey}}(t.type)}},r2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ty;case 35664:return ny;case 35665:return ry;case 35666:return iy;case 35674:return ay;case 35675:return oy;case 35676:return sy;case 5124:case 35670:return cy;case 35667:case 35671:return ly;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return t2}}(t.type)}},i2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a2=/(\w+)(\])?(\[|\.)?/g;function o2(e,t){e.seq.push(t),e.map[t.id]=t}function s2(e,t,n){let r=e.name,i=r.length;for(a2.lastIndex=0;;){let a=a2.exec(r),o=a2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o2(n,l===void 0?new n2(s,e,t):new r2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i2(s),o2(n,e)),n=e}}}var c2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u2=37297,d2=0,f2=new z;function p2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var m2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h2=new I;function g2(e){return e!==``}function _2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t4=/^[ \t]*#include +<([\w\d./]+)>/gm;function n4(e){return e.replace(t4,r4)}function r4(e,t){let n=e_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n4(n)}var i4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a4(e){return e.replace(i4,o4)}function o4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s4(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var c4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l4={302:`ENVMAP_MODE_REFRACTION`},u4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g2).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g2).join(`
`)).length>0&&(v+=`
`)):(_=[s4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g2).join(`
`),v=[s4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:e_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m2[t];return n===void 0?(x(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,e_.colorspace_pars_fragment,function(e,t){let n=function(e){B._getMatrix(f2,B.workingColorSpace,e);let t=`mat3( ${f2.elements.map(e=>e.toFixed(4))} )`;switch(B.getTransfer(e)){case h:return[t,`LinearTransferOETF`];case g:return[t,`sRGBTransferOETF`];default:return x(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(B.getLuminanceCoefficients(h2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h2.x.toFixed(4)}, ${h2.y.toFixed(4)}, ${h2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g2).join(`
`)),o=n4(o),o=_2(o,n),o=e4(o,n),s=n4(s),s=_2(s,n),s=e4(s,n),o=a4(o),s=a4(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,C=y+v+s,w=l2(i,i.VERTEX_SHADER,b),T=l2(i,i.FRAGMENT_SHADER,C);i.attachShader(m,w),i.attachShader(m,T),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function E(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(w)||``,a=i.getShaderInfoLog(T)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,w,T);else{let e=p2(i,w,`vertex`),n=p2(i,T,`fragment`);S(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):x(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(w),i.deleteShader(T),D=new c2(i,m),O=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let O;this.getAttributes=function(){return O===void 0&&E(this),O};let k=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(m,u2)),k},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var f4=0,p4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m4(e),t.set(e,n)),n}},m4=class{constructor(e){this.id=f4++,this.code=e,this.usedTimes=0}};function h4(e,t,n,r,i,a){let o=new ot,s=new p4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||y,b),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&x(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),C){let e=d_[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,F=m.isBatchedMesh===!0,I=!!i.map,L=!!i.matcap,R=!!S,z=R&&S.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,re=!!i.displacementMap,H=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,et=ce&&!!i.diffuseRoughnessMap,tt=de&&!!i.iridescenceMap,nt=de&&!!i.iridescenceThicknessMap,U=fe&&!!i.sheenColorMap,W=fe&&!!i.sheenRoughnessMap,G=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=pe&&!!i.transmissionMap,ot=pe&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,K=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=z?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,q={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:F,batchingColor:F&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:B.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:L,envMap:R,envMapMode:R&&S.mapping,envMapPMREM:z,envMapMaxLod:z?ft.length-1:null,envMapSize:z?ft[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:V,displacementMap:re,emissiveMap:H,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:et,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:fe,sheenColorMap:U,sheenRoughnessMap:W,specularMap:G,specularColorMap:rt,specularIntensityMap:it,transmission:pe,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:K,combine:i.combine,mapUv:I&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:H&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:U&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(i.sheenRoughnessMap.channel),specularMapUv:G&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(I||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&B.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&B.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=d_[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_4),r.length>1&&r.sort(t||e3),i.length>1&&i.sort(t||e3)}}}function n3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t3,e.set(t,[i])):n>=r.length?(i=new t3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new pn};break;case`SpotLight`:n={position:new I,direction:new I,color:new pn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new pn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new pn,groundColor:new pn};break;case`RectAreaLight`:n={color:new pn,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var i3=0;function a3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o3(e){let t=new r3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new ge,o=new ge;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(a3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=i3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s3(e){let t=new o3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s3(e),t.set(n,[a])):r>=i.length?(a=new s3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u3=`uniform sampler2D shadow_pass;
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
}`,d3=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],f3=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],p3=new ge,m3=new I,h3=new I;function g3(e,t,n){let r=new rc,i=new P,c=new P,u=new de,f=new ap,p=new op,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new np({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:l3,fragmentShader:u3}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new fa;y.setAttribute(`position`,new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new J(y,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(t,n,f){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(x(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=C!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){x(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let y=g.getFrameExtents();i.multiply(y),c.copy(g.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(c.x=Math.floor(h/y.x),i.x=c.x*y.x,g.mapSize.x=c.x),i.y>h&&(c.y=Math.floor(h/y.y),i.y=c.y*y.y,g.mapSize.y=c.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){x(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new pe(i.x,i.y,{format:d,type:s,minFilter:ll,magFilter:ll,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new gc(i.x,i.y,o),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=l,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=cl,g.map.depthTexture.magFilter=cl}else m.isPointLight?(g.map=new t_(i.x),g.map.depthTexture=new _c(i.x,a)):(g.map=new pe(i.x,i.y),g.map.depthTexture=new gc(i.x,i.y,a)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=l,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=ll,g.map.depthTexture.magFilter=ll):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=cl,g.map.depthTexture.magFilter=cl);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let S=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,f);let C=g.camera.layers.mask&0xfffffffe?g.camera.layers:f.layers;for(let t=0;t<S;t++){let i=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m3.setFromMatrixPosition(m.matrixWorld),e.position.copy(m3),h3.copy(e.position),h3.add(d3[t]),e.up.copy(f3[t]),e.lookAt(h3),e.updateMatrixWorld(),n.makeTranslation(-m3.x,-m3.y,-m3.z),p3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(p3,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);u.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),_.viewport(u)}r=g.getFrustum(t),E(n,f,i,m,C,this.type)}g.isPointLightShadow!==!0&&this.type===3&&w(g,f),g.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(p,m,g)};function w(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new pe(i.x,i.y,{format:d,type:s}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _3(e,t){let n=new function(){let t=!1,n=new de,r=null,i=new de(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=w[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pn(0,0,0),C=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},L=e.getParameter(e.SCISSOR_BOX),R=e.getParameter(e.VIEWPORT),z=new de().fromArray(L),ee=new de().fromArray(R);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),B(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),B(e.CULL_FACE),ie(0);function B(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function V(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(V(e.BLEND),p=!1);else if(p===!1&&(B(e.BLEND),p=!0),t!==5){if(t!==m||u!==T){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:S(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:S(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:S(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:S(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),C=0,m=t,T=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),C=l),m=t,T=!1}function ae(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function oe(t){t===0?V(e.CULL_FACE):(B(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function se(t,n,i){t?(B(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):V(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:B,disable:V,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?V(e.CULL_FACE):B(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:se,setScissorTest:function(t){t?B(e.SCISSOR_TEST):V(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},scissor:function(t){z.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),z.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},F=null,I={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pn(0,0,0),C=0,T=!1,E=null,D=null,O=null,k=null,A=null,z.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new P,d=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,v=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):_(`canvas`)}function w(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=b(n,a));let o=t?b(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),x(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&x(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];x(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||x(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?h:B.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,x(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),v.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function N(e){I(e.target)}function F(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&R(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function L(t){t.removeEventListener(`dispose`,F),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function R(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}let z=0;function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)x(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)x(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=B.getPrimaries(B.workingColorSpace),r=o.colorSpace===``?null:B.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=w(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=me(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=O(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,S=d.__version===void 0||c===!0,C=l.dataReady,D=A(o,g),j;if(H(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=k(o.format===u,o.type),S){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,g.width,g.height);for(let t=0;t<6;t++){j=h[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(j=o.mipmaps,b&&S){j.length>0&&D++;let t=ge(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<j.length;r++){let i=j[r];b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),d.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={1e3:e.REPEAT,[he]:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},V={[cl]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[ll]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[hl]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function H(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&C(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=cl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?1004:cl),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,V[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,V[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=B.getPrimaries(B.workingColorSpace),r=o.colorSpace===``?null:B.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=w(o.image,!1,i.maxTextureSize);r=me(o,r);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=O(o.internalFormat,m,h,o.normalized,o.colorSpace,o.isVideoTexture);H(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=p.__version===void 0||l===!0,S=d.dataReady,C=A(o,r);if(o.isDepthTexture)g=k(o.format===u,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,C,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,C,g,r.width,r.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(S){if(o.layerUpdates.size>0){let r=hg(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,C,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,g,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=hg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,C,g,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,C,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<C;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=ge(v[0]);n.texStorage2D(e.TEXTURE_2D,C,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,C,g,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);T(o)&&o.mipmapsAutoUpdate===!0&&E(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=O(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=O(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(B.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&x(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):S(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=z;return e>=i.maxTextures&&x(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,F),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),H(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),H(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),H(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}g.clear(),f.clear()}}function t6(e,t){return{convert:function(n,r=``){let i,a=B.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r6=`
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

}`,i6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new np({vertexShader:n6,fragmentShader:r6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new uf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a6=class extends T{constructor(e,t){super();let n=this,r=null,o=1,s=null,d=`local-floor`,f=1,p=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new i6,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],k=new P,A=null,j=null,M=new uh;M.viewport=new de;let N=new uh;N.viewport=new de;let F=[M,N],I=new eg,L=null,R=null;function z(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,z),r.removeEventListener(`selectstart`,z),r.removeEventListener(`selectend`,z),r.removeEventListener(`squeeze`,z),r.removeEventListener(`squeezestart`,z),r.removeEventListener(`squeezeend`,z),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}L=null,R=null,b.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),_=null,g=null,h=null,r=null,T=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),j!==null){let e=j.camera;e.fov=j.fov,e.zoom=j.zoom,e.updateProjectionMatrix(),j=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new cn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new cn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new cn,E[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&x(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){d=e,n.isPresenting===!0&&x(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return p||s},this.setReferenceSpace=function(e){p=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if((r=m)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,z),r.addEventListener(`selectstart`,z),r.addEventListener(`selectend`,z),r.addEventListener(`squeeze`,z),r.addEventListener(`squeezestart`,z),r.addEventListener(`squeezeend`,z),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),C.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,d=null;C.depth&&(d=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?u:l,s=C.stencil?1020:a);let f={colorFormat:t.RGBA8,depthFormat:d,scaleFactor:o};h=this.getBinding(),g=h.createProjectionLayer(f),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new pe(g.textureWidth,g.textureHeight,{format:c,type:i,depthTexture:new gc(g.textureWidth,g.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new pe(_.framebufferWidth,_.framebufferHeight,{format:c,type:i,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),p=null,s=await r.requestReferenceSpace(d),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),I.near=N.near=M.near=t,I.far=N.far=M.far=n,(L!==I.near||R!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,R=I.far),I.layers.mask=e.layers.mask|6,M.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let i=e.parent,a=I.cameras;ne(I,i);for(let e=0;e<a.length;e++)ne(a[e],i);I.projectionMatrix.copy(M.projectionMatrix),I.projectionMatrixInverse.copy(M.projectionMatrixInverse),j===null&&e.isPerspectiveCamera&&(j={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=O*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,I,i)},this.getCamera=function(){return I},this.getFoveation=function(){if(g!==null||_!==null)return f},this.setFoveation=function(e){f=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(I)},this.getCameraTexture=function(e){return S[e]};let B=null,V=new gg;V.setAnimationLoop(function(t,i){if(m=i.getViewerPose(p||s),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==I.cameras.length&&(I.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=F[n];o===void 0&&(o=new uh,o.layers.enable(n),o.viewport=new de,F[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(I.matrix.copy(o.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),i===!0&&I.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new el,S[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,p||s)}B&&B(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){B=e},this.dispose=function(){}}},o6=new ge,s6=new z;s6.set(-1,0,0,0,1,0,0,0,1);function c6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(o6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(s6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function l6(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?x(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):x(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var u6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),d6=null,f6=class{constructor(e={}){let{canvas:t=function(){let e=_(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:v=i}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b=n.getContextAttributes().alpha}else b=c;let C=v,w=new Set([1033,1031,1029]),T=new Set([i,a,1012,1020,1017,1018]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,L=null,R=null,z=null,ee=null;this._outputColorSpace=p;let te=0,ne=0,V=null,re=-1,H=null,ie=new de,ae=new de,oe=null,se=new pn(0),ce=0,le=t.width,ue=t.height,fe=1,me=null,_e=null,et=new de(0,0,le,ue),tt=new de(0,0,le,ue),nt=!1,U=new rc,W=new ac,G=!1,rt=!1,it=new ge,at=new I,ot=new de,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return V===null?fe:1}let K=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,q,pt,mt,ht,gt,_t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,mn,hn,gn;try{let e={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,tr,!1),t.addEventListener(`webglcontextrestored`,nr,!1),t.addEventListener(`webglcontextcreationerror`,rr,!1),K===null){let t=`webgl2`;if((K=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_n()}catch(e){throw t.removeEventListener(`webglcontextlost`,tr,!1),t.removeEventListener(`webglcontextrestored`,nr,!1),t.removeEventListener(`webglcontextcreationerror`,rr,!1),S(`WebGLRenderer: `+e.message),e}function _n(){dt=new f1(K),dt.init(),mn=new t6(K,dt),ft=new e1(K,dt,e,mn),q=new _3(K,dt),ft.reversedDepthBuffer&&g&&q.buffers.depth.setReversed(!0),R=K.createFramebuffer(),z=K.createFramebuffer(),ee=K.createFramebuffer(),pt=new h1(K),mt=new g4,ht=new e6(K,dt,q,mt,ft,mn,pt),gt=new d1(P),_t=new _g(K),hn=new g_(K,_t),en=new p1(K,_t,pt,hn),tn=new _1(K,en,_t,hn,pt),un=new g1(K,ft,ht),sn=new t1(mt),nn=new h4(P,gt,dt,ft,hn,sn),rn=new c6(P,mt),an=new n3,on=new c3(dt),ln=new h_(P,gt,q,tn,b,u),cn=new g3(P,tn,ft),gn=new l6(K,pt,ft,q),dn=new __(K,dt,pt),fn=new m1(K,dt,pt),pt.programs=nn.programs,P.capabilities=ft,P.extensions=dt,P.properties=mt,P.renderLists=an,P.shadowMap=cn,P.state=q,P.info=pt}C!==1009&&(N=new t0(C,t.width,t.height,l,r,o));let er=new a6(P,K);function tr(e){e.preventDefault(),y(`WebGLRenderer: Context Lost.`),F=!0}function nr(){y(`WebGLRenderer: Context Restored.`),F=!1;let e=pt.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;_n(),pt.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function rr(e){S(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ir(e){let t=e.target;t.removeEventListener(`dispose`,ir),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){nn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nn.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function ar(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),G===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gr(e,t,r),e.side=0,e.needsUpdate=!0,gr(e,t,r),e.side=2):gr(e,t,r)}this.xr=er,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){er.isPresenting?x(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*fe,ue*fe).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)S(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){x(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),q.viewport(ie.copy(et).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),q.scissor(ae.copy(tt).multiplyScalar(lt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){q.setScissorTest(nt=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=w.has(t)}if(e){let e=V.texture.type,t=T.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,K.clearBufferuiv(K.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,K.clearBufferiv(K.COLOR,0,D))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tr,!1),t.removeEventListener(`webglcontextrestored`,nr,!1),t.removeEventListener(`webglcontextcreationerror`,rr,!1),N!==null&&N.dispose(),ln.dispose(),an.dispose(),on.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),tn.dispose(),en.dispose(),hn.dispose(),gn.dispose(),nn.dispose(),er.dispose(),er.removeEventListener(`sessionstart`,sr),er.removeEventListener(`sessionend`,cr),lr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:B.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=A.state.lights;if(G===!0&&(rt===!0||e!==H)){let t=e===H&&r.id===re;sn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==sn.numPlanes||b.numIntersection!==sn.numIntersection)?S=!0:b.vertexAlphas===f&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===hr(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):gr(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(q.useProgram(w.program)&&(D=E=T=!0),r.id!==re&&(re=r.id,E=!0),T||H!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(K,`projectionMatrix`,e.projectionMatrix),k.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(K,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&k.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(K,`isOrthographic`,e.isOrthographicCamera===!0),H!==e&&(H=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(K,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&k.setValue(K,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&k.setValue(K,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&k.setValue(K,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){k.setOptional(K,i,`bindMatrix`),k.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(K,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(k.setOptional(K,i,`batchingTexture`),k.setValue(K,`batchingTexture`,i._matricesTexture,ht),k.setOptional(K,i,`batchingIdTexture`),k.setValue(K,`batchingIdTexture`,i._indirectTexture,ht),k.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(K,`batchingColorTexture`,i._colorsTexture,ht));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&un.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(K,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(d6===null&&(d6=new cs(u6,16,16,d,s),d6.name=`DFG_LUT`,d6.minFilter=ll,d6.magFilter=ll,d6.wrapS=he,d6.wrapT=he,d6.generateMipmaps=!1,d6.needsUpdate=!0),d6)),E){if(k.setValue(K,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&rn.refreshFogUniforms(j,a),rn.refreshMaterialUniforms(j,r,fe,ue,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}c2.upload(K,_r(b),j,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c2.upload(K,_r(b),j,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(K,`center`,i.center),k.setValue(K,`modelViewMatrix`,i.modelViewMatrix),k.setValue(K,`normalMatrix`,i.normalMatrix),k.setValue(K,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gn.update(n,w),gn.bind(n,w)}}return w}(e,t,n,r,i);q.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=en.getWireframeAttribute(n))===void 0)return;u=2}let f=n.drawRange,p=n.attributes.position,m=f.start*u,h=(f.start+f.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;hn.setup(i,r,c,n,l);let _,v=dn;if(l!==null&&(_=_t.get(l),(v=fn).setIndex(_)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(K.LINES)):v.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*lt()),i.isLineSegments?v.setMode(K.LINES):i.isLineLoop?v.setMode(K.LINE_LOOP):v.setMode(K.LINE_STRIP)}else i.isPoints?v.setMode(K.POINTS):i.isSprite&&v.setMode(K.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),A=on.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),rt=this.localClippingEnabled,(G=sn.init(this.clippingPlanes,rt))===!0&&sn.setGlobalState(this.clippingPlanes,t),L!==null&&cn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ar(o,n,t,e),r.add(o)}else ar(i,n,t,e),r.add(i)}}),A=M.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let or=null;function sr(){lr.stop()}function cr(){lr.start()}let lr=new gg;function ur(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?W:U;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=tn.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?W:U;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ot.z,s,t)}}else a.visible&&k.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ur(i[e],t,n,r)}function dr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),G===!0&&sn.setGlobalState(P.clippingPlanes,n),r&&q.viewport(ie.copy(r)),i.length>0&&pr(i,t,n),a.length>0&&pr(a,t,n),o.length>0&&pr(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function fr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new pe(1,1,{generateMipmaps:!0,type:e?s:i,minFilter:hl,samples:Math.max(4,ft.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:B.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],c=r.viewport||ie;a.setSize(c.z*P.transmissionResolutionScale,c.w*P.transmissionResolutionScale);let l=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(se),(ce=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&ln.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),G===!0&&sn.setGlobalState(P.clippingPlanes,r),pr(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(l,u,d),P.setClearColor(se,ce),p!==void 0&&(r.viewport=p),P.toneMapping=f}function pr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mr(o,t,n,s,l,c)}}function mr(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function hr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gr(e,t,n){t.isScene!==!0&&(t=st);let r=mt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=nn.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=nn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ir),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ei(e,s),d}else s.uniforms=nn.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,P),d=nn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),ei(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _r(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ei(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ti(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}lr.setAnimationLoop(function(e){or&&or(e)}),typeof self<`u`&&lr.setContext(self),this.setAnimationLoop=function(e){or=e,er.setAnimationLoop(e),e===null?lr.stop():lr.start()},er.addEventListener(`sessionstart`,sr),er.addEventListener(`sessionend`,cr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){S(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;L!==null&&L.renderStart(e,t);let n=er.enabled===!0&&er.isPresenting===!0,r=N!==null&&(V===null||n)&&N.begin(P,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),er.enabled===!0&&er.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(er.cameraAutoUpdate===!0&&er.updateCamera(t),t=er.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,V),A=on.get(e,M.length),A.init(t),A.state.textureUnits=ht.getTextureUnits(),M.push(A),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?W.setFromArrayCamera(t):U.setFromProjectionMatrix(it,2e3,t.reversedDepth),rt=this.localClippingEnabled,G=sn.init(this.clippingPlanes,rt),k=an.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,er.enabled===!0&&er.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&ur(e,t,-1/0,P.sortObjects)}ur(e,t,0,P.sortObjects),k.finish(),L!==null&&L.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(me,_e),(ct=er.enabled===!1||er.isPresenting===!1||er.hasDepthSensing()===!1)&&ln.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),G===!0&&sn.beginShadows();let i=A.state.shadowsArray;if(cn.render(i,e,t),G===!0&&sn.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)fr(n,r,e,i[t]);ct&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];dr(k,e,n,n.viewport)}}else r.length>0&&fr(n,r,e,t),ct&&ln.render(e),dr(k,e,t)}V!==null&&ne===0&&(ht.updateMultisampleRenderTarget(V),ht.updateRenderTargetMipmap(V)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),hn.resetDefaultState(),re=-1,H=null,M.pop(),M.length>0?(A=M[M.length-1],ht.setTextureUnits(A.state.textureUnits),G===!0&&sn.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(K.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,q.viewport(ie),q.scissor(ae),q.setScissorTest(oe),re=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(et).multiplyScalar(fe).round(),ae.copy(tt).multiplyScalar(fe).round(),oe=nt;if(n!==0&&(r=R),q.bindFramebuffer(K.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(ie),q.scissor(ae),q.setScissorTest(oe),i){let r=mt.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}re=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=q.getBoundFramebuffer(K.READ_FRAMEBUFFER);q.bindFramebuffer(K.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let u=ti(o);if(u.__formatReadable===!1){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,mn.convert(c),mn.convert(l),a)}finally{q.bindFramebuffer(K.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=q.getBoundFramebuffer(K.READ_FRAMEBUFFER);q.bindFramebuffer(K.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let f=ti(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,p),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,mn.convert(u),mn.convert(d),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(K.READ_FRAMEBUFFER,o);let m=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(K,m,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,p),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(p),K.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),q.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mn.convert(t.format),_=mn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=K.TEXTURE_2D),q.activeTexture(K.TEXTURE0),q.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(K.UNPACK_ROW_LENGTH),b=q.getParameter(K.UNPACK_IMAGE_HEIGHT),x=q.getParameter(K.UNPACK_SKIP_PIXELS),S=q.getParameter(K.UNPACK_SKIP_ROWS),C=q.getParameter(K.UNPACK_SKIP_IMAGES);q.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(K.UNPACK_SKIP_PIXELS,l),q.pixelStorei(K.UNPACK_SKIP_ROWS,u),q.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);q.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.DEPTH_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);q.bindFramebuffer(K.READ_FRAMEBUFFER,z),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.COLOR_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(K.UNPACK_ROW_LENGTH,y),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(K.UNPACK_SKIP_PIXELS,x),q.pixelStorei(K.UNPACK_SKIP_ROWS,S),q.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&K.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){te=0,ne=0,V=null,q.reset(),hn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=B._getDrawingBufferColorSpace(e),t.unpackColorSpace=B._getUnpackColorSpace()}},p6={uT:{value:0},uSoir:{value:1},uAube:{value:0},uNoir:{value:0},uBrume:{value:.0021},uLampes:{value:new I},uCri:{value:0},uTel:{value:0},uFeux:{value:1}};function m6(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var h6=(e,t,n)=>e+(t-e)*n,g6=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),X=(e,t,n)=>(e=g6((e-t)/(n-t)))*e*(3-2*e),_6=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*bruit(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
`,eb=`
uniform float uT,uSoir,uAube,uBrume,uNoir;
vec3 ciel(vec3 d){
 float y=max(d.y,0.),s=.5+.5*dot(normalize(d.xz+vec2(1e-5)),vec2(0.,-1.));
 vec3 n=mix(vec3(.050,.040,.135),vec3(.010,.010,.046),pow(y,.42))+vec3(.085,.040,.062)*exp(-y*10.);
 vec3 o=mix(vec3(.014,.010,.062),vec3(.13,.042,.19),exp(-y*2.6));
 o=mix(o,vec3(.78,.12,.20),exp(-y*6.5)*(.14+.80*s*s));
 o=mix(o,vec3(1.7,.62,.20),exp(-y*17.)*s*s*s);
 vec3 a=mix(vec3(.040,.085,.27),vec3(.26,.20,.40),exp(-y*3.));
 a=mix(a,vec3(.88,.30,.30),exp(-y*7.)*(.2+.8*s*s));
 a=mix(a,vec3(1.75,.80,.26),exp(-y*17.)*pow(s,4.));
 return mix(mix(n,o,uSoir),a,uAube);
}
vec3 brumer(vec3 c,vec3 w){
 vec3 v=w-cameraPosition;float d=length(v);vec3 r=v/max(d,1e-4);
 float dy=v.y/48.,k=exp(-max(cameraPosition.y,0.)/48.),q=abs(dy)<1e-3?1.:(1.-exp(-dy))/dy;
 float f=1.-exp(-d*uBrume*(k*q+.10));
 vec3 b=ciel(normalize(vec3(r.x,max(r.y,0.)*.7+.02,r.z)))*.85+vec3(.030,.015,.022)*(1.-uAube)*k;
 return mix(c,b,clamp(f,0.,1.));
}`,tb=()=>({uT:p6.uT,uSoir:p6.uSoir,uAube:p6.uAube,uBrume:p6.uBrume,uNoir:p6.uNoir});function Z({v:e,f:t,u:n={},...r}){return new np({uniforms:{...tb(),...n},vertexShader:e,fragmentShader:_6+eb+t,...r})}var nb=e=>{var t=new ip({roughness:.8,metalness:0,...e});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,tb()),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMonde;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 mw_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      mw_=instanceMatrix*mw_;
      #endif
      vMonde=(modelMatrix*mw_).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMonde;`+eb).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*ciel(vec3(0.,.4,-1.))*.35;outgoingLight=brumer(outgoingLight,vMonde);
#include <opaque_fragment>`)},t};function rb(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`,{willReadFrequently:!1}),e,t);let a=new hc(i);return a.colorSpace=r.data?``:p,a.anisotropy=8,r.repete&&(a.wrapS=a.wrapT=1e3),r.net&&(a.magFilter=a.minFilter=cl,a.generateMipmaps=!1),a}function ib(e,{fixe:t=!1}={}){let n=new fa,r=e.length,i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2);e.forEach((e,t)=>{i.set(e.p,t*3),a.set(e.c,t*3),o[t*2]=e.r,o[t*2+1]=e.v??0}),n.setAttribute(`position`,new pi(i,3)),n.setAttribute(`aC`,new pi(a,3)),n.setAttribute(`aS`,new pi(o,2));let s=new dc(n,Z({transparent:!0,depthWrite:!1,blending:2,u:{uH:ib.uH,uFeux:p6.uFeux},v:`attribute vec3 aC;attribute vec2 aS;varying vec3 vC;varying vec3 vM;uniform float uH,uT,uFeux;
    void main(){vM=position;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;float t=aS.x*uH/max(-e.z,.1);
    float b=aS.y<.5?1.:aS.y<1.5?step(.0,sin(uT*2.2+position.x)):aS.y<2.5?step(.35,fract(sin(floor(uT*14.)*12.9+position.z)*43758.5))*step(.3,sin(uT*.9+position.x)):1.;
    vC=aC*b*${t?`1.`:`uFeux`}*min(1.,t/2.2);gl_PointSize=clamp(t,2.2,uH*1.4);}`,f:`varying vec3 vC;varying vec3 vM;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,3.)*.55+exp(-d*d*60.)*1.6;
    float l=length(vM-cameraPosition);gl_FragColor=vec4(vC*a*exp(-l*.0011),1.);}`}));return s.frustumCulled=!1,s}function ab(e,t=[.12,.12,.14],n=0){let r=new _s(new tl(1,1,1),Z({u:{uC:{value:new I(...t)}},v:`varying vec3 vM,vN;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vM=w.xyz;vN=normalize(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM,vN;uniform vec3 uC;void main(){vec3 N=normalize(vN);vec3 c=uC*(ciel(normalize(N+vec3(0.,.4,0.)))*2.+.05+${n.toFixed(2)}*(.6+.4*N.y));gl_FragColor=vec4(brumer(c,vM),1.);}`}),e.length),i=new ge,a=new I,o=new I,s=new F,c=new I(0,1,0),l=new I;return e.forEach((e,t)=>{a.set(...e[0]),o.set(...e[1]);let n=a.distanceTo(o);l.copy(o).sub(a).normalize(),s.setFromUnitVectors(c,l),a.add(o).multiplyScalar(.5),r.setMatrixAt(t,i.compose(a,s,l.set(e[2],n,e[3]??e[2])))}),r.frustumCulled=!1,r}function ob(e,t,n,r,i,{force:a=3,defile:o=0,u:s={},allume:c=`1.`}={}){let l=rb(n,r,(e,t,n)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,n),i(e,t,n)},{net:!0,repete:!0});return new J(new uf(e,t),Z({side:2,u:{t:{value:l},n:{value:new P(n,r)},...s},v:`varying vec2 vU;varying vec3 vM;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec2 vU;varying vec3 vM;uniform sampler2D t;uniform vec2 n;${Object.keys(s).map(e=>`uniform ${typeof s[e].value==`number`?`float`:`vec3`} ${e};`).join(``)}
    void main(){vec2 p=vec2(vU.x+floor(uT*${o.toFixed(2)}*n.x)/n.x,vU.y);vec2 g=vU*n,f=fract(g)-.5;float px=fwidth(g.x),d=mix(smoothstep(.46,.30,length(f))*1.7,1.,smoothstep(.25,.7,px));
    if(!gl_FrontFacing){gl_FragColor=vec4(brumer(vec3(.01),vM),1.);return;}
    vec3 c=texture2D(t,(floor(p*n)+.5)/n).rgb;c=c*c;gl_FragColor=vec4(brumer(vec3(.006,.005,.012)+(c*${a.toFixed(2)}+.012)*d*(${c}),vM),1.);}`}))}function sb(e,{leger:t}){let n={type:s,depthBuffer:!1,minFilter:ll,magFilter:ll},r=new pe(4,4,{type:s,samples:t?2:4}),i=t?5:6,a=Array.from({length:i},()=>new pe(4,4,n)),o=Array.from({length:i-1},()=>new pe(4,4,n)),c=new ph(-1,1,1,-1,0,1),l=new hn,u=new fa;u.setAttribute(`position`,new pi(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let d=new J(u);d.frustumCulled=!1,l.add(d);let f=(e,t)=>new np({vertexShader:`varying vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 vU;`+e,uniforms:t,depthTest:!1,depthWrite:!1}),p=f(`uniform sampler2D a;uniform vec2 px;uniform float seuil;vec3 s(vec2 d){vec3 c=min(texture2D(a,vU+d*px).rgb,vec3(24.));return c/(1.+seuil*max(c.r,max(c.g,c.b))*.12);}
   void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
   if(seuil>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.45,1.8,l);}gl_FragColor=vec4(c,1.);}`,{a:{value:null},px:{value:new P},seuil:{value:0}}),m=f(`uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=float((2-abs(x))*(2-abs(y)))/16.;c+=texture2D(a,vU+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(texture2D(b,vU).rgb+c*.92,1.);}`,{a:{value:null},b:{value:null},px:{value:new P}}),h=f(`uniform sampler2D a,b;uniform float uV,uT,uEclat,uNoirci,uA,uPl;uniform vec2 uF,uPs;uniform sampler2D uP;uniform vec4 uPc;
   float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   vec3 aces(vec3 x){x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);}
   // Le film plein écran : ses couleurs sont déjà les bonnes, il ne passe pas par la pellicule.
   vec3 film(vec2 p){vec3 c=texture2D(uP,uPc.xy+clamp(.5+(p-.5)*uPs,.001,.999)*uPc.zw).rgb;return c*c;}
   void main(){vec2 d=vU-uF;float r=length(d*vec2(uA,1.));vec3 c=vec3(0.);float bl=uV*smoothstep(.20,1.05,r)*.062,j=h(gl_FragCoord.xy+fract(uT)*61.);
    float ca=.0011+uV*.0016;int n=bl>.0008?8:1;if(uPl<1.){for(int i=0;i<n;i++){float k=1.-bl*(float(i)+j)/8.;vec2 p=uF+d*k;c+=vec3(texture2D(a,p+d*ca*r).r,texture2D(a,p).g,texture2D(a,p-d*ca*r).b);}c/=float(n);
    c+=texture2D(b,vU).rgb*.105;c*=1.55;c=c*(1.+uEclat)+(uEclat*.45+uEclat*uEclat*2.)*vec3(1.06,.98,.84);
    c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);}
    if(uPl>0.){vec3 q=vec3(0.);for(int i=0;i<n;i++){float k=1.-bl*(float(i)+j)/8.;vec2 p=uF+d*k;q+=vec3(film(p+d*ca*r).r,film(p).g,film(p-d*ca*r).b);}q/=float(n);q=q*(1.+uEclat*1.6)+(uEclat*.35+uEclat*uEclat*1.6)*vec3(1.06,.98,.84);c=mix(c,sqrt(min(q,1.)),uPl);}
    vec2 e=vU-.5;c*=1.-dot(e,e)*.62;c+=(h(gl_FragCoord.xy+fract(uT*7.3)*997.)-.5)*.028*(1.-c*.6);
    gl_FragColor=vec4(c*(1.-uNoirci),1.);}`,{a:{value:null},b:{value:null},uV:{value:0},uT:{value:0},uEclat:{value:0},uNoirci:{value:0},uA:{value:1},uF:{value:new P(.5,.5)},uP:{value:null},uPl:{value:0},uPs:{value:new P(1,1)},uPc:{value:new de(0,0,1,1)}}),g=(t,n)=>{d.material=t,e.setRenderTarget(n),e.render(l,c)};return{fin:h.uniforms,taille(e,t){r.setSize(e,t),h.uniforms.uA.value=e/t;let n=e,s=t;for(let e=0;e<i;e++)n=Math.max(2,n>>1),s=Math.max(2,s>>1),a[e].setSize(n,s),e<i-1&&o[e].setSize(n,s)},dessiner(t,n){if(h.uniforms.uPl.value>=1){g(h,null);return}e.setRenderTarget(r),e.render(t,n);let s=r;for(let e=0;e<i;e++){let t=p.uniforms;t.a.value=s.texture,t.px.value.set(1/s.width,1/s.height),t.seuil.value=+!e,g(p,a[e]),s=a[e]}for(let e=i-2;e>=0;e--){let t=m.uniforms;t.a.value=s.texture,t.b.value=a[e].texture,t.px.value.set(1/s.width,1/s.height),g(m,o[e]),s=o[e]}h.uniforms.a.value=r.texture,h.uniforms.b.value=s.texture,g(h,null)}}}function cb(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new fa;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=lb(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=lb(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function lb(e){let t,n,r,i=-1,a=0;for(let s=0;s<e.length;++s){let c=e[s];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let l=c.isInterleavedBufferAttribute?o:c.gpuType;if(i===-1&&(i=l),i!==l)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=c.count*n}let s=new t(a),c=new pi(s,n,r),l=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=l/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);c.setComponent(t+e,i,n)}}else s.set(r.array,l);l+=r.count*n}return i!==void 0&&(c.gpuType=i),c}ib.uH={value:900},new Int32Array(new Float64Array(1).buffer);var ub=-11,db=14,fb=-22,pb=7,mb=(e,t)=>e+`_`+t,hb=new Set,gb=(e,t,n,r)=>{for(let i=e;i<=t;i++)for(let e=n;e<=r;e++)hb.add(mb(i,e))};gb(-2,1,-2,1),gb(-4,-1,-15,-12),gb(3,3,-16,-16),gb(7,7,-13,-13),gb(8,8,-7,-7),gb(5,5,-3,-3);var _b=[690,-520,165];function e8(e){let t=new tl(1,1,1);t.translate(0,.5,0);let n=new mh;n.index=t.index,n.setAttribute(`position`,t.attributes.position),n.setAttribute(`normal`,t.attributes.normal);let r=e.length,i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*4);e.forEach((e,t)=>{i.set([e.x,e.y??0,e.z],t*3),a.set([e.w,e.h,e.d],t*3),o.set([e.g,e.st,e.mort??0,+((e.y??0)<.1&&e.boutique!==!1)],t*4)}),n.setAttribute(`aP`,new ls(i,3)),n.setAttribute(`aD`,new ls(a,3)),n.setAttribute(`aG`,new ls(o,4)),n.instanceCount=r;let s=new J(n,Z({u:{uFeux:p6.uFeux},v:`attribute vec3 aP,aD;attribute vec4 aG;varying vec3 vM,vN;varying vec2 vF;varying float vL;varying vec4 vG;varying float vH;
    void main(){vec3 l=position*aD;vM=aP+l;vN=normal;vG=aG;vH=aD.y;
     if(abs(normal.x)>.5){vF=vec2(l.z+aD.z*.5,l.y+aP.y);vL=aD.z;}else{vF=vec2(l.x+aD.x*.5,l.y+aP.y);vL=aD.x;}
     gl_Position=projectionMatrix*viewMatrix*vec4(vM,1.);}`,f:`varying vec3 vM,vN;varying vec2 vF;varying float vL,vH;varying vec4 vG;uniform float uFeux;
    void main(){
     vec3 V=vM-cameraPosition;float dist=length(V);V/=dist;vec3 N=normalize(vN);
     float g=vG.x,st=vG.y,mort=vG.z,vie=(1.-uAube*.75);
     vec3 sol=vec3(1.,.50,.20),amb=ciel(normalize(vec3(N.x,.45,N.z)))*(.85+1.5*(1.-uSoir)*(1.-uAube));
     float so=max(dot(N,normalize(vec3(.1,.16,-1.))),0.);vec3 dir=(uSoir*vec3(.85,.26,.16)+uAube*vec3(1.5,.86,.50))*so*.5;
     vec3 c;
     if(N.y>.5){
      float n=fbm(vM.xz*.6);c=(vec3(.055,.056,.068)+.05*n)*(ciel(vec3(0.,1.,0.))*3.2+vec3(.05,.03,.04)+uAube*.30);
     }else{
      float bay=st<.5?2.7:st<1.5?3.3:1.75,fh=st<1.5?3.1:3.7;float nb=max(floor(vL/bay),1.);bay=vL/nb;
      vec2 q=vec2(vF.x/bay,(vF.y-4.6)/fh),id=floor(q),f=fract(q);float px=fwidth(vF.x)/bay,py=fwidth(vF.y)/fh,flou=smoothstep(.22,.75,max(px,py));
      float s=h11(g*91.7),face=N.x*1.7+N.z*3.1;float r=h21(id+vec2(g*311.,face*17.));
      vec3 mur=st<.5?mix(vec3(.20,.075,.052),vec3(.24,.16,.11),s):st<1.5?mix(vec3(.24,.23,.24),vec3(.19,.17,.21),s):vec3(.035,.045,.062);
      if(st<.5){vec2 b=vec2(vF.x/.24,vF.y/.075);b.x+=.5*mod(floor(b.y),2.);vec2 fb=fract(b);float j=step(.06,fb.x)*step(.14,fb.y);mur*=mix(mix(.55,1.,j)*(.78+.44*h21(floor(b))),.9,smoothstep(12.,45.,dist));}
      else mur*=.80+.35*fbm(vec2(vF.x*.35,vF.y*.10)+g*30.)-.25*smoothstep(.55,.8,bruit(vec2(vF.x*1.3,vF.y*.05+g*9.)));
      vec2 lo=st<.5?vec2(.24,.24):st<1.5?vec2(.16,.26):vec2(.045,.10),hi=1.-vec2(lo.x,st<1.5?.14:.05);
      vec2 aa=vec2(px,py)+1e-4;float w=smoothstep(lo.x-aa.x,lo.x+aa.x,f.x)*smoothstep(hi.x+aa.x,hi.x-aa.x,f.x)*smoothstep(lo.y-aa.y,lo.y+aa.y,f.y)*smoothstep(hi.y+aa.y,hi.y-aa.y,f.y);
      w*=step(0.,q.y)*step(vF.y,vH-1.1);
      float montant=st<1.5?1.-.75*(1.-smoothstep(.018,.03,abs(f.x-.5)))*(1.-flou):1.;
      float allume=step(r,(st>1.5?.30:.36)*(1.-mort*.97)*vie*(1.-uNoir))*step(.02,r);
      // Derrière chaque vitre, une vraie pièce avec de la profondeur.
      vec3 Tg=abs(N.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.);vec3 rd=vec3(dot(V,Tg),V.y,max(-dot(V,N),.02));
      vec3 ro=vec3(f*vec2(bay,fh),0.),salle=vec3(bay,fh,4.);vec3 iv=1./(rd+vec3(1e-5));vec3 t3=max(-ro*iv,(salle-ro)*iv);float t=min(t3.x,min(t3.y,t3.z));vec3 h=ro+rd*t;
      float k=h21(id*1.7+g*77.+face);vec3 lum=k<.62?vec3(1.,.56,.22):k<.80?vec3(1.,.74,.44):k<.93?vec3(.62,.80,1.):mix(vec3(.25,.45,1.),vec3(.6,.7,1.),step(.5,fract(uT*(1.+k*3.)+sin(uT*5.+k*40.)*.3)));
      vec3 pi=mix(vec3(.80,.72,.62),vec3(.55,.62,.70),step(.5,fract(k*7.)));if(h.y<.03)pi*=.35;else if(h.z>3.95)pi*=mix(.35,1.,smoothstep(.9,1.,h.y+step(.45,fract(h.x*.7+k*9.))*.6));
      float dl=length(h-vec3(bay*.5,fh*.86,2.));vec3 dedans=pi*lum*(.35+2.4/(1.+dl*dl*1.3))*(.5+k*.8);
      float rid=step(.55,fract(k*13.));float pli=.75+.25*sin(f.x*bay*26.);if(rid>.5&&abs(f.x-.5)>.13+.2*fract(k*31.))dedans=lum*vec3(.9,.65,.45)*.75*pli*(.5+k*.7);
      vec3 moyen=lum*.78*(.5+k*.7);dedans=mix(dedans,moyen,smoothstep(60.,200.,dist));
      vec3 R=reflect(V,N);float fr=.05+.80*pow(1.-max(-dot(V,N),0.),4.);vec3 vitre=ciel(normalize(vec3(R.x,abs(R.y)*.6+.02,R.z)))*(fr*.9+(st>1.5?.22:.10))+vec3(.004,.005,.008);
      vitre+=vec3(1.,.55,.25)*.16*exp(-vF.y/8.)*fr*uFeux*(1.-mort);
      vitre=mix(vitre,dedans*1.25,allume)*montant;
      float rue=exp(-max(vF.y-1.,0.)/7.5)*(.65+.35*cos(vF.x*.236));
      vec3 lm=amb+dir+sol*rue*1.5*uFeux*(1.-mort*.95)*(1.-uAube*.8)*(1.-uNoir*.8)+.012;
      // Corniches, rebords de fenêtres
      float reb=(1.-flou)*smoothstep(.06,.0,abs(f.y-lo.y+.03))*step(lo.x-.04,f.x)*step(f.x,hi.x+.04)*step(0.,q.y);mur*=1.+.7*reb;mur*=1.-.35*(1.-flou)*smoothstep(.10,.0,lo.y-.05-f.y)*step(f.y,lo.y-.05)*step(lo.x,f.x)*step(f.x,hi.x);
      mur*=mix(1.,1.5,smoothstep(vH-1.,vH-.85,vF.y));
      c=mix(mur*lm*1.45,vitre,w);
      vec3 cm=mix(mur*lm*1.45,mix(vitre,moyen,allume),(hi.x-lo.x)*(hi.y-lo.y)*step(0.,q.y)*step(vF.y,vH-1.1));c=mix(c,cm,flou);
      // Rez-de-chaussée : vitrines et enseignes
      if(vF.y<4.6&&vG.w>.5){float b=floor(vF.x/6.),fx=fract(vF.x/6.);float e=h21(vec2(b,g*57.+face));float ouvert=step(e,.42)*(1.-mort)*(1.-uNoir)*vie;
       vec3 col=e<.10?vec3(1.,.18,.22):e<.20?vec3(.18,.75,1.):e<.30?vec3(1.,.72,.36):vec3(.70,1.,.80);
       float vit=step(.05,fx)*step(fx,.95)*step(.45,vF.y)*step(vF.y,3.1);vec3 rideau=vec3(.10,.10,.12)*(.7+.3*step(.5,fract(vF.y*6.)))*lm;
       float ob=bruit(vec2(vF.x*2.2,vF.y*1.6)+e*50.);vec3 boutique=mix(vec3(1.,.80,.56),col,.35)*(.35+1.1*smoothstep(.3,.8,ob))*(.6+.4*smoothstep(.4,3.,vF.y));
       c=mix(mur*lm,mix(rideau,boutique,ouvert),vit);
       float ens=step(3.35,vF.y)*step(vF.y,4.15)*step(.08,fx)*step(fx,.92);c=mix(c,mix(mur*lm*.5,col*(.35+2.2*smoothstep(.42,.6,bruit(vec2(vF.x*5.,3.)+e*99.))*step(3.5,vF.y)*step(vF.y,4.)),ouvert),ens);}
     }
     gl_FragColor=vec4(brumer(c,vM),1.);}`}));return s.frustumCulled=!1,s}function t8(e,{leger:t,passage:n=[],calme:r=[0,0]}){let i=m6(2608),a=new on,o=[],s=[],c=[],l=(t,n,r,a,l,u)=>{for(let i of e)Math.abs(i.x-t)<r/2+5&&Math.abs(i.z-n)<a/2+5&&i.y<l+7&&(l=i.y-7);if(l<7)return;let d=+(Math.hypot(t-_b[0],n-_b[1])<_b[2]),f=i();o.push({x:t,z:n,w:r,d:a,h:l,st:u,g:f,mort:d}),l>50&&i()<.5&&c.push({p:[t,l+7,n],c:[1.5,.06,.05],r:3.2,v:1});let p=1+Math.floor(i()*4);for(let e=0;e<p;e++){let e=1.4+i()*3;r>9&&a>9&&s.push([t+(i()-.5)*(r-6),l,n+(i()-.5)*(a-6),e,.8+i()*2.4,e*(.6+i()*.7)])}l>34&&i()<.6&&s.push([t,l,n,.22,7,.22])},u=(e,t,n,r,a)=>{if(a<4&&(n>30||r>30||n>18&&r>18&&i()<.45)){let o=.36+i()*.28;n>r?(u(e-n/2+n*o/2,t,n*o,r,a+1),u(e+n/2-n*(1-o)/2,t,n*(1-o),r,a+1)):(u(e,t-r/2+r*o/2,n,r*o,a+1),u(e,t+r/2-r*(1-o)/2,n,r*(1-o),a+1));return}let o=Math.exp(-((e-60)**2+(t+560)**2)/9e4),s=Math.exp(-((e-380)**2+(t+1100)**2)/5e4),c=15+i()*15+o*i()*i()*105+s*i()*18,d=i()<.52?0:1;c>44&&i()<.75&&(d=2),Math.abs(e-440)<130&&Math.abs(t+200)<170&&(c=Math.min(c,27));let f=i()<.4?1.6:.1;c>52&&Math.min(n,r)>17?(l(e,t,n-f,r-f,13+i()*9,d===2?1:d),l(e,t,n*.72,r*.72,c,d)):l(e,t,n-f,r-f,c,d)};for(let e=ub;e<=db;e++)for(let t=fb;t<=pb;t++)hb.has(mb(e,t))||u(e*80+40,t*80+40,62,62,0);let d=(e,t,n,r,a,s,c=0)=>o.push({x:e,z:t,w:n,d:r,h:a,st:s,g:i(),mort:c,boutique:!1});d(267,-1266.6,25,9,21,0),d(294.5,-1266.6,29,9,17,0),d(254,-1240,10,44,13,0),d(306,-1246,10,32,19,1),d(705,-520,12,62,17,0,1),d(680,-494.5,38,11,14,1,1),d(676,-546,30,10,12,0,1);let f=[];for(let e of o){let t=e.h;for(let r of n)Math.abs(r.x-e.x)<e.w/2+5&&Math.abs(r.z-e.z)<e.d/2+5&&(t=Math.min(t,r.y-7));t<e.h&&(e.h=Math.max(4,t),f.push(e))}let p=(e,t)=>f.some(n=>Math.abs(e-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2),m=(e,t,n)=>{for(let r=e.length-1;r>=0;r--)p(t(e[r]),n(e[r]))&&e.splice(r,1)};m(s,e=>e[0],e=>e[2]),m(c,e=>e.p[0],e=>e.p[2]),a.add(e8(o));let h=new tl(1,1,1);h.translate(0,.5,0);let g=Z({v:`varying vec3 vM,vN;void main(){vec4 w=instanceMatrix*vec4(position,1.);vM=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM,vN;void main(){vec3 N=normalize(vN);vec3 c=vec3(.10,.10,.12)*(ciel(normalize(N+vec3(0.,.5,0.)))*1.6+.02+uAube*.2*max(-N.z,0.));gl_FragColor=vec4(brumer(c,vM),1.);}`}),_=new _s(h,g,s.length),v=new ge;s.forEach((e,t)=>_.setMatrixAt(t,v.makeScale(e[3],e[4],e[5]).setPosition(e[0],e[1],e[2]))),_.frustumCulled=!1,a.add(_);let y=new J(new uf(5200,5200).rotateX(-Math.PI/2),Z({u:{uFeux:p6.uFeux,uMort:{value:new I(..._b)},uStand:{value:new P(...r)}},v:`varying vec3 vM;void main(){vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM;uniform float uFeux;uniform vec3 uMort;uniform vec2 uStand;const float PP=80.,L=26.6667;
    float reseau(vec2 q,float s){ // distance au lampadaire le plus proche
      float a=1e9;vec2 r=q-PP*floor(q/PP+.5);
      vec2 u=vec2(abs(r.x)-7.4,mod(q.y,L)-L*.5);a=min(a,dot(u,u));vec2 v=vec2(abs(r.y)-7.4,mod(q.x,L)-L*.5);a=min(a,dot(v,v));return a;}
    float ovale(vec2 d){d=abs(d)/vec2(104.5,87.5);d*=d*d*d*d;return d.x+d.y;}
    void main(){vec2 p=vM.xz,oA=p,oB=p-vec2(-160.,-1040.);if(ovale(oA)<1.||ovale(oB)<1.)discard;bool place=max(abs(oA.x),abs(oA.y))<151.||max(abs(oB.x),abs(oB.y))<151.;vec3 V=vM-cameraPosition;float dist=length(V);V/=dist;
     vec2 r=p-PP*floor(p/PP+.5);vec2 a=abs(r);float dr=min(a.x,a.y),route=smoothstep(6.05,5.95,dr),trottoir=1.-smoothstep(8.9,9.1,dr);
     if(place){route=0.;trottoir=1.;}float n=fbm(p*.35),n2=bruit(p*9.);vec3 c=mix(vec3(.050),vec3(.036,.037,.043)*(.75+.5*n2),route);
     if(route<.5&&trottoir>.5){vec2 d=fract(p/1.2);c=vec3(.085,.082,.088)*(.8+.3*n)*(.82+.18*step(.03,d.x)*step(.03,d.y));}
     if(trottoir<.5)c=vec3(.034,.034,.040)*(.7+.6*n);
     float carrefour=step(a.x,9.)*step(a.y,9.);float axe=a.x<a.y?r.x:r.y,lon=a.x<a.y?p.y:p.x,lr=max(a.x,a.y);
     float tr=smoothstep(.10,.06,abs(axe))*step(.45,fract(lon/6.))*(1.-carrefour)*route;if(place)tr=0.;float zebre=place?0.:step(9.6,lr)*step(lr,12.6)*step(.5,fract(axe/1.1))*route;
     c=mix(c,vec3(.33),(tr+zebre)*.75*(.6+.4*n2)*exp(-dist*.004));
     float vif=1.-smoothstep(uMort.z*.72,uMort.z*.95,length(p-uMort.xy));float F=uFeux*(1.-vif)*(1.-uNoir*.7)*(1.-uAube*.85);
     vec3 lam=vec3(1.,.55,.24);float d2=place?dot(mod(p,30.)-15.,mod(p,30.)-15.)+40.:reseau(p,1.);vec3 lum=ciel(vec3(0.,.8,-.6))*2.4+lam*F*(4.2*pow(62./(62.+d2),2.)+.22)+uAube*vec3(.35,.26,.22);
     c*=lum*1.5;
     float flaque=smoothstep(.46,.62,fbm(p*.16+4.))*.8+.2;vec3 Nn=normalize(vec3((bruit(p*3.)-.5)*.05*(1.-flaque*.7),1.,(bruit(p*3.+9.)-.5)*.05*(1.-flaque*.7)));
     vec3 Rf=reflect(V,Nn);Rf.y=abs(Rf.y)+.004;float fr=.035+.9*pow(1.-max(-V.y,0.),5.);
     float t=8./Rf.y;vec2 q=p+Rf.xz*t;float s=.25+t*.045*(1.3-flaque);float spec=exp(-reseau(q,1.)/(s*s*2.))*min(1.,1.2/s);if(place)spec*=smoothstep(45.,120.,length(p-uStand));
     vec3 refl=ciel(Rf)*.8+lam*spec*16.*F*exp(-t*.006);
     // Les façades et leurs vitrines dans l'eau
     vec2 bord=(9.*sign(Rf.xz)-r)/(Rf.xz+sign(Rf.xz)*1e-4);float tm=a.x<a.y?bord.x:bord.y;if(tm>0.&&tm<160.&&!place){float hy=Rf.y*tm;vec2 pm=p+Rf.xz*tm;float cu=floor((a.x<a.y?pm.y:pm.x)/6.);float e=h21(vec2(cu,floor((a.x<a.y?p.x:p.y)/PP+.5)*7.));
       vec3 v=(e<.12?vec3(1.,.2,.24):e<.25?vec3(.25,.7,1.):vec3(1.,.70,.40))*step(e,.45)*smoothstep(4.6,3.4,hy)*1.5+vec3(1.,.55,.25)*.35*step(.66,h21(vec2(cu*2.,floor(hy/3.1))+e*9.))*step(hy,22.);v*=(.35+.65*fbm(p*vec2(1.7,1.7)))*smoothstep(0.,.18,fract((a.x<a.y?pm.y:pm.x)/6.))*smoothstep(1.,.82,fract((a.x<a.y?pm.y:pm.x)/6.));refl=mix(refl,refl*.25+v*F*.55,.80*step(hy,24.)*(1.-carrefour)*exp(-tm*.03));}
     c=mix(c,refl,fr*(route*.95+trottoir*(1.-route)*.45+.10)*(.35+.65*flaque));
     gl_FragColor=vec4(brumer(c,vM),1.);}`}));y.position.y=0,a.add(y);let b=[],x=[];for(let e=ub;e<=15;e++)for(let t=-1746.67;t<560;t+=80/3)for(let n of[-1,1])b.push([e*80+n*7.4,t,n,0]);for(let e=fb;e<=8;e++)for(let t=-866.67;t<1120;t+=80/3)for(let n of[-1,1])b.push([t,e*80+n*7.4,0,n]);let S=b.filter(e=>!((e,t)=>hb.has(mb(Math.floor(e/80),Math.floor(t/80)))&&[[0,0],[-160,-1040]].some(n=>Math.abs(e-n[0])<150&&Math.abs(t-n[1])<150))(e[0],e[1])),C=[];for(let e of S){let t=Math.hypot(e[0]-_b[0],e[1]-_b[1]);x.push(e),t<_b[2]*.9?i()<.1&&C.push({p:[e[0]-e[2]*1.6,8,e[1]-e[3]*1.6],c:[1.1,.5,.2],r:5,v:2}):C.push({p:[e[0]-e[2]*1.6,8,e[1]-e[3]*1.6],c:[2.1,1.05,.42],r:5.2})}let w=new _s(cb([new tl(.16,8.2,.16).translate(0,4.1,0),new tl(1.8,.1,.12).translate(-.8,8.15,0),new tl(.7,.12,.26).translate(-1.6,8.1,0)]),g,x.length),T=new at,E=new F,D=new I(1,1,1),O=new I;x.forEach((e,t)=>{T.set(0,e[2]>0?0:e[2]<0?Math.PI:e[3]>0?-Math.PI/2:Math.PI/2,0),w.setMatrixAt(t,v.compose(O.set(e[0],0,e[1]),E.setFromEuler(T),D))}),w.frustumCulled=!1,a.add(w),a.add(ib(C)),a.add(ib(c));let k=[];for(let e=0;e<(t?3e3:7e3);e++){let e=i()*6.283,t=1500+i()*i()*1900,n=100+Math.cos(e)*t,r=-640+Math.sin(e)*t,a=i();k.push({p:[n,4+i()*16,r],c:a<.8?[1.1,.55,.22]:[.6,.75,1.1],r:7})}return a.add(ib(k)),a.add(function(e,t){let n=n8(),r=new mh;for(let e in n.attributes)r.setAttribute(e,n.attributes[e]);let i=new Float32Array(e*4),a=new Float32Array(e*3),o=[-880,1120],s=[-1760,560];for(let n=0;n<e;n++){let e=t()<.5?1:-1,r=+(t()<.55),o;do o=r?ub+Math.floor(t()*26):fb+Math.floor(t()*30);while(r?o>=-4&&o<=1&&o!==0||o===8:o>=-2&&o<=1||o>=-15&&o<=-12||o===-7||o===-6);r&&t()<.22&&(o=0),i.set([o*80+e*-2.9*(r?1:-1),t(),(9+t()*6)*e,r],n*4);let s=t();a.set(s<.4?[.02,.02,.025]:s<.6?[.3,.31,.33]:s<.75?[.25,.03,.03]:s<.88?[.03,.06,.18]:[.45,.43,.4],n*3)}r.setAttribute(`aA`,new ls(i,4)),r.setAttribute(`aB`,new ls(a,3)),r.instanceCount=e;let c=`vec3 place(vec3 p,out float ca,out float sa){float ns=aA.w;vec2 L=ns>.5?vec2(${s[0]}.,${s[1]}.):vec2(${o[0]}.,${o[1]}.);float s=L.x+mod(aA.y*(L.y-L.x)+uT*aA.z,L.y-L.x);
   // La rue qui longe le stade s'arrête : pas de voiture sur les pelouses
   if(ns>.5&&abs(aA.x)<6.&&s>-200.)s=-1700.;float an=ns>.5?-1.5708*sign(aA.z):(aA.z>0.?0.:3.14159);ca=cos(an);sa=sin(an);vec3 r=vec3(p.x*ca+p.z*sa,p.y,-p.x*sa+p.z*ca);return r+(ns>.5?vec3(aA.x,0.,s):vec3(s,0.,aA.x));}`,l=new J(r,Z({v:`attribute vec4 aA;attribute vec3 aB;attribute float aK;varying vec3 vM,vN,vB;varying float vK;uniform float uT;${c}
    void main(){float c,s;vM=place(position,c,s);vN=vec3(normal.x*c+normal.z*s,normal.y,-normal.x*s+normal.z*c);vB=aB;vK=aK;gl_Position=projectionMatrix*viewMatrix*vec4(vM,1.);}`,f:`varying vec3 vM,vN,vB;varying float vK;void main(){vec3 N=normalize(vN),V=normalize(vM-cameraPosition),R=reflect(V,N);float fr=.05+.7*pow(1.-max(-dot(V,N),0.),4.);
     vec3 c=vK<.5?vB:vK<1.5?vec3(.012):vec3(.01);c*=ciel(vec3(0.,.7,-.7))*1.4+vec3(.9,.5,.22)*max(N.y,0.)*.8*(.5+.5*cos(vM.z*.236))+.02;c+=ciel(normalize(vec3(R.x,abs(R.y)+.05,R.z)))*fr+vec3(1.,.55,.25)*pow(max(R.y,0.),14.)*.6;
     if(vK>3.5)c=vec3(5.,.12,.08);else if(vK>2.5)c=vec3(7.,6.4,5.4);gl_FragColor=vec4(brumer(c,vM),1.);}`}));l.frustumCulled=!1;let u=new uf(1,1),d=new mh;d.index=u.index,d.setAttribute(`position`,u.attributes.position),d.setAttribute(`aA`,r.attributes.aA),d.instanceCount=e;let f=new J(d,Z({transparent:!0,depthWrite:!1,blending:2,v:`attribute vec4 aA;varying vec2 vU;varying vec3 vM;uniform float uT;${c}void main(){vU=position.xy*2.;float c,s;vM=place(vec3(position.x*17.+(position.x>0.?3.5:-1.),.07,position.y*(position.x>0.?5.5:3.)),c,s);gl_Position=projectionMatrix*viewMatrix*vec4(vM,1.);}`,f:`varying vec2 vU;varying vec3 vM;void main(){float a=exp(-vU.y*vU.y*4.)*smoothstep(1.,.15,abs(vU.x))*smoothstep(.0,.2,abs(vU.x));vec3 c=vU.x>0.?vec3(1.,.88,.66)*.42:vec3(1.,.03,.02)*.26;gl_FragColor=vec4(c*a*(1.-uAube)*exp(-length(vM-cameraPosition)*.004),1.);}`}));f.frustumCulled=!1;let p=new on;return p.add(l,f),p}(t?260:620,i)),a}function n8(){let e=new du;e.moveTo(-2.15,.28),e.lineTo(2.1,.28),e.quadraticCurveTo(2.25,.5,2.12,.72),e.quadraticCurveTo(1.6,.86,1,.9),e.lineTo(-1.9,.95),e.quadraticCurveTo(-2.2,.8,-2.15,.28);let t=new du;t.moveTo(1.05,.88),t.quadraticCurveTo(.55,1.32,.15,1.4),t.lineTo(-1.1,1.38),t.quadraticCurveTo(-1.6,1.2,-1.85,.9);let n=(e,t,n)=>new sf(e,{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:6}).translate(0,0,-t/2),r=[[n(e,1.6,.08),0],[n(t,1.25,.12),1]];for(let e of[-1.35,1.4])for(let t of[-.86,.86])r.push([new rl(.33,.33,.22,16).rotateX(Math.PI/2).translate(e,.33,t),2]);for(let e of[-.6,.6])r.push([new tl(.06,.14,.34).translate(2.24,.62,e),3]),r.push([new tl(.06,.13,.4).translate(-2.26,.74,e),4]);return cb(r.map(([e,t])=>((e=e.index?e.toNonIndexed():e).deleteAttribute(`uv`),e.setAttribute(`aK`,new pi(new Float32Array(e.attributes.position.count).fill(t),1)),e)))}var r8=60,i8=43,a8=5,o8=(e,t)=>{let n=Math.cos(e),r=Math.sin(e),i=2/a8;return[(r8+t)*Math.sign(n)*Math.abs(n)**i,(i8+t)*Math.sign(r)*Math.abs(r)**i]};function s8(e,t){let n=[0],r=o8(0,t);for(let e=1;e<=4e3;e++){let i=o8(e/4e3*Math.PI*2,t);n.push(n[e-1]+Math.hypot(i[0]-r[0],i[1]-r[1])),r=i}let i=[],a=0;for(let t=0;t<e;t++){let r=t/e*n[4e3];for(;n[a+1]<r;)a++;i.push((a+(r-n[a])/(n[a+1]-n[a]||1))/4e3*Math.PI*2)}return{angles:i,long:n[4e3]}}function c8(e,t,n=220){let{angles:r,long:i}=s8(n,20),a=[],o=[],s=[],c=0,l=0;for(let t=0;t<e.length-1;t++){let[u,d]=e[t],[f,p]=e[t+1],m=Math.hypot(f-u,p-d);for(let e=0;e<=n;e++){let t=r[e%n],h=o8(t,u),g=o8(t,f);a.push(h[0],d,h[1],g[0],p,g[1]),o.push(e/n*i,c,e/n*i,c+m),e<n&&s.push(l,l+1,l+2,l+1,l+3,l+2),l+=2}c+=m}let u=new fa;return u.setAttribute(`position`,new gi(a,3)),u.setAttribute(`uv`,new gi(o,2)),u.setIndex(s),u.computeVertexNormals(),new J(u,t)}var l8=`c*=(.74+.45*fbm(vec2(vU.x*.35,vL.y*.12)))*(.80+.20*smoothstep(.0,.04,abs(fract(vL.y/3.75)-.5)*.27));float X=fract(vU.x/8.)*8.-4.;vec3 V=normalize(vM-cameraPosition),tg=vec3(-N.z,0.,N.x);float pr=6./max(-dot(V,N),.12);vec2 fo=vec2(X-dot(V,tg)*pr,vL.y+V.y*pr);
     float porte=smoothstep(1.75,1.70,abs(X))*smoothstep(3.45,3.40,vL.y),fond=smoothstep(1.8,1.6,abs(fo.x))*smoothstep(3.5,3.3,fo.y)*step(0.,fo.y);float cadre=max(step(abs(abs(fract(X/1.7+.5)-.5)-.0),.022),max(step(abs(vL.y-2.55),.05),step(abs(vL.y-1.05),.03)));vec3 dd=vec3(1.,.60,.29)*mix(.30,.78,fond)*(.35+.75*smoothstep(-.3,3.2,fo.y))*(.55+.9*exp(-pow((fo.y-2.9)/.35,2.)))*(1.-.55*step(fo.y,1.15)*step(.45,fract(fo.x*.9+.2)))*(1.-.85*cadre)*(1.-.65*uAube);
     c=mix(c+vec3(1.,.55,.25)*.16*exp(-max(abs(X)-1.7,0.)*1.1)*exp(-max(vL.y-3.4,0.)*.9)*(1.-uAube),dd/max(lm,vec3(.02)),porte);c+=step(abs(X),2.1)*step(3.72,vL.y)*step(vL.y,3.90)*vec3(1.6,1.0,.55)*(1.-uAube*.7)/max(lm,vec3(.05));`;function u8({x:e,z:t,intro:n=!1,leger:r,video:i}){let a=new on,o=m6(n?7:11);a.position.set(e,0,t);let s={value:+!n},c={value:n?new I(1,.74,.46):new I(.86,.95,1.08)},l={value:new I(.5,.6,.5)},u={value:0},d=`uniform float uE,uCri,uV;uniform vec3 uTeinte,uImage;`,f={uE:s,uTeinte:c,uImage:l,uV:u,uCri:p6.uCri},p=`varying vec3 vM,vN,vL;varying vec2 vU;void main(){vU=uv;vL=position;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,m=new J(new uf(122,88,1,1).rotateX(-Math.PI/2),Z({u:f,v:p,f:`${d}varying vec3 vM,vN,vL;varying vec2 vU;
    float tr(float d,float w){float a=fwidth(d);return smoothstep(w+a,w,abs(d))*min(1.,.16/max(a,.001));}
    float boite(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return length(max(d,0.))+min(max(d.x,d.y),0.);}
    void main(){vec2 p=vL.xz;vec3 V=vM-cameraPosition;float dist=length(V);V/=dist;
     float bande=step(.5,fract(p.x/10.94+.5*0.)),b2=step(.5,fract(p.y/11.33));float n=fbm(p*.7),br=bruit(p*vec2(38.,46.))*exp(-dist*.05)+bruit(p*vec2(14.,17.))*exp(-dist*.018)*.6;
     vec3 c=mix(vec3(.040,.150,.036),vec3(.066,.220,.050),bande*.65+b2*.35)*(.72+.35*n)*(.72+.62*br);
     vec2 q=abs(p);float l=0.,w=.065;l=max(l,tr(boite(p,vec2(0.),vec2(52.5,34.)),w));l=max(l,tr(p.x,w)*step(q.y,34.));l=max(l,tr(length(p)-9.15,w));l=max(l,smoothstep(.2,.15,length(p)));
     vec2 s=vec2(q.x,p.y);l=max(l,tr(boite(s,vec2(44.25,0.),vec2(8.25,20.16)),w));l=max(l,tr(boite(s,vec2(49.75,0.),vec2(2.75,9.16)),w));l=max(l,tr(length(s-vec2(41.5,0.))-9.15,w)*step(s.x,36.));l=max(l,smoothstep(.2,.15,length(s-vec2(41.5,0.))));
     c=mix(c,vec3(.78),l*.85*(.7+.3*br));if(boite(p,vec2(0.),vec2(57.,38.))>0.)c=vec3(.040,.040,.05)*(.8+.4*n);
     float ecl=uE*(1.05+.25*sin(p.x*.05));vec3 lm=ciel(vec3(0.,.8,-.6))*1.7+uTeinte*ecl*2.15;
     lm+=uImage*uV*3.2*exp(-length(p-vec2(0.,-46.))*.045);
     vec3 R=reflect(V,normalize(vec3((br-.5)*.5,1.,(br-.5)*.4)));c=c*lm+uTeinte*uE*.05*pow(max(1.+V.y,0.),6.)*(.6+br);
     gl_FragColor=vec4(brumer(c,vM),1.);}`}));m.position.y=.02,a.add(m);let h=Z({side:2,u:f,v:p,f:`${d}varying vec3 vM,vN,vL;varying vec2 vU;void main(){${n?``:`if(abs(vL.x)<2.15&&vL.z>40.&&vL.z<48.&&vL.y<3.1)discard;`}vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
     vec3 c=vec3(.14,.135,.16)*(.7+.5*fbm(vU*.5));float r=fract(vU.y/.92);c*=.62+.5*step(.4,r);if(fract(vU.x/24.)<.05)c*=1.8;
     float d=length(vL.xz)/70.;vec3 lm=ciel(normalize(N+vec3(0.,.6,0.)))*2.2+uTeinte*uE*(.55+.35*N.y)*1.;
     vec2 h=vL.xz;bool dehors=dot(normalize(h),N.xz)>.25;if(dehors){lm=ciel(normalize(N+vec3(0.,.5,0.)))*1.6+vec3(1.,.5,.2)*.5*exp(-vL.y*.12);c=vec3(.15,.15,.18);float b=fract(vU.x/4.);c+=step(.42,b)*step(b,.58)*step(6.,vL.y)*vec3(.55,.42,1.1)*(.25+.75*uE)*(1.-uAube)*1.6*(.5+.5*sin(vU.x*.05+uT));${n?l8:``}}
     gl_FragColor=vec4(brumer(c*lm,vM),1.);}`});a.add(c8([[0,.02],[0,1.4],[18,10],[18.2,13],[20,13.2],[42,30],[43.5,30],[44.5,0]],h));let g=n?`IWA GAMES      `:`PROJECT XI     IWA GAMES     `,_=(e,t,r,i)=>{let o=document.createElement(`canvas`).getContext(`2d`);o.font=`900 10px Arial`;let c=Math.ceil(o.measureText(g).width),l=ob(e,1.05,c*Math.round(e*9/c),10,(e,t,r)=>{e.fillStyle=n?`#ffb765`:`#d8ff8a`,e.font=`900 10px Arial`,e.textBaseline=`middle`;for(let n=0;n<t;n+=c)e.fillText(g,n,r/2+.5)},{force:2.3,defile:.012,u:{uE:s},allume:`.25+.75*uE`});l.position.set(t,.62,r),l.rotation.y=i,a.add(l)};_(104,0,-39.5,0),n?_(104,0,39.5,Math.PI):(_(48,-28,39.5,Math.PI),_(48,28,39.5,Math.PI)),_(70,-57.5,0,Math.PI/2),_(70,57.5,0,-Math.PI/2);let v=[];for(let e of[-1,1]){let t=e*52.5,n=e*54.6;v.push([[t,0,-3.66],[t,2.44,-3.66],.12],[[t,0,3.66],[t,2.44,3.66],.12],[[t,2.44,-3.7],[t,2.44,3.7],.12]);for(let r=0;r<=24;r++){let i=-3.66+r*.305;v.push([[t,2.44,i],[n,1.9,i],.012],[[n,1.9,i],[n+e*.2,0,i],.012])}for(let e=0;e<=8;e++)v.push([[n,e*.235,-3.66],[n,e*.235,3.66],.012])}a.add(ab(v,[.8,.8,.8],.9)),a.add(d8(a,{R:o,intro:n,leger:r,u:f,uE:s}));let y={value:i};return n?m8(a,{u:f}):h8(a,{R:o,u:f,uE:s,ecran:y,uV:u}),a.userData={uE:s,uV:u,uImage:l,uTeinte:c,ecran:y},a}function d8(e,{R:t,intro:n,leger:r,u:i}){let a=r?.95:.66,o=[];for(let e=0;e<19;e++)o.push([1.2+e*.92,1.4+(1.2+e*.92)/18*8.6]);for(let e=0;e<23;e++)o.push([21+e*.92,13.2+(1+e*.92)/22*16.8]);let s=[];for(let[e,r]of o){let{angles:i,long:o}=s8(1,e);s8(Math.floor(o/a),e).angles.forEach((i,o)=>{if(t()<.035)return;let[c,l]=o8(i,e);o*a%24<1.2||!n&&l>40&&Math.abs(c)<3&&r<4.2||s.push([c+(t()-.5)*.22,r,l+(t()-.5)*.22,t(),t(),t()])})}if(n)for(let[e,n,r,i]of[[7.5,20.75,13,.74],[9.6,20.6,17,.78],[12,20.5,21,.8],[15,20.4,26,.82],[19,20.2,34,.84]])for(let a=0;a<r;a++)s.push([(a-(r-1)/2)*i+(t()-.5)*.3,n+(t()-.5)*.2,73.5-e+(t()-.5)*.8,t(),t(),.55+t()*.45]);let c=s.map((e,t)=>t).filter(e=>s[e][0]>58&&Math.abs(s[e][2])<32);for(let e=c.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[c[e],c[n]]=[c[n],c[e]]}let l=new Float32Array(s.length).fill(1e6);c.forEach((e,t)=>l[e]=t);let u=new uf(1,1).translate(0,.5,0),d=new mh;d.index=u.index,d.setAttribute(`position`,u.attributes.position),d.setAttribute(`uv`,u.attributes.uv);let f=new Float32Array(s.length*3),p=new Float32Array(s.length*4);s.forEach((e,t)=>{f.set(e.slice(0,3),t*3),p.set([e[3],e[4],e[5],l[t]],t*4)}),d.setAttribute(`aP`,new ls(f,3)),d.setAttribute(`aG`,new ls(p,4)),d.instanceCount=s.length;let m=new J(d,Z({side:2,u:{...i,uTel:p6.uTel},v:`attribute vec3 aP;attribute vec4 aG;varying vec2 vU;varying vec4 vG;varying vec3 vM,vL;varying float vBras;uniform float uT,uCri,uTel;
    void main(){vU=uv*vec2(1.5,2.05)-vec2(.75,0.);vG=aG;vec3 w=(modelMatrix*vec4(aP,1.)).xyz;vL=aP;vec2 d=normalize(cameraPosition.xz-w.xz+1e-4);vec3 dr=vec3(d.y,0.,-d.x);
     float saut=abs(sin(uT*(6.+aG.x*2.)+aG.y*6.28+aP.x*.15));vBras=step(.55-uCri*.5,aG.z)*clamp(uCri*1.4-aG.x*.4,0.,1.);
     w+=dr*position.x*1.5+vec3(0.,position.y*2.05*(.93+.14*aG.x)+saut*.30*uCri-.12,0.);w+=dr*sin(uT*1.3+aG.y*20.)*.03;vM=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,f:`varying vec2 vU;varying vec4 vG;varying vec3 vM,vL;varying float vBras;uniform float uE,uCri,uTel,uV;uniform vec3 uTeinte,uImage;
    float seg(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}
    void main(){vec2 p=vU;float dist=length(vM-cameraPosition),aa=max(fwidth(p.x),.004);
     float tete=length((p-vec2(0.,1.32))*vec2(1.12,1.))-.125,cou=seg(p,vec2(0.,1.1),vec2(0.,1.25),.05),corps=seg(p,vec2(-.10,1.0),vec2(.10,1.0),.14);corps=min(corps,seg(p,vec2(-.08,.5),vec2(.08,.5),.155));corps=min(corps,seg(p,vec2(0.,1.),vec2(0.,.4),.19));corps=min(corps,seg(p,vec2(0.,.4),vec2(0.,.0),.17));
     float t=uT*(5.+vG.y*2.)+vG.x*9.;vec2 m1=mix(vec2(-.28,.72),vec2(-.33+.08*sin(t),1.72),vBras),m2=mix(vec2(.28,.72),vec2(.33+.08*sin(t+1.),1.72),vBras),c1=mix(vec2(-.27,.85),vec2(-.33,1.32),vBras),c2=mix(vec2(.27,.85),vec2(.33,1.32),vBras);
     float bras=min(min(seg(p,vec2(-.20,1.03),c1,.052),seg(p,c1,m1,.045)),min(seg(p,vec2(.20,1.03),c2,.052),seg(p,c2,m2,.045)));
     float d=min(min(tete,cou),min(corps,bras));if(d>aa*.5)discard;
     float k=vG.x;vec3 h=${n?`k<.34?vec3(.075,.030,.16):k<.67?vec3(.115,.050,.21):k<.93?vec3(.060,.022,.115):vec3(.30,.10,.10)`:`k<.36?vec3(.62,.60,.60):k<.66?vec3(.50,.035,.045):k<.86?vec3(.05,.055,.09):vec3(.12,.16,.30)`};
     vec3 peau=mix(vec3(.10,.050,.030),vec3(.42,.25,.17),vG.y);vec3 c=h;if(min(tete,bras)<min(corps,cou)-.0)c=peau;if(tete<.0&&p.y>1.345+.03*sin(vG.y*40.))c=mix(vec3(.015,.010,.008),vec3(.12,.07,.03),step(.8,vG.z));
     float ombre=mix(1.,.45,smoothstep(-.0,-.15,-(p.x*sign(vG.z-.5))*.7-.05))*(.55+.45*smoothstep(.1,1.2,p.y));float lis=smoothstep(-.05,.0,d);
     vec3 lm=ciel(vec3(0.,.7,-.7))*1.5+uTeinte*uE*ombre*.95+uImage*uV*.55*exp(-length(vL.xz-vec2(0.,-50.))*.02);
     float dos=smoothstep(40.,50.,vL.z);${n?`if(dos>.0&&tete<.02)c=mix(vec3(.020,.012,.012),vec3(.06,.035,.02),step(.8,vG.z));lm*=mix(1.,.20,dos);`:``}
     vec3 cc=c*lm+ciel(vec3(0.,.12,-1.))*(lis*.10*(1.-dos)+smoothstep(-.020,-.002,d)*smoothstep(.7,1.6,p.y)*.30*dos*uE);
     // Flashs d'appareils photo quand ça crie
     float fl=step(.9975-.0035*uCri,h11(floor(uT*9.+vG.x*50.)+vG.y*771.))*uE*(.25+uCri);cc+=fl*vec3(5.,5.,6.)*smoothstep(.30,.0,length(p-vec2(.1,1.2)))*step(vL.z,45.);
     // Les vrais comptes : un téléphone allumé par joueur
     float tel=step(vG.w,uTel-.5);cc=mix(cc,vec3(9.,9.6,11.),tel*smoothstep(.16,.05,length(p-vec2(.0,1.18))));cc+=tel*vec3(.55,.62,.8)*exp(-length(p-vec2(0.,1.18))*3.);
     gl_FragColor=vec4(brumer(cc,vM),1.);}`}));m.frustumCulled=!1;let h=Math.min(800,c.length),g=new Float32Array(h*3),_=new Float32Array(h);for(let e=0;e<h;e++){let t=s[c[e]];g.set([t[0],t[1]+1.1,t[2]],e*3),_[e]=e}let v=new fa;if(v.setAttribute(`position`,new pi(g,3)),v.setAttribute(`aR`,new pi(_,1)),!n){let t=new dc(v,Z({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,u:{uTel:p6.uTel,uH:ib.uH},v:`attribute float aR;varying float vA;uniform float uTel,uH,uT;void main(){vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;vA=smoothstep(aR,aR+1.,uTel)*(.85+.15*sin(uT*3.+aR*7.));gl_PointSize=vA>.0?max(3.,1.5*uH/-e.z):0.;}`,f:`varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||vA<=0.)discard;gl_FragColor=vec4(vec3(.75,.86,1.1)*(exp(-d*d*40.)*3.+pow(1.-d,3.)*.35)*vA,1.);}`}));t.frustumCulled=!1,e.add(t)}return m}function f8(e,t){let n=new rl(1,1,1,24,1,!0).translate(0,.5,0),r=new mh;r.index=n.index,r.setAttribute(`position`,n.attributes.position);let i=e.length,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*4);e.forEach((e,t)=>{a.set(e.a,t*3),o.set(e.b,t*3),s.set([e.r0,e.r1,e.f,e.k??-1],t*4)}),r.setAttribute(`aA`,new ls(a,3)),r.setAttribute(`aB`,new ls(o,3)),r.setAttribute(`aC`,new ls(s,4)),r.instanceCount=i;let c=new J(r,Z({transparent:!0,depthWrite:!1,side:2,blending:2,u:{...t,uLampes:p6.uLampes},v:`attribute vec3 aA,aB;attribute vec4 aC;varying vec3 vN,vM;varying float vY,vF;uniform float uE;uniform vec3 uLampes;
    void main(){vec3 ax=normalize(aB-aA),x=normalize(cross(ax,vec3(.3,.1,1.))),y=cross(ax,x);float r=mix(aC.x,aC.y,position.y);vec3 n=x*position.x+y*position.z;vec4 w=modelMatrix*vec4(mix(aA,aB,position.y)+n*r,1.);vN=n;vM=w.xyz;vY=position.y;vF=aC.z*(aC.w<-.5?uE:aC.w<.5?uLampes.x:aC.w<1.5?uLampes.y:uLampes.z);gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vN,vM;varying float vY,vF;uniform vec3 uTeinte;void main(){float k=abs(dot(normalize(vN),normalize(vM-cameraPosition)));float a=pow(max(k,1e-3),2.6)*pow(max(1.-vY,0.),1.5)*(.8+.4*bruit(vM.xy*.05+uT*.12));gl_FragColor=vec4(uTeinte*a*vF*(1.-uAube)*smoothstep(6.,75.,length(vM-cameraPosition)),1.);}`}));return c.frustumCulled=!1,c}var p8=[[`1`,`1`,`1`,`1`,`1`,`1`,`1`],[`1.....1`,`1.....1`,`1.....1`,`1..1..1`,`1..1..1`,`1.1.1.1`,`.1...1.`],[`.111.`,`1...1`,`1...1`,`11111`,`1...1`,`1...1`,`1...1`]];function m8(e,{u:t}){let n=[],r=[],i=[],a=[],o=-25.2;p8.forEach((t,s)=>{let c=t[0].length,l=(c+2)*2.4,u=o+l/2,d=new J(new tl(l-.5,21.599999999999998,1.6),Z({v:`varying vec3 vM,vN,vL;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM,vN,vL;void main(){vec3 c=vec3(.028,.022,.055)*(.8+.5*fbm(vL.xy));vec2 f=fract(vL.xy/2.4+vec2(.5));c*=.75+.35*step(.03,f.x)*step(.03,f.y);c*=ciel(normalize(vN+vec3(0.,.4,0.)))*3.+.35;gl_FragColor=vec4(brumer(c,vM),1.);}`}));d.position.set(u,49.599999999999994,-95),e.add(d);for(let e of l>10?[-.3,.3]:[0]){let t=u+e*l;for(let e of[-.9,.9])for(let r of[-.9,.9])n.push([[t+e*1.7,0,-97+r*1.7],[t+e,60.39999999999999,-97+r],.24]);for(let e=0;e<14;e++){let r=e*4,i=r+4,a=1.7-.7*e/14;for(let e of[-.9,.9])n.push([[t-.9*a,r,-97+e*a],[t+.9*a,i,-97+e*a],.12],[[t+.9*a,r,-97+e*a],[t-.9*a,r,-97+e*a],.12])}}for(let e=0;e<7;e++)for(let n=0;n<c;n++){let a=t[e][n]===`1`,c=o+(n+1.5)*2.4,l=60.39999999999999-(e+1.5)*2.4;r.push([c,l,-94.05,a?s:-1]),a&&i.push([c,l,-93.8,s])}a.push({a:[u,49.599999999999994,-94],b:[u*.35,-8,62],r0:l*.34,r1:34,f:.2,k:s}),o+=l+2.4}),n.push([[-30,38.3,-96],[30,38.3,-96],.5],[[-30,36.8,-96],[30,36.8,-96],.3]);for(let e=-30;e<30;e+=2)n.push([[e,38.3,-96],[e+1,36.8,-96],.14],[[e+1,36.8,-96],[e+2,38.3,-96],.14]);e.add(ab(n,[.05,.04,.08],.1));let s=new uf(2.2,2.2),c=new mh;c.index=s.index,c.setAttribute(`position`,s.attributes.position),c.setAttribute(`uv`,s.attributes.uv),c.setAttribute(`aP`,new ls(new Float32Array(r.flat()),4)),c.instanceCount=r.length;let l=new J(c,Z({u:{uLampes:p6.uLampes},v:`attribute vec4 aP;varying vec2 vU;varying float vO,vD;varying vec3 vM;uniform vec3 uLampes;void main(){vU=uv*2.-1.;vec4 w=modelMatrix*vec4(position+aP.xyz,1.);vM=w.xyz;vD=aP.w<0.?0.:1.;vO=aP.w<-.5?0.:aP.w<.5?uLampes.x:aP.w<1.5?uLampes.y:uLampes.z;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec2 vU;varying float vO,vD;varying vec3 vM;void main(){float r=length(vU);if(r>.93)discard;float a=atan(vU.y,vU.x);vec3 c=vec3(.10,.085,.15)*(.4+.6*smoothstep(.6,.9,r))*(ciel(vec3(vU.x*.5,.4+vU.y*.4,1.))*4.+.4);float fac=.75+.25*sin(a*18.)*smoothstep(.15,.5,r);c=mix(c,vec3(.05,.035,.09)*fac,step(r,.80));c+=vO*(vec3(1.,.80,.50)*3.4*fac*smoothstep(.86,.70,r)+vec3(1.,.90,.70)*11.*smoothstep(.62,.12,r));gl_FragColor=vec4(brumer(c,vM),1.);}`}));l.frustumCulled=!1,e.add(l);let u=new fa;u.setAttribute(`position`,new gi(i.flatMap(e=>e.slice(0,3)),3)),u.setAttribute(`aK`,new gi(i.map(e=>e[3]),1));let d=new dc(u,Z({transparent:!0,depthWrite:!1,blending:2,u:{uH:ib.uH,uLampes:p6.uLampes,uCri:p6.uCri},v:`attribute float aK;varying float vA;uniform float uH,uCri;uniform vec3 uLampes;void main(){vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;vA=aK<.5?uLampes.x:aK<1.5?uLampes.y:uLampes.z;gl_PointSize=vA>.01?clamp(uH*(8.+uCri*5.)/-e.z,2.,uH*.7):0.;}`,f:`varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(vec3(1.,.72,.40)*pow(1.-d,2.6)*.38*vA,1.);}`}));d.frustumCulled=!1,e.add(d),e.add(f8(a,t));let f={G:[`1111`,`1...`,`1.11`,`1..1`,`1111`],A:[`1111`,`1..1`,`1111`,`1..1`,`1..1`],M:[`1...1`,`11.11`,`1.1.1`,`1...1`,`1...1`],E:[`1111`,`1...`,`111.`,`1...`,`1111`],S:[`1111`,`1...`,`1111`,`...1`,`1111`]},p=ob(50.4,6.3,48,7,e=>{let t=11;for(let n of`GAMES`)e.fillStyle=`#ffab45`,f[n].forEach((n,r)=>[...n].forEach((n,i)=>{n===`1`&&e.fillRect(t+i,r+1,1,1)})),t+=f[n][0].length+1},{force:4.2,u:{uE:t.uE},allume:`uE`});p.position.set(0,34.9,-87.5),e.add(p)}function h8(e,{R:t,u:n,uE:r,ecran:i,uV:a}){e.add(c8([[10,36.5],[10,38],[46,43],[46,41],[10,36.5]],Z({side:2,u:n,v:`varying vec3 vM,vN;varying vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM,vN;varying vec2 vU;uniform float uE;uniform vec3 uTeinte;void main(){vec3 N=normalize(vN);if(dot(N,vM-cameraPosition)>0.)N=-N;float n=step(.06,fract(vU.x/6.))*step(.1,fract(vU.y/4.));vec3 c=vec3(.13,.13,.17)*(.6+.4*n)*(ciel(normalize(N+vec3(0.,.3,0.)))*3.2+uTeinte*uE*max(-N.y,0.)*.35+.04);c+=vec3(.35,.30,.95)*step(.955,fract(vU.x/18.))*step(0.,N.y)*(.2+.8*uE)*(1.-uAube)*.8;gl_FragColor=vec4(brumer(c,vM),1.);}`})));let o=[],s=[],c=[],{angles:l}=s8(84,10);l.forEach((e,t)=>{let[n,r]=o8(e,9.6);for(let e of[0,.9])s.push([[n-.4,36.3-e,r],[n+.4,36.3-e,r],.75,.3]);if(o.push([n,36,r]),t%4==0){let t=o8(e,-22);c.push({a:[n,36,r],b:[t[0],0,t[1]],r0:.8,r1:13,f:.055})}});let u=l.flatMap((e,t)=>t%2?[]:[[[...o8(e,10)].toSpliced(1,0,37),[...o8(e,46)].toSpliced(1,0,42),.3]]);e.add(ab(u,[.1,.1,.13],.2),ab(s,[.05,.05,.06],.2));let d=new fa;d.setAttribute(`position`,new gi(o.flat(),3));let f=new dc(d,Z({transparent:!0,depthWrite:!1,blending:2,u:{uH:ib.uH,uE:r},v:`uniform float uH,uE;varying float vA;void main(){vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;vA=uE;gl_PointSize=uE>.01?clamp(uH*7./-e.z,3.,uH*.5):0.;}`,f:`varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(vec3(.85,.94,1.1)*(pow(1.-d,3.)*.5+exp(-d*d*70.)*9.)*vA,1.);}`}));f.frustumCulled=!1,e.add(f,f8(c,n));let p=21.5,m=new J(new uf(20,35.6),Z({u:{t:i,uV:a},v:`varying vec2 vU;varying vec3 vM;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec2 vU;varying vec3 vM;uniform sampler2D t;uniform float uV;void main(){vec2 g=vU*vec2(540.,960.),f=fract(g)-.5;float px=fwidth(g.x);vec3 c=pow(texture2D(t,vU).rgb,vec3(2.2));c*=mix(smoothstep(.5,.2,max(abs(f.x),abs(f.y)))*1.6,1.,smoothstep(.3,.8,px));gl_FragColor=vec4(brumer(c*2.6*uV+.004,vM),1.);}`}));m.position.set(0,p,-50),e.add(m);let h=[];for(let e of[-1,1]){h.push([[e*10.5,3.1999999999999993,-50.4],[e*10.5,39.8,-50.4],1,1.4],[[-10.5,p+e*18.3,-50.4],[10.5,p+e*18.3,-50.4],1,1.4]);for(let t of[0,3])h.push([[e*(11.1+t),0,-52],[e*(11.1+t),39.8,-52],.4]);for(let t=0;t<13;t++)h.push([[e*11.1,t*3,-52],[e*14.1,t*3+3,-52],.16])}e.add(ab(h,[.05,.05,.07],.25)),new J(new uf(20,35.6).rotateY(Math.PI),ab([],[.02,.02,.03]).material).position.set(0,p,-50.3);let g=ob(46,6.4,230,32,(e,t,n)=>{e.fillStyle=`#c9ff5a`,e.font=`900 30px "Archivo","Arial Black",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`PROJECT XI`,t/2,n/2+1)},{force:4,u:{uE:r},allume:`.05+uE`});g.position.set(0,44,-49),e.add(g)}var g8=new I;function _8(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;g8.copy(t),g8[r]=0,g8.normalize();let l=.5*o/(o+s),u=1-g8.angleTo(e)/c;return Math.sign(g8[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ex=class e extends tl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=_8(m,c,`z`,`y`,i,n),f[a+1]=1-_8(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-_8(m,c,`z`,`y`,i,n),f[a+1]=1-_8(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-_8(m,c,`x`,`z`,i,e),f[a+1]=_8(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-_8(m,c,`x`,`z`,i,e),f[a+1]=1-_8(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-_8(m,c,`x`,`y`,i,e),f[a+1]=1-_8(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=_8(m,c,`x`,`y`,i,e),f[a+1]=1-_8(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},tx=`varying vec3 vM,vN,vL;varying vec2 vU;void main(){vU=uv;vL=position;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,nx=`varying vec3 vM,vN,vL;varying vec2 vU;`,rx=`vec3 brique(vec2 p,out float rel){vec2 b=vec2(p.x/.225,p.y/.075);b.x+=.5*mod(floor(b.y),2.);vec2 i=floor(b),f=fract(b);float a=max(fwidth(p.x)/.225,fwidth(p.y)/.075),fl=smoothstep(.3,1.,a);
 float j=smoothstep(.02,.02+.05,f.x)*smoothstep(.98,.93,f.x)*smoothstep(.05,.16,f.y)*smoothstep(.95,.84,f.y);rel=mix(j,.85,fl);float h=h21(i);vec3 c=mix(vec3(.21,.075,.050),vec3(.33,.15,.10),h);c=mix(c,vec3(.10,.050,.045),step(.86,h));c=mix(vec3(.20,.18,.17),c,j);
 c=mix(c,vec3(.245,.105,.075),fl);return c*(.72+.5*fbm(p*.55))*(1.-.20*smoothstep(.5,.75,bruit(vec2(p.x*.9,p.y*.12))));}`;function ix({x:e,z:t,video:n}){let r=new on;r.position.set(e,0,t);let i={value:new I(0,.12,0)},a={value:1},o={uB:i,uP:a,t:{value:n}},s=rb(1024,2048,(e,t,n)=>{let r=m6(3),i=t/18,a=e=>t/2+e*i,o=e=>n/2+e*i;e.fillStyle=`#23242b`,e.fillRect(0,0,t,n),e.fillStyle=`#26348f`,e.fillRect(a(-7.5),o(-14),15*i,28*i);for(let t of[-1,1])e.fillStyle=`#c4513a`,e.fillRect(a(-2.45),o(t<0?-14:8.2),4.9*i,5.8*i),e.beginPath(),e.arc(a(0),o(t*8.2),1.8*i,0,7),e.fill();e.fillStyle=`#e9a02a`,e.beginPath(),e.arc(a(0),o(0),1.8*i,0,7),e.fill(),e.strokeStyle=`#f2efe6`,e.lineWidth=.06*i,e.strokeRect(a(-7.5),o(-14),15*i,28*i),e.beginPath(),e.moveTo(a(-7.5),o(0)),e.lineTo(a(7.5),o(0)),e.stroke(),e.beginPath(),e.arc(a(0),o(0),1.8*i,0,7),e.stroke();for(let t of[-1,1]){let n=t*14;e.strokeRect(a(-2.45),o(t<0?-14:8.2),4.9*i,5.8*i),e.beginPath(),e.arc(a(0),o(t*8.2),1.8*i,0,7),e.stroke();let r=n-t*1.575;e.beginPath(),e.moveTo(a(-6.6),o(n)),e.lineTo(a(-6.6),o(n-t*2.99));let s=Math.atan2(1.415,6.6);t<0?e.arc(a(0),o(r),6.75*i,Math.PI-s,s,!0):e.arc(a(0),o(r),6.75*i,Math.PI+s,-s,!1),e.lineTo(a(6.6),o(n)),e.stroke()}for(let i=0;i<5200;i++){e.fillStyle=`rgba(35,36,43,${r()*.5})`;let i=r()*r()*26;e.fillRect(r()*t,r()*n,i,i*r())}e.strokeStyle=`rgba(10,10,14,.75)`;for(let i=0;i<26;i++){let i=r()*t,a=r()*n;e.lineWidth=.6+r()*1.6,e.beginPath(),e.moveTo(i,a);for(let t=0;t<14;t++)e.lineTo(i+=(r()-.5)*70,a+=(r()-.5)*70);e.stroke()}}),c=new J(new uf(52,62).rotateX(-Math.PI/2),Z({u:{...o,pe:{value:s}},v:tx,f:nx+`uniform vec3 uB;uniform float uP;uniform sampler2D t;const vec3 A=vec3(-9.6,7.6,-2.),B=vec3(9.6,7.6,9.);const float MZ=-22.;
   vec3 film(vec2 p){vec2 q=vec2((p.x-3.)/8.2+.5,(p.y-1.2)/14.6);vec2 d=min(q,1.-q);float m=smoothstep(-.004,.012,min(d.x,d.y));if(m<=0.)return vec3(0.);vec3 c=pow(texture2D(t,clamp(q,0.,1.)).rgb,vec3(2.2));return (c*1.05+.012)*m*uP;}
   vec3 eclaire(vec3 p,vec3 N){vec3 s=vec3(0.);vec3 L=A-p;float d=dot(L,L);s+=vec3(1.,.78,.52)*max(dot(N,L)/sqrt(d),0.)*150./(d+7.);L=B-p;d=dot(L,L);s+=vec3(1.,.70,.42)*max(dot(N,L)/sqrt(d),0.)*120./(d+7.);
    L=vec3(0.,6.5,MZ+.5)-p;d=dot(L,L);s+=vec3(.95,.35,.50)*max(dot(N,L)/sqrt(d)*.7+.3,0.)*46./(d+34.)*uP;return s+ciel(vec3(0.,.8,-.6))*1.3;}uniform sampler2D pe;
    void main(){vec2 p=vL.xz;vec3 V=normalize(vM-cameraPosition);float g=bruit(p*46.)*.5+bruit(p*110.)*.5;vec2 q=vec2(p.x/18.+.5,.5-p.y/36.);vec3 c=pow(texture2D(pe,q).rgb,vec3(1.));if(abs(p.x)>9.||abs(p.y)>18.)c=vec3(.028,.029,.035);c*=.55+.75*g;
     float fl=smoothstep(.50,.62,fbm(p*.30+7.));vec3 N=normalize(vec3((g-.5)*.10*(1.-fl)+(bruit(p*2.+uT*.4)-.5)*.006,1.,(bruit(p*46.+9.)-.5)*.10*(1.-fl)));
     vec3 e=eclaire(vL,vec3(0.,1.,0.));float o=length(p-uB.xz);e*=1.-.78*exp(-o*o/(.012+uB.y*uB.y*.06))*exp(-uB.y*.7);
     // ombre des panneaux
     c*=e*(1.-.45*fl);vec3 R=reflect(V,N);R.y=abs(R.y)+.002;float fr=.03+.85*pow(1.-max(-V.y,0.),4.);vec3 r=ciel(R)*.7;
     float tm=(MZ-vL.z)/R.z;if(tm>0.){vec3 h=vL+R*tm;if(h.y<19.&&abs(h.x)<14.){vec3 f=vec3(0.);float s=.03+tm*.012*(1.25-fl);for(int i=0;i<8;i++){float k=float(i)/7.-.5;f+=film(h.xy+vec2((bruit(p*7.+k*30.)-.5)*s*1.8,(k+(bruit(p*21.+k*9.)-.5)*.22)*s*7.));}r=f*.95+vec3(.016,.010,.010);}}
     for(int i=0;i<2;i++){vec3 L=normalize((i==0?A:B)-vL);float s=max(dot(R,L),0.);r+=vec3(1.,.75,.45)*pow(s,mix(60.,900.,fl))*mix(1.2,11.,fl);}
     c=mix(c,r,clamp(fr*(.25+1.1*fl),0.,1.));gl_FragColor=vec4(brumer(c,vM),1.);}`}));c.position.y=.03,r.add(c);let l=new J(new uf(27,21).translate(0,10.5,0),Z({u:o,v:tx,f:nx+rx+`uniform vec3 uB;uniform float uP;uniform sampler2D t;const vec3 A=vec3(-9.6,7.6,-2.),B=vec3(9.6,7.6,9.);const float MZ=-22.;
   vec3 film(vec2 p){vec2 q=vec2((p.x-3.)/8.2+.5,(p.y-1.2)/14.6);vec2 d=min(q,1.-q);float m=smoothstep(-.004,.012,min(d.x,d.y));if(m<=0.)return vec3(0.);vec3 c=pow(texture2D(t,clamp(q,0.,1.)).rgb,vec3(2.2));return (c*1.05+.012)*m*uP;}
   vec3 eclaire(vec3 p,vec3 N){vec3 s=vec3(0.);vec3 L=A-p;float d=dot(L,L);s+=vec3(1.,.78,.52)*max(dot(N,L)/sqrt(d),0.)*150./(d+7.);L=B-p;d=dot(L,L);s+=vec3(1.,.70,.42)*max(dot(N,L)/sqrt(d),0.)*120./(d+7.);
    L=vec3(0.,6.5,MZ+.5)-p;d=dot(L,L);s+=vec3(.95,.35,.50)*max(dot(N,L)/sqrt(d)*.7+.3,0.)*46./(d+34.)*uP;return s+ciel(vec3(0.,.8,-.6))*1.3;}void main(){vec2 p=vL.xy;float r;vec3 b=brique(p,r);vec3 P=vec3(vL.x,vL.y,MZ+.05);vec3 c=b*(eclaire(P,vec3(0.,0.,1.))*1.5+.03);vec3 f=film(p+vec2((r-.8)*.012));vec2 fq=abs(p-vec2(3.,8.5))-vec2(4.5,7.7);float bl=smoothstep(.10,-.10,max(fq.x,fq.y)+(fbm(p*1.6)-.5)*.5)*smoothstep(.22,.40,fbm(p*2.3+5.)+.12);c=mix(c,vec3(.34,.33,.33)*(.55+.45*r)*(eclaire(P,vec3(0.,0.,1.))*.42+.02),bl);c+=f*mix(b*2.6,vec3(.80)*(.62+.38*r),bl)*1.75;c*=1.-.5*exp(-p.y*1.2);gl_FragColor=vec4(brumer(c,vM),1.);}`}));l.position.set(0,0,-22.02),r.add(l);let u=Z({u:o,side:2,v:tx,f:nx+`uniform vec3 uB;uniform float uP;uniform sampler2D t;const vec3 A=vec3(-9.6,7.6,-2.),B=vec3(9.6,7.6,9.);const float MZ=-22.;
   vec3 film(vec2 p){vec2 q=vec2((p.x-3.)/8.2+.5,(p.y-1.2)/14.6);vec2 d=min(q,1.-q);float m=smoothstep(-.004,.012,min(d.x,d.y));if(m<=0.)return vec3(0.);vec3 c=pow(texture2D(t,clamp(q,0.,1.)).rgb,vec3(2.2));return (c*1.05+.012)*m*uP;}
   vec3 eclaire(vec3 p,vec3 N){vec3 s=vec3(0.);vec3 L=A-p;float d=dot(L,L);s+=vec3(1.,.78,.52)*max(dot(N,L)/sqrt(d),0.)*150./(d+7.);L=B-p;d=dot(L,L);s+=vec3(1.,.70,.42)*max(dot(N,L)/sqrt(d),0.)*120./(d+7.);
    L=vec3(0.,6.5,MZ+.5)-p;d=dot(L,L);s+=vec3(.95,.35,.50)*max(dot(N,L)/sqrt(d)*.7+.3,0.)*46./(d+34.)*uP;return s+ciel(vec3(0.,.8,-.6))*1.3;}uniform vec3 uC;uniform float uK;void main(){vec3 N=normalize(vN),V=normalize(vM-cameraPosition);if(dot(N,V)>0.)N=-N;vec3 P=vM-vec3(${e.toFixed(1)},0.,${t.toFixed(1)});vec3 c=uC*(eclaire(P,N)*1.1+.03);vec3 R=reflect(V,N);for(int i=0;i<2;i++)c+=vec3(1.,.75,.45)*pow(max(dot(R,normalize((i==0?A:B)-P)),0.),50.)*uK;gl_FragColor=vec4(brumer(c,vM),1.);}`}),d=(e,t,n,r=.4)=>{let i=u.clone();return i.uniforms={...u.uniforms,uC:{value:new I(e,t,n)},uK:{value:r}},i},f=d(.05,.055,.07,.8),p=d(.85,.16,.03,.9),m=d(.75,.75,.74,.2),h=rb(360,210,(e,t,n)=>{e.fillStyle=`#f4f1ea`,e.fillRect(0,0,t,n),e.strokeStyle=`#d9341f`,e.lineWidth=12,e.strokeRect(8,8,t-16,n-16),e.strokeRect(t/2-59,n-22-90,118,90);let r=m6(8);for(let i=0;i<500;i++)e.fillStyle=`rgba(90,70,50,${r()*.16})`,e.fillRect(r()*t,r()*n,r()*20,r()*3)});for(let e of[-1,1]){let t=new on;t.position.set(0,0,e*14),t.rotation.y=e<0?0:Math.PI,r.add(t);let n=(e,n,r,i,a)=>{let o=new J(e,n);return o.position.set(r,i,a),t.add(o),o};n(new rl(.09,.11,3.6,18),f,0,1.8,-.6);let i=n(new rl(.06,.07,2,14),f,0,3.5,.2);i.rotation.x=Math.PI/2-.12;let a=m.clone();a.uniforms={...m.uniforms,pl:{value:h}},a.fragmentShader=a.fragmentShader.replace(`uniform vec3 uC;`,`uniform vec3 uC;uniform sampler2D pl;`).replace(`uC*(ecl`,`(abs(vL.z)<.0251&&abs(vL.x)<.9?texture2D(pl,vU).rgb*.8:uC*.4)*(ecl`),n(new tl(1.8,1.05,.05),a,0,3.425,1.17),n(new ff(.2295,.0105,12,48).rotateX(Math.PI/2),p,0,3.05,1.575),n(new tl(.16,.09,.16),p,0,3.02,1.27);let o=[];for(let e=0;e<5;e++)for(let t=0;t<12;t++)for(let n of[-1,1]){let r=(e,t)=>{let n=.228-.1*(e/5)**.7+(e===5?.012:0),r=(t+e*.5)/12*Math.PI*2;return[Math.cos(r)*n,3.045-e*.085,1.575+Math.sin(r)*n]},i=t,a=t+(n>0?0:-1);o.push([r(e,i),r(e+1,a),.0062])}let s=ab(o,[.8,.8,.78],.55);t.add(s)}let g=[],_=(n,i,a,s)=>{let c=Math.hypot(a-n,s-i),l=Math.round(c/3);for(let e=0;e<=l;e++){let t=n+(a-n)*e/l,r=i+(s-i)*e/l;g.push([[t,0,r],[t,4.2,r],.07])}g.push([[n,4.2,i],[a,4.2,s],.05],[[n,.08,i],[a,.08,s],.05]);let u=new J(new uf(c,4.2).translate(0,2.1,0),Z({u:o,side:2,transparent:!0,depthWrite:!1,v:tx,f:nx+`uniform vec3 uB;uniform float uP;uniform sampler2D t;const vec3 A=vec3(-9.6,7.6,-2.),B=vec3(9.6,7.6,9.);const float MZ=-22.;
   vec3 film(vec2 p){vec2 q=vec2((p.x-3.)/8.2+.5,(p.y-1.2)/14.6);vec2 d=min(q,1.-q);float m=smoothstep(-.004,.012,min(d.x,d.y));if(m<=0.)return vec3(0.);vec3 c=pow(texture2D(t,clamp(q,0.,1.)).rgb,vec3(2.2));return (c*1.05+.012)*m*uP;}
   vec3 eclaire(vec3 p,vec3 N){vec3 s=vec3(0.);vec3 L=A-p;float d=dot(L,L);s+=vec3(1.,.78,.52)*max(dot(N,L)/sqrt(d),0.)*150./(d+7.);L=B-p;d=dot(L,L);s+=vec3(1.,.70,.42)*max(dot(N,L)/sqrt(d),0.)*120./(d+7.);
    L=vec3(0.,6.5,MZ+.5)-p;d=dot(L,L);s+=vec3(.95,.35,.50)*max(dot(N,L)/sqrt(d)*.7+.3,0.)*46./(d+34.)*uP;return s+ciel(vec3(0.,.8,-.6))*1.3;}void main(){vec2 p=vU*vec2(${c.toFixed(1)},4.2)/.075;vec2 q=vec2(p.x+p.y,p.x-p.y)*.5;vec2 f=abs(fract(q)-.5);float a=max(fwidth(q.x),fwidth(q.y));float d=.5-max(f.x,f.y);float l=smoothstep(.035+a,.035,d);l=mix(l,.16,smoothstep(.35,.9,a));vec3 P=vM-vec3(${e.toFixed(1)},0.,${t.toFixed(1)});vec3 c=vec3(.26,.27,.30)*(eclaire(P,normalize(vec3(0.,.6,.8)))*.55+.05);gl_FragColor=vec4(brumer(c,vM),l*.95);}`}));u.position.set((n+a)/2,0,(i+s)/2),u.rotation.y=-Math.atan2(s-i,a-n),r.add(u)};_(-12,-21,-12,20),_(12,-21,12,20),_(-12,20,12,20),r.add(ab(g,[.14,.15,.18],.25)),r.add(ab([[[-9.9,0,-2],[-9.9,7.8,-2],.14],[[-9.9,7.8,-2],[-9.1,7.8,-2],.1],[[-9.5,7.72,-2],[-8.9,7.72,-2],.28,.1],[[9.9,0,9],[9.9,7.8,9],.14],[[9.9,7.8,9],[9.1,7.8,9],.1],[[9.5,7.72,9],[8.9,7.72,9],.28,.1],...[-.16,0,.16].map(e=>[[10.6+e,.46,-6],[10.6+e,.46,-3],.13,.04]),[[10.6,0,-5.6],[10.6,.44,-5.6],.3,.06],[[10.6,0,-3.4],[10.6,.44,-3.4],.3,.06]],[.1,.09,.09],.5)),r.add(ib([{p:[-9.2,7.55,-2],c:[2.6,1.8,1.05],r:3.6},{p:[9.2,7.55,9],c:[2.4,1.5,.8],r:3.4}])),r.add(f8([{a:[-9.2,7.5,-2],b:[-7.6,0,-2],r0:.15,r1:4.6,f:.1},{a:[9.2,7.5,9],b:[7.6,0,9],r0:.15,r1:4.4,f:.08}],{uE:{value:1},uTeinte:{value:new I(1,.74,.46)}}));let v=rb(1024,512,(e,t,n)=>{e.fillStyle=`#c9561c`,e.fillRect(0,0,t,n);let r=m6(5);for(let i=0;i<26e3;i++)e.fillStyle=`rgba(${r()<.5?`60,20,5`:`255,160,90`},.16)`,e.fillRect(r()*t,r()*n,3,3);e.strokeStyle=`#1b0f0b`,e.lineWidth=9,e.beginPath(),e.moveTo(0,n/2),e.lineTo(t,n/2);for(let r of[0,.25,.5,.75])e.moveTo(r*t+4,0),e.lineTo(r*t+4,n);e.stroke();for(let r of[.125,.625])e.beginPath(),e.ellipse(r*t+t/8,n/2,t*.085,n*.34,0,0,7),e.stroke()}),y=d(1,1,1,.22);y.uniforms.bt={value:v},y.fragmentShader=y.fragmentShader.replace(`uniform vec3 uC;`,`uniform vec3 uC;uniform sampler2D bt;`).replace(`uC*(ecl`,`texture2D(bt,vU).rgb*(ecl`);let b=new J(new df(.122,40,28),y);r.add(b);let x=[3.4,1.9,-4.6],S=[0,3.05,-12.425],C=1.18;return r.userData={uP:a,animer(e){let t=(e%6.4+6.4)%6.4,n,a=-e*7;if(t<C){let e=t/C,r=(S[1]-x[1]+4.9*C*C)/C;n=[x[0]+(S[0]-x[0])*e,x[1]+r*t-4.9*t*t,x[2]+(S[2]-x[2])*e]}else{let e=t-C,r=S[1],i=-2.2,a=e,o=(i+Math.sqrt(i*i+19.6*(r-.122)))/9.8,s=0,c=r,l=i;for(;a>o&&s<12;)if(a-=o,l=Math.abs(l-9.8*o)*.72,c=.122,o=2*l/9.8,s++,l<.35){o=99,l=0;break}let u=Math.max(.122,c+l*a-4.9*a*a),d=1-Math.exp(-Math.max(e-.3,0)*.55);n=[S[0]+(x[0]-S[0])*d*.9,u,S[2]+(x[2]-S[2])*d*.9]}b.position.set(...n),b.rotation.set(a,.4,.2),i.value.set(n[0],n[1],n[2]),b.visible=!0,t<C||Math.floor(t*100),r.userData.rebond=t>C&&n[1]<.16}},r}function ax({x:e,z:t,zones:n,titre:r}){let i=new on;i.position.set(e,0,t);let a={value:new I},o={uMn:a,zo:{value:n},ti:{value:r}},s=Z({u:o,v:tx,f:nx+rx+`uniform vec3 uMn;uniform sampler2D zo,ti;const float FL=6.2,FH=4.65,PX=7.4,PY=5.55,BAS=7.1;const vec2 HO=vec2(0.,35.4);
   vec3 image(float id,vec2 q,float l){vec2 c=vec2(mod(id,5.),floor(id/5.));q=clamp(q,vec2(.012),vec2(.988));return pow(textureLod(zo,(vec2(c.x,3.-c.y)+q)/vec2(5.,4.),l).rgb,vec3(2.2));}
   float zone(float i,float k){return floor(mod(i*7.+k*5.+.5,17.));}
   vec3 piece(float i,vec2 q,float l){float t=uMn.y-.07*mod(i*4.,9.),k=t<0.?uMn.x-1.:uMn.x;vec3 c=image(zone(i,k),q,l);float al=t<0.?1.:t<.16?0.:t<.26?1.:t<.34?.15:1.;return c*al+vec3(1.,.86,.55)*.9*exp(-max(t-.12,0.)*9.)*step(.12,t);}
   vec2 fen(vec2 p,out float i,out vec2 d){float cx=clamp(floor(p.x/PX+.5),-1.,1.),cy=clamp(floor((p.y-BAS)/PY),0.,2.);vec2 c=vec2(cx*PX,BAS+cy*PY+FH*.5);d=abs(p-c)-vec2(FL,FH)*.5;i=cx+1.+cy*3.;return (p-c)/vec2(FL,FH)+.5;}
   float ligne(vec2 p,vec2 d,float a,float b,float e){vec2 n=normalize(d);float y=dot(p,n),x=abs(dot(p,vec2(-n.y,n.x)));return smoothstep(e+.03,e-.03,x)*step(a,y)*step(y,b);}
   vec3 horloge(vec2 p,out float m){p-=HO;float r=length(p);m=smoothstep(5.06,5.,r);if(r>5.1)return vec3(0.);float coup=exp(-uMn.y*1.7);vec3 c=mix(vec3(1.,.86,.62),vec3(1.,.95,.82),coup)*(1.05+1.5*coup)*(1.-.18*smoothstep(1.,5.,r));
    float a=atan(p.x,p.y),h=floor(a/6.28318*12.+.5)/12.*6.28318;vec2 q=vec2(sin(h),cos(h));float gros=step(.99,abs(q.x)+abs(q.y))*step(max(abs(q.x),abs(q.y)),1.1)*step(.99,max(abs(q.x),abs(q.y)));c=mix(c,vec3(.02,.016,.018),ligne(p,q,mix(3.9,3.7,gros),4.4,mix(.13,.24,gros)));
    float mn=-.10*(1.-smoothstep(uMn.z-.5,uMn.z,uMn.y));mn*=step(.0,uMn.y);c=mix(c,vec3(.02,.016,.018),ligne(p,vec2(0.,1.),-.5,2.5,.24));c=mix(c,vec3(.75,.05,.03),ligne(p,vec2(sin(mn),cos(mn)),-.7,3.6,.20));
    float s=floor(uMn.y/uMn.z*60.),sa=(s+.0)/60.*6.28318;c=mix(c,vec3(.10,.07,.06),ligne(p,vec2(sin(sa),cos(sa)),-1.2,4.1,.055));c=mix(c,vec3(.02,.016,.018),smoothstep(.34,.30,r));return mix(vec3(1.25,.68,.16),c,smoothstep(4.62,4.56,r));}
   vec3 enseigne(vec2 p,out float m){vec2 q=(p-vec2(0.,26.45))/vec2(18.6,5.24)+.5;m=0.;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);vec4 t=texture2D(ti,q);m=t.a;return pow(t.rgb,vec3(2.2))*1.2;}
   vec3 lueurs(vec2 p,float l){if(abs(p.x)>12.||p.y>42.||p.y<0.)return vec3(0.);float i,m;vec2 d,q=fen(p,i,d);vec3 c=vec3(.012,.006,.006);if(max(d.x,d.y)<0.)c=piece(i,q,l)*1.5;vec3 e=enseigne(p,m);c=mix(c,e,m);e=horloge(p,m);c=mix(c,e,m);vec2 po=p-vec2(0.,2.4);if(abs(po.x)<2.2&&po.y<2.2)c=vec3(1.5,.75,.28);return c;}void main(){vec3 N=normalize(vN),V=normalize(vM-cameraPosition);vec2 p=vL.xy;vec3 lv=abs(N.x)>.5?vec3(V.z*-N.x,V.y,abs(V.x)):vec3(V.x*N.z,V.y,abs(V.z));
     float r,i,m;vec2 d;vec2 q=fen(p,i,d);vec3 b=brique(p,r)*1.25;float bord=max(d.x,d.y);
     float pierre=smoothstep(.36,.33,bord)*step(0.,bord);float cad=max(pierre,max(smoothstep(.5,.45,abs(p.y-6.2)),smoothstep(.40,.36,abs(p.y-23.7))));cad=max(cad,smoothstep(.45,.40,abs(p.y-29.4)));cad=max(cad,step(11.2,abs(p.x))*step(.5,abs(fract(p.y/2.4)-.5)+.22));b=mix(b,vec3(.42,.36,.29)*(.75+.35*fbm(p*1.7)),cad);
     vec3 k=ciel(normalize(N+vec3(0.,.35,0.)))*2.2+vec3(1.,.55,.26)*(.26*exp(-p.y*.16)+.03);
     // chaque fenêtre éclaire la brique autour d'elle avec les couleurs de sa zone
     k+=piece(i,vec2(.5),6.5)*2.3*exp(-max(bord,0.)*1.15);k+=vec3(1.,.72,.42)*.95*exp(-max(length(p-HO)-5.,0.)*.42)*(1.+1.6*exp(-uMn.y*1.7));k+=vec3(1.,.62,.40)*.35*exp(-abs(p.y-26.4)*.6);
     vec3 c=b*k*(.7+.4*r);
     if(bord<0.){ // l'intérieur : l'image est en retrait dans l'épaisseur du mur
      vec2 s=lv.xy/max(lv.z,.15)*.55/vec2(FL,FH);vec2 q2=q+s;if(q2.x<0.||q2.x>1.||q2.y<0.||q2.y>1.)c=vec3(.30,.25,.20)*(piece(i,clamp(q2,0.,1.),5.)*1.1+.02);else{c=piece(i,q2,0.)*1.62;vec2 o=min(q2,1.-q2)*vec2(FL,FH);c*=mix(.45,1.,smoothstep(0.,.5,min(o.x,o.y)));float f=pow(1.-max(-dot(N,V),0.),5.);c=mix(c,ciel(reflect(V,N)),.04+.5*f);}}
     vec2 po=p-vec2(0.,2.45);if(abs(po.x)<2.6&&po.y<2.75){float e=max(abs(po.x)-2.05,po.y-2.2);if(e<0.){vec2 g=fract(vec2(po.x/1.02,po.y/1.1));c=vec3(1.4,.66,.22)*(.55+.45*fbm(po*1.3))*step(.07,min(min(g.x,1.-g.x),min(g.y,1.-g.y))+.02);}else c=vec3(.42,.36,.29)*k*.9;}
     vec2 o=(p-vec2(.16,26.25)-vec2(0.,.0))/vec2(18.6,5.24)+.5;if(o.x>0.&&o.x<1.&&o.y>0.&&o.y<1.)c*=1.-.6*texture2D(ti,o).a;vec3 e=enseigne(p,m);c=mix(c,e,m);e=horloge(p,m);c=mix(c,e,m);float ho=length(p-HO);c=mix(c,vec3(.42,.36,.29)*k,smoothstep(5.45,5.4,ho)*step(5.05,ho));
     gl_FragColor=vec4(brumer(c,vM),1.);}`});for(let e=0;e<4;e++){let t=new J(new uf(24,42).translate(0,21,0),s),n=e*Math.PI/2;t.position.set(Math.sin(n)*12,0,Math.cos(n)*12),t.rotation.y=n,i.add(t)}let c=new J(new il(18.6,9.5,4,1).rotateY(Math.PI/4),Z({v:tx,f:nx+`void main(){vec3 N=normalize(vN);vec2 p=vec2(abs(N.x)>abs(N.z)?vL.z:vL.x,vL.y);vec2 t=vec2(p.x/.5+.5*mod(floor(p.y/.42),2.),p.y/.42);float a=smoothstep(.0,.2,fract(t.y))*smoothstep(.0,.08,fract(t.x));vec3 c=mix(vec3(.20,.075,.06),vec3(.30,.12,.09),h21(floor(t)))*(.55+.45*a);c*=ciel(normalize(N+vec3(0.,.5,0.)))*3.2+vec3(1.,.6,.35)*.10*smoothstep(1.,-4.,vL.y);gl_FragColor=vec4(brumer(c,vM),1.);}`}));c.position.y=46.75,i.add(c);let l=[];for(let[e,t,n]of[[6.2,.55,.35],[23.7,.5,.3],[29.4,.5,.35],[42,1,.9]]){let r=12+n/2;for(let i of[-1,1])l.push([[-r-n/2,e,i*r],[r+n/2,e,i*r],t,n],[[i*r,e,-r-n/2],[i*r,e,r+n/2],n,t])}i.add(ab(l,[.36,.3,.25],.1));let u=ab([[[0,51.2,0],[0,55,0],.12],[[-1.1,53.6,0],[1.3,53.6,0],.5,.06]],[.5,.33,.1],.1);i.add(u);let d=new J(new uf(66,66).rotateX(-Math.PI/2),Z({u:o,v:tx,f:nx+`uniform vec3 uMn;uniform sampler2D zo,ti;const float FL=6.2,FH=4.65,PX=7.4,PY=5.55,BAS=7.1;const vec2 HO=vec2(0.,35.4);
   vec3 image(float id,vec2 q,float l){vec2 c=vec2(mod(id,5.),floor(id/5.));q=clamp(q,vec2(.012),vec2(.988));return pow(textureLod(zo,(vec2(c.x,3.-c.y)+q)/vec2(5.,4.),l).rgb,vec3(2.2));}
   float zone(float i,float k){return floor(mod(i*7.+k*5.+.5,17.));}
   vec3 piece(float i,vec2 q,float l){float t=uMn.y-.07*mod(i*4.,9.),k=t<0.?uMn.x-1.:uMn.x;vec3 c=image(zone(i,k),q,l);float al=t<0.?1.:t<.16?0.:t<.26?1.:t<.34?.15:1.;return c*al+vec3(1.,.86,.55)*.9*exp(-max(t-.12,0.)*9.)*step(.12,t);}
   vec2 fen(vec2 p,out float i,out vec2 d){float cx=clamp(floor(p.x/PX+.5),-1.,1.),cy=clamp(floor((p.y-BAS)/PY),0.,2.);vec2 c=vec2(cx*PX,BAS+cy*PY+FH*.5);d=abs(p-c)-vec2(FL,FH)*.5;i=cx+1.+cy*3.;return (p-c)/vec2(FL,FH)+.5;}
   float ligne(vec2 p,vec2 d,float a,float b,float e){vec2 n=normalize(d);float y=dot(p,n),x=abs(dot(p,vec2(-n.y,n.x)));return smoothstep(e+.03,e-.03,x)*step(a,y)*step(y,b);}
   vec3 horloge(vec2 p,out float m){p-=HO;float r=length(p);m=smoothstep(5.06,5.,r);if(r>5.1)return vec3(0.);float coup=exp(-uMn.y*1.7);vec3 c=mix(vec3(1.,.86,.62),vec3(1.,.95,.82),coup)*(1.05+1.5*coup)*(1.-.18*smoothstep(1.,5.,r));
    float a=atan(p.x,p.y),h=floor(a/6.28318*12.+.5)/12.*6.28318;vec2 q=vec2(sin(h),cos(h));float gros=step(.99,abs(q.x)+abs(q.y))*step(max(abs(q.x),abs(q.y)),1.1)*step(.99,max(abs(q.x),abs(q.y)));c=mix(c,vec3(.02,.016,.018),ligne(p,q,mix(3.9,3.7,gros),4.4,mix(.13,.24,gros)));
    float mn=-.10*(1.-smoothstep(uMn.z-.5,uMn.z,uMn.y));mn*=step(.0,uMn.y);c=mix(c,vec3(.02,.016,.018),ligne(p,vec2(0.,1.),-.5,2.5,.24));c=mix(c,vec3(.75,.05,.03),ligne(p,vec2(sin(mn),cos(mn)),-.7,3.6,.20));
    float s=floor(uMn.y/uMn.z*60.),sa=(s+.0)/60.*6.28318;c=mix(c,vec3(.10,.07,.06),ligne(p,vec2(sin(sa),cos(sa)),-1.2,4.1,.055));c=mix(c,vec3(.02,.016,.018),smoothstep(.34,.30,r));return mix(vec3(1.25,.68,.16),c,smoothstep(4.62,4.56,r));}
   vec3 enseigne(vec2 p,out float m){vec2 q=(p-vec2(0.,26.45))/vec2(18.6,5.24)+.5;m=0.;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);vec4 t=texture2D(ti,q);m=t.a;return pow(t.rgb,vec3(2.2))*1.2;}
   vec3 lueurs(vec2 p,float l){if(abs(p.x)>12.||p.y>42.||p.y<0.)return vec3(0.);float i,m;vec2 d,q=fen(p,i,d);vec3 c=vec3(.012,.006,.006);if(max(d.x,d.y)<0.)c=piece(i,q,l)*1.5;vec3 e=enseigne(p,m);c=mix(c,e,m);e=horloge(p,m);c=mix(c,e,m);vec2 po=p-vec2(0.,2.4);if(abs(po.x)<2.2&&po.y<2.2)c=vec3(1.5,.75,.28);return c;}void main(){vec2 p=vL.xz;vec3 V=normalize(vM-cameraPosition);vec2 pv=vec2(p.x/.9+.5*mod(floor(p.y/.6),2.),p.y/.6),pf=fract(pv);float j=smoothstep(0.,.05,pf.x)*smoothstep(1.,.95,pf.x)*smoothstep(0.,.07,pf.y)*smoothstep(1.,.93,pf.y);float g=bruit(p*24.)*.6+bruit(p*70.)*.4,h=h21(floor(pv));
     vec3 c=vec3(.15,.135,.125)*(.7+.5*h)*(.55+.45*j)*(.8+.4*g);vec3 e=ciel(vec3(0.,.8,-.6))*2.6;
     vec2 a=abs(p)-12.;float dm=length(max(a,0.));bool gx=a.x>a.y;float u=gx?p.y*(p.x<0.?1.:-1.):p.x*(p.y>0.?1.:-1.);
     for(int i=0;i<3;i++){float f=float(i),dx=(u-(f-1.)*PX);e+=piece(f,vec2(.5),6.5)*9./(dx*dx*.6+dm*dm*.55+14.);}e+=vec3(1.,.6,.3)*10./(u*u+dm*dm+7.)+vec3(1.,.74,.44)*.12*exp(-dm*.05);c*=e;
     vec3 N=normalize(vec3((g-.5)*.05+(h-.5)*.02,1.,(bruit(p*24.+5.)-.5)*.05)),R=reflect(V,N);R.y=abs(R.y)+.002;float fl=smoothstep(.40,.60,fbm(p*.18+3.)),fr=.05+.9*pow(1.-max(-V.y,0.),4.);vec3 r=ciel(R)*.8;
     vec2 s=vec2(p.x<0.?-1.:1.,p.y<0.?-1.:1.);float tx=(s.x*12.-p.x)/R.x,tz=(s.y*12.-p.y)/R.z;
     for(int w=0;w<2;w++){float t=w==0?tx:tz;if(t<=0.)continue;vec3 k=vec3(p.x,0.,p.y)+R*t;float o=w==0?k.z:k.x;if(abs(o)>12.||k.y>42.)continue;if(w==0?R.x*s.x>0.:R.z*s.y>0.)continue;float U=w==0?o*(s.x<0.?1.:-1.):o*(s.y>0.?1.:-1.);r=vec3(0.);for(int i=0;i<6;i++){float f=float(i)/5.-.5;r+=lueurs(vec2(U+(bruit(p*9.+f*20.)-.5)*(.1+t*.03),k.y+(f+(bruit(p*17.+f*9.)-.5)*.3)*(.2+t*.12)),2.5)/6.;}break;}
     c=mix(c,r,clamp(fr*(.25+.9*fl)*mix(.5,1.,j),0.,.9));gl_FragColor=vec4(brumer(c,vM),1.);}`}));d.position.y=.05,i.add(d);let f=[];for(let[e,t]of[[-26,-10],[-26,12],[-12,26],[12,26]])f.push([[e,0,t],[e,5.2,t],.14],[[e,5.2,t],[e,5.75,t],.5]);i.add(ab(f,[.07,.06,.06],.1)),i.add(ib([[-26,-10],[-26,12],[-12,26],[12,26]].map(([e,t])=>({p:[e,5.5,t],c:[1.7,1.05,.52],r:3.4})))),i.add(ib([{p:[-12.8,35.4,0],c:[.34,.25,.15],r:26},{p:[0,35.4,12.8],c:[.34,.25,.15],r:26}]));let p=0;return i.userData={sonne:!1,regler(e){p=e},avancer(e){p+=e},animer(){let e=Math.floor(p/10),t=p-e*10;i.userData.sonne=e!==a.value.x,a.value.set((e%17+17)%17,t,10),i.userData.k=e}},i}function ox({x:e,z:t}){let n=new on,r=m6(77);n.position.set(e,0,t);let i={value:0},a={value:new de},o={uG:i,uN:a},s=rb(1536,384,(e,t,n)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,n),e.textBaseline=`middle`,e.lineJoin=e.lineCap=`round`,e.font=`800 250px "Archivo","Arial Black",Arial`;let r=`CHASE ME`,i=e.measureText(r).width,a=Math.min(1,(t-120)/i);e.setTransform(a,0,0,1,(t-i*a)/2,n/2);let o=0;[...r].forEach((t,n)=>{let r=Math.round((n+1)*25);for(let[n,i]of[[70,.1],[44,.16],[26,.3]])e.lineWidth=n,e.strokeStyle=`rgba(0,${r},255,${i*.6})`,e.globalCompositeOperation=`lighter`,e.strokeText(t,o,0);e.globalCompositeOperation=`source-over`,e.lineWidth=15,e.strokeStyle=`rgb(255,${r},255)`,e.strokeText(t,o,0),o+=e.measureText(t).width})},{data:!0}),c=rb(1024,160,(e,t,n)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,n),e.strokeStyle=e.fillStyle=`#fff`,e.lineCap=e.lineJoin=`round`;for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.save(),e.translate(t*128+60,78+Math.abs(Math.sin(n))*-5),e.beginPath(),e.arc(13,-52,11,0,7),e.fill(),e.lineWidth=22,e.beginPath(),e.moveTo(7,-30),e.lineTo(-3,6),e.stroke();for(let t of[0,Math.PI]){let r=n+t,i=Math.sin(r)*.95+.12,a=Math.max(0,Math.cos(r+.4))*1.55+.18,o=-3+Math.sin(i)*32,s=8+Math.cos(i)*32,c=o+Math.sin(i-a)*32,l=s+Math.cos(i-a)*32;e.lineWidth=13,e.beginPath(),e.moveTo(-3,6),e.lineTo(o,s),e.stroke(),e.lineWidth=9,e.beginPath(),e.moveTo(o,s),e.lineTo(c,l),e.lineTo(c+9,l+1),e.stroke();let u=-Math.sin(r)*.95,d=7+Math.sin(u)*22,f=-30+Math.cos(u)*22;e.lineWidth=9,e.beginPath(),e.moveTo(7,-31),e.lineTo(d,f),e.lineTo(d+Math.sin(u+1.5)*20,f+Math.cos(u+1.5)*20),e.stroke()}e.restore()}},{data:!0}),l=`vec3(-14.,1.75,-7.)`,u=new J(new uf(62,17).translate(0,8.5,0),Z({u:{...o,en:{value:s},co:{value:c}},v:tx,f:nx+`uniform vec4 uN;uniform float uG;`+rx+`uniform sampler2D en;float etat(float i){return i<1.5?0.:i<2.5?.85+.15*sin(uT*31.):i<3.5?uN.x:i<4.5?0.:i<5.5?uN.y:i<7.5?uN.z:uN.w;}
   vec3 neon(vec2 q){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);vec4 t=texture2D(en,q);float i=t.g*255./25./max(t.b,.02);i=floor(t.g*10.2+.5);float tu=t.r;vec3 c=vec3(1.,.10,.34);return c*etat(i)*tu*7.+vec3(1.,.8,.85)*etat(i)*smoothstep(.75,1.,tu)*5.;}vec3 gyro(vec3 p,vec3 N,vec3 o){vec3 L=o-p;float d=length(L);L/=d;float a=atan(-L.z,-L.x);float k=pow(max(cos(a-uG),0.),18.),k2=pow(max(cos(a-uG+3.14159),0.),18.);return (vec3(.10,.28,1.)*k+vec3(1.,.06,.08)*k2)*max(dot(N,L)*.7+.3,0.)*240./(d*d+26.);}uniform sampler2D co;
    float homme(vec2 p,float X,float T,float s){vec2 q=vec2((p.x-X)/(3.4*s)+.5,p.y/(4.25*s));if(q.x<.02||q.x>.98||q.y<0.||q.y>1.)return 0.;float f=mod(floor(T*11.),8.);return texture2D(co,vec2((q.x+f)/8.,q.y)).r;}
    void main(){vec2 p=vL.xy;float r;vec3 b=brique(p,r);float pla=smoothstep(.46,.52,fbm(p*.22+3.));b=mix(b,vec3(.19,.18,.20)*(.75+.5*fbm(p*1.2)),pla);b*=1.-.45*smoothstep(.45,.75,bruit(vec2(p.x*.8,p.y*.07)))*smoothstep(0.,10.,17.-p.y);
     vec3 P=vec3(8.9,vL.y,vL.x);vec3 c=b*(ciel(vec3(-.6,.5,-.6))*4.6+.05);
     // la lueur du néon sur le mur
     vec2 n=(p-vec2(1.,10.8));float lg=exp(-dot(n*vec2(.11,.30),n*vec2(.11,.30)));c+=b*vec3(1.,.14,.38)*lg*(uN.x*.5+uN.y*.4+uN.z*.5+.5)*1.7;
     vec3 gy=gyro(P,vec3(-1.,0.,0.),${l});float T=uT;float av=mod(T*5.2,86.)-43.;float o=homme(p,av,T,1.);o=max(o,homme(p,av-7.5,T+.31,1.12));float cl=smoothstep(-8.,6.,av);o=max(o,homme(p-vec2(0.,0.),av+cl*5.5,T+.0,1.)*step(.02,cl));
     gy*=1.-o*.93;c+=b*gy*7.5;c+=b*vec3(1.,.5,.2)*0.;gl_FragColor=vec4(brumer(c,vM),1.);}`}));u.position.set(8.9,0,0),u.rotation.y=-Math.PI/2,n.add(u);let d=new J(new uf(17,4.25),Z({transparent:!0,depthWrite:!1,blending:2,u:{...o,en:{value:s}},v:tx,f:nx+`uniform vec4 uN;uniform float uG;uniform sampler2D en;float etat(float i){return i<1.5?0.:i<2.5?.85+.15*sin(uT*31.):i<3.5?uN.x:i<4.5?0.:i<5.5?uN.y:i<7.5?uN.z:uN.w;}
   vec3 neon(vec2 q){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);vec4 t=texture2D(en,q);float i=t.g*255./25./max(t.b,.02);i=floor(t.g*10.2+.5);float tu=t.r;vec3 c=vec3(1.,.10,.34);return c*etat(i)*tu*7.+vec3(1.,.8,.85)*etat(i)*smoothstep(.75,1.,tu)*5.;}void main(){vec4 t=texture2D(en,vU);float i=floor(t.g*10.2+.5);vec3 c=neon(vU);c+=vec3(.05,.045,.06)*t.r*(1.-min(etat(i),1.));gl_FragColor=vec4(c,1.);}`}));d.position.set(8.2,10.8,1),d.rotation.y=-Math.PI/2,n.add(d);let f=[];for(let e of[8.9,12.7])f.push([[8.5,e,-7.6],[8.5,e,9.6],.09]);for(let e=0;e<=6;e++)f.push([[8.5,8.6,-7.4+e*2.8],[8.5,13,-7.4+e*2.8],.07]);let p=new J(new uf(70,70).rotateX(-Math.PI/2),Z({u:{...o,en:{value:s}},v:tx,f:nx+`uniform vec4 uN;uniform float uG;uniform sampler2D en;float etat(float i){return i<1.5?0.:i<2.5?.85+.15*sin(uT*31.):i<3.5?uN.x:i<4.5?0.:i<5.5?uN.y:i<7.5?uN.z:uN.w;}
   vec3 neon(vec2 q){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);vec4 t=texture2D(en,q);float i=t.g*255./25./max(t.b,.02);i=floor(t.g*10.2+.5);float tu=t.r;vec3 c=vec3(1.,.10,.34);return c*etat(i)*tu*7.+vec3(1.,.8,.85)*etat(i)*smoothstep(.75,1.,tu)*5.;}vec3 gyro(vec3 p,vec3 N,vec3 o){vec3 L=o-p;float d=length(L);L/=d;float a=atan(-L.z,-L.x);float k=pow(max(cos(a-uG),0.),18.),k2=pow(max(cos(a-uG+3.14159),0.),18.);return (vec3(.10,.28,1.)*k+vec3(1.,.06,.08)*k2)*max(dot(N,L)*.7+.3,0.)*240./(d*d+26.);}void main(){vec2 p=vL.xz;vec3 V=normalize(vM-cameraPosition);float g=bruit(p*30.)*.6+bruit(p*80.)*.4;float f=abs(fbm(p*.5)-.5);vec3 c=vec3(.085,.083,.090)*(.6+.7*g)*(.35+.65*smoothstep(.0,.012,f));c=mix(c,vec3(.03,.05,.02),smoothstep(.55,.7,fbm(p*.9+20.))*.6);
     float fl=smoothstep(.47,.58,fbm(p*.24+13.));vec3 e=ciel(vec3(0.,.8,-.6))*8.+.04+gyro(vL,vec3(0.,1.,0.),${l})*3.;vec2 n=p-vec2(4.,1.);e+=vec3(1.,.14,.38)*exp(-dot(n,n)*.012)*(uN.x+uN.y+uN.z+.6)*.55;c*=e*(1.-.4*fl);
     vec3 N=normalize(vec3((g-.5)*.12*(1.-fl),1.,(bruit(p*30.+5.)-.5)*.12*(1.-fl)));vec3 R=reflect(V,N);R.y=abs(R.y)+.002;float fr=.04+.85*pow(1.-max(-V.y,0.),4.);vec3 r=ciel(R)*.7;float tm=(8.4-vL.x)/R.x;if(tm>0.){vec3 h=vL+R*tm;if(h.y<17.){r=vec3(.006);for(int i=0;i<5;i++){vec2 j=vec2(h21(p*77.+float(i))-.5,h21(p*31.+float(i)*5.)-.5)*(.05+tm*.025);r+=neon(vec2((h.z-1.+j.x)/17.+.5,(h.y-10.8+j.y*3.)/4.25+.5))*.3;}}}
     c=mix(c,r,clamp(fr*(.2+1.2*fl),0.,1.));gl_FragColor=vec4(brumer(c,vM),1.);}`}));p.position.set(-4,.04,0),n.add(p);let m=Z({u:o,side:2,v:`attribute float aK;varying float vK;`+tx.replace(`void main(){`,`void main(){vK=aK;`),f:nx+`uniform vec4 uN;uniform float uG;vec3 gyro(vec3 p,vec3 N,vec3 o){vec3 L=o-p;float d=length(L);L/=d;float a=atan(-L.z,-L.x);float k=pow(max(cos(a-uG),0.),18.),k2=pow(max(cos(a-uG+3.14159),0.),18.);return (vec3(.10,.28,1.)*k+vec3(1.,.06,.08)*k2)*max(dot(N,L)*.7+.3,0.)*240./(d*d+26.);}varying float vK;void main(){vec3 N=normalize(vN),V=normalize(vM-cameraPosition),R=reflect(V,N);vec3 P=vM-vec3(${e.toFixed(1)},0.,${t.toFixed(1)});float sale=fbm(vL.xy*2.+vL.z)*.8+.25*fbm(vL.zx*9.);vec3 c=vK<.5?(vL.y>.42&&vL.y<.62&&abs(vL.z)>.8?vec3(.03,.06,.30):vec3(.46,.47,.50)):vK<1.5?vec3(.02,.022,.03):vK<2.5?vec3(.012):vec3(.12);if(vL.x>-.5&&vL.x<.6&&vK<.5&&abs(vL.z)>.8)c=vec3(.03,.035,.05);
     c=mix(c,vec3(.17,.14,.11),clamp(sale*(.5+.5*max(N.y,0.)),0.,.75));c*=ciel(normalize(N+vec3(0.,.4,0.)))*9.+.07+vec3(1.,.14,.38)*max(dot(N,normalize(vec3(9.,9.,2.)-P)),0.)*.55*(uN.x+uN.y+uN.z)*.6;c+=(ciel(vec3(R.x,abs(R.y),R.z))+gyro(P,N,vec3(P.x+3.,3.,P.z))*0.)*(.04+.5*pow(1.-max(-dot(V,N),0.),4.))*.8;c+=vec3(.12,.25,1.)*pow(max(cos(uG),0.),6.)*.05*max(N.y,0.);gl_FragColor=vec4(brumer(c,vM),1.);}`}),h=new on;h.position.set(-14,0,-7),h.rotation.set(.02,.55,-.03),h.add(new J(n8(),m)),n.add(h);let g=new J(new ex(.28,.16,1.2,3,.05),Z({u:o,v:tx,f:nx+`uniform float uG;void main(){float s=vL.z>.0?1.:0.;float k=pow(max(cos(uG+s*3.14159),0.),3.);vec3 c=mix(vec3(.10,.28,1.),vec3(1.,.06,.08),s)*(.05+k*13.);if(abs(vL.z)<.14)c=vec3(.03);gl_FragColor=vec4(brumer(c,vM),1.);}`}));g.position.set(-.35,1.56,0),h.add(g);let _=[...f];for(let[e,t,n]of[[-20,4,.3],[-17,9,-.5],[-6,-13,.1]]){let r=Math.cos(n)*1.1,i=Math.sin(n)*1.1;for(let n of[.55,.95])_.push([[e-r,n,t-i],[e+r,n,t+i],.05,.18]);for(let n of[-1,1])_.push([[e+r*n,0,t+i*n-.25],[e+r*n,1.05,t+i*n],.05],[[e+r*n,0,t+i*n+.25],[e+r*n,1.05,t+i*n],.05])}for(let e=0;e<90;e++){let e=-24+r()*31,t=-28+r()*56,n=.1+r()*.35;_.push([[e,0,t],[e+(r()-.5)*.3,n,t+(r()-.5)*.3],.012])}n.add(ab(_,[.16,.15,.15],.06));let v=new _s(new il(.17,.55,18),Z({v:`varying vec3 vM,vN;varying float vY;void main(){vY=position.y;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vM=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM,vN;varying float vY;void main(){vec3 c=step(.02,vY)*step(vY,.12)>.5?vec3(.5):vec3(.65,.13,.03);gl_FragColor=vec4(brumer(c*(ciel(vec3(0.,.6,-.6))*2.+.05),vM),1.);}`}),7),y=new ge;[[-19,-11],[-17.6,-12.4],[-10,-3],[-21,1],[-8,5],[-2,11],[-12.6,3.4]].forEach((e,t)=>{t===4||t===6?y.makeRotationZ(1.5).setPosition(e[0],.16,e[1]):y.makeTranslation(e[0],.28,e[1]),v.setMatrixAt(t,y)}),v.frustumCulled=!1,n.add(v);let b=new uf(1,1),x=new mh;x.index=b.index,x.setAttribute(`position`,b.attributes.position),x.setAttribute(`uv`,b.attributes.uv);let S=new Float32Array(216);for(let e=0;e<54;e++)S.set([e%3==0?-4:1.5,e%3==0?-12:11,r(),e%3==0?0:1],e*4);x.setAttribute(`aA`,new ls(S,4)),x.instanceCount=54;let C=new J(x,Z({transparent:!0,depthWrite:!1,u:o,v:`attribute vec4 aA;varying vec2 vU;varying vec3 vM;varying float vV,vK,vS;uniform float uT;void main(){vU=uv;float v=fract(aA.z+uT*.055);vV=v;vK=aA.w;vS=aA.z*100.;vec3 c=vec3(aA.x+sin(aA.z*40.)*v*3.5-v*3.,.4+pow(v,.8)*8.,aA.y+cos(aA.z*50.)*v*3.5+v*2.);vec4 e=viewMatrix*modelMatrix*vec4(c,1.);float s=1.+v*7.5;e.xy+=position.xy*s;vM=(modelMatrix*vec4(c,1.)).xyz;gl_Position=projectionMatrix*e;}`,f:`varying vec2 vU;varying vec3 vM;varying float vV,vK,vS;uniform float uG;uniform vec4 uN;void main(){vec2 p=vU-.5;float d=length(p)*2.;float n=fbm(p*3.4+vS+vec2(0.,-uT*.16));float a=smoothstep(1.,.15,d+(n-.5)*1.1)*smoothstep(0.,.08,vV)*pow(1.-vV,1.3)*.30;vec3 c=mix(vec3(.95,.34,.08),vec3(.80,.10,.42),vK)*(.10+.55*n)*(.8+uN.x*.4)+vec3(.05,.12,.5)*pow(max(cos(uG+vK*2.),0.),8.)*.35;gl_FragColor=vec4(brumer(c,vM),a);}`}));return C.frustumCulled=!1,C.renderOrder=5,n.add(C),n.userData={uG:i,animer(e){i.value=e*3.1;let t=(t,n)=>{let r=Math.sin(e*t+n)*Math.sin(e*t*2.7+n*3);return r>.1?1:r>-.12?.25+.5*Math.abs(Math.sin(e*47+n)):.06};a.value.set(1,t(.9,1),.92+.08*Math.sin(e*60),t(.55,4))}},n}function sx({x:e,z:t,avant:n,avant2:r,apres:i}){let a=new on;a.position.set(e,0,t);let o=2.65,s=[],c=(n,r,i,a,o,c,l=.37)=>s.push({x:e+n,y:r,z:t+i,w:a,h:o,d:c,st:1,g:l,mort:.72,boutique:!1});c(0,0,-13,28,44.300000000000004,26),c(0,47.5,-13,28,9.2,26),c(-8.4,44.300000000000004,-13,11.2,3.2,26,.71),c(8.4,44.300000000000004,-13,11.2,3.2,26,.53),c(0,44.300000000000004,-15.35,5.6,3.2,21.1),a.add(e8(s).translateX(-e).translateZ(-t));let l=new on;l.position.y=44.6,a.add(l);let u=(e,t,n,r,i,a=0)=>{let o=new J(e,t);return o.position.set(n,r,i),o.rotation.y=a,l.add(o),o},d=(e,t,n,r=.012)=>new ex(e,t,n,3,Math.min(r,e/2.1,t/2.1,n/2.1)),f=(e,t,n)=>rb(1024,512,(r,i,a)=>{let o=m6(n);r.fillStyle=e,r.fillRect(0,0,i,a);for(let e=0;e<900;e++){r.strokeStyle=o()<.5?t:`rgba(0,0,0,.18)`,r.globalAlpha=.05+o()*.16,r.lineWidth=.6+o()*2;let e=o()*a;r.beginPath(),r.moveTo(0,e),r.bezierCurveTo(i*.3,e+o()*14,i*.6,e-o()*14,i,e+o()*8),r.stroke()}r.globalAlpha=1},{repete:!0}),m=rb(1024,1024,(e,t,n)=>{let r=m6(9);for(let t=0;t<8;t++)for(let n=-1;n<4;n++){let i=n*341+t%2*170;e.fillStyle=`hsl(${24+r()*6},${30+r()*10}%,${26+r()*9}%)`,e.fillRect(t*128,i,126,339),e.globalAlpha=.13;for(let n=0;n<26;n++)e.fillStyle=r()<.5?`#000`:`#fff`,e.fillRect(t*128+r()*120,i,1+r()*2,339);e.globalAlpha=1}},{repete:!0});m.repeat.set(2,1.6);let h=nb({color:6053757,roughness:.95}),g=nb({color:0xb9b7b2,roughness:.9}),_=nb({color:723726,roughness:.42,metalness:.2}),v=nb({color:2303567,roughness:1}),y=nb({color:0xa9a6b4,roughness:1});u(new tl(5.6,.1,4.7),nb({map:m,roughness:.55}),0,-.05,-2.35),u(new tl(5.6,.1,4.7),g,0,2.6999999999999997,-2.35),u(new tl(5.6,o,.1),h,0,o/2,-4.75),u(new tl(.1,o,4.7),h,-2.8-.05,o/2,-2.35),u(new tl(.1,o,4.7),h,2.8499999999999996,o/2,-2.35),u(new tl(5.6,.72,.22),h,0,.36,-.11),u(new tl(5.6,.22999999999999998,.22),h,0,2.535,-.11),u(new tl(.44999999999999973,o,.22),h,-2.575,o/2,-.11),u(new tl(2.8-2.35,o,.22),h,2.575,o/2,-.11);for(let[e,t,n,r]of[[0,.72,4.8,.06],[0,2.42,4.8,.06],[-2.35,1.5699999999999998,.06,1.7],[2.35,1.5699999999999998,.06,1.7]])u(d(n,r,.3),g,e,t,-.1);u(d(5,.05,.42),g,0,.7,.02);for(let e of[-1,1]){let t=new on;t.position.set(e<0?-2.35:2.35,1.5699999999999998,.02),t.rotation.y=e*-1.95,l.add(t);let n=2.35;for(let[r,i,a,o]of[[n/2,.82,n,.06],[n/2,-.82,n,.06],[.03,0,.06,1.7],[2.3200000000000003,0,.06,1.7]]){let n=new J(d(a,o,.05),g);n.position.set(e<0?r:-r,i,0),t.add(n)}}let b=nb({map:f(`#7a5236`,`#d9a878`,12),roughness:.5});u(d(1.9,.04,.72),b,0,.74,-4.32);for(let e of[-.88,.88])for(let t of[-.3,.3])u(new rl(.018,.018,.72,12),_,e,.36,-4.32+t);u(d(.92,.55,.03),_,0,1.19,-4.48),u(d(.05,.22,.04),_,0,.87,-4.510000000000001),u(d(.26,.015,.18),_,0,.767,-4.48);let x=rb(1280,740,(e,t,i)=>{e.fillStyle=`#04110b`,e.fillRect(0,0,t,i);let a=i/n.height,o=n.width*a;e.drawImage(r,t/2-o-14,0,o,i),e.drawImage(n,t/2+14,0,o,i)});u(new uf(.89,.515),new oo({map:x,color:new pn(1.35,1.35,1.35)}),0,1.192,-4.463),u(d(.42,.02,.14),_,-.05,.772,-4.17);let S=new _s(d(.022,.012,.022,.003),nb({color:2829363,roughness:.7}),75),C=new ge;for(let e=0;e<75;e++)S.setMatrixAt(e,C.makeTranslation(-.24+e%15*.0272,.785,-4.222+Math.floor(e/15)*.0262));l.add(S),u(d(.06,.028,.1,.013),_,.3,.776,-4.17);let w=new on;w.position.set(.6,.85,-4.300000000000001),w.rotation.set(-.3,-.38,0),l.add(w),w.add(new J(d(.078,.162,.009,.008),_));let T=new hc(i);T.colorSpace=p;let E=new J(new uf(.07,.15),new oo({map:T,color:new pn(1.2,1.2,1.2)}));E.position.z=.0052,w.add(E),u(d(.09,.03,.05),_,.6,.775,-4.32),u(new rl(.075,.085,.02,24),_,-.74,.77,-4.42);let D=u(new rl(.009,.009,.38,10),_,-.79,.94,-4.42);D.rotation.z=.26;let O=u(new rl(.009,.009,.32,10),_,-.71,1.2,-4.390000000000001);O.rotation.z=-.95;let k=u(new il(.085,.13,28,1,!0),nb({color:0xd9481c,side:2,roughness:.4}),-.55,1.26,-4.37);k.rotation.z=.5,u(new df(.028,16,12),new oo({color:new pn(9,6,3)}),-.53,1.225,-4.37);let A=new on;A.position.set(.78,0,-3.37),A.rotation.y=-.75,l.add(A);let j=(e,t,n,r,i)=>{let a=new J(e,t);return a.position.set(n,r,i),A.add(a),a};j(d(.48,.09,.47,.04),v,0,.47,0);let M=j(d(.44,.56,.07,.035),v,0,.86,.24);M.rotation.x=-.12,j(new rl(.025,.025,.34,12),_,0,.27,0);for(let e=0;e<5;e++){let t=e*1.2566,n=j(d(.3,.03,.045),_,Math.cos(t)*.15,.08,-Math.sin(t)*.15);n.rotation.y=t,j(new df(.03,12,8),_,Math.cos(t)*.3,.03,-Math.sin(t)*.3)}u(d(1.05,.28,2.05,.03),nb({map:f(`#5b3d2a`,`#b98a60`,4),roughness:.6}),-2.8+.56,.16,-3.35),u(d(1,.2,1.98,.08),y,-2.8+.56,.38,-3.35);let N=new uf(1.12,1.35,40,40).rotateX(-Math.PI/2),P=N.attributes.position;for(let e=0;e<P.count;e++){let t=P.getX(e),n=P.getZ(e);P.setY(e,.04*Math.sin(t*9+n*5)*Math.sin(n*7)+.02*Math.sin(t*23-n*11)-Math.max(0,Math.abs(t)-.48)*2.2)}N.computeVertexNormals(),u(N,v,-2.8+.56,.52,-4.7+1.68),u(d(.62,.13,.36,.06),nb({color:0xd8d5df,roughness:1}),-2.8+.56,.54,-4.7+.56),u(d(1.3,.03,.24),b,1.75,1.72,-4.7+.14);let F=m6(21),L=1.2;for(;L<1.85;){let e=.02+F()*.028,t=.17+F()*.09;u(d(e,t,.16,.003),nb({color:new pn().setHSL(F(),.35,.3),roughness:.9}),L+e/2,1.735+t/2,-4.7+.14),L+=e+.003}let R=rb(512,256,(e,t,n)=>{e.fillStyle=`#eeeae2`,e.fillRect(0,0,t,n),e.fillStyle=`#15161c`;let r=(1+Math.sqrt(5))/2,i=[[0,1,r],[0,-1,r],[0,1,-r],[0,-1,-r],[1,r,0],[-1,r,0],[1,-r,0],[-1,-r,0],[r,0,1],[-r,0,1],[r,0,-1],[-r,0,-1]].map(e=>new I(...e).normalize()),a=e.getImageData(0,0,t,n),o=new I;for(let e=0;e<n;e++)for(let r=0;r<t;r++){let s=r/t*6.2832,c=e/n*Math.PI;o.set(-Math.cos(s)*Math.sin(c),Math.cos(c),Math.sin(s)*Math.sin(c));let l=i.map(e=>o.dot(e)).sort((e,t)=>t-e);if(l[0]>.925||l[0]-l[1]<.012){let n=(e*t+r)*4;a.data[n]=22,a.data[n+1]=23,a.data[n+2]=30}}e.putImageData(a,0,0)});u(new df(.11,32,24),nb({map:R,roughness:.5}),2.12,1.845,-4.54),u(new df(.122,32,24),nb({color:0xb84a16,roughness:.75}),1.35,.122,-4.4),u(new rl(1,1,.015,48),nb({color:3813219,roughness:1}),.55,.008,-2.4);let z=(e,t,n,r,i,a)=>{let o=new fh(e,t,n,2);return o.position.set(r,i,a),l.add(o),o};return z(8257456,1.7,6,0,1.2,-4.17),z(0xffa050,7.5,9,-.5,1.15,-4.260000000000001),z(0xff9a58,8.5,14,-1.6,2.1,-1.6),a.add(ib([{p:[0,46.2,-.4],c:[1.3,.72,.34],r:11}])),a}function cx(){let e=[],t=[],n=[],r=[],i=(n,i,a,o,s)=>(e.push(n,i,a),t.push(o),r.push(s),e.length/3-1),a=[[-.2,.004],[-.185,.016],[-.165,.03],[-.14,.036],[-.11,.034],[-.06,.043],[0,.044],[.06,.034],[.11,.018],[.15,.006]];a.forEach(([e,t],n)=>{for(let r=0;r<12;r++){let a=r/12*Math.PI*2;i(Math.cos(a)*t,Math.sin(a)*t*.88+(n>1&&n<5?.006:0),e,0,Math.sin(a)<-.1?1:n<3&&n>0&&Math.sin(a)<.5?2:0)}});for(let e=0;e<a.length-1;e++)for(let t=0;t<12;t++){let r=e*12+t,i=e*12+(t+1)%12;n.push(r,r+12,i,i,r+12,i+12)}for(let t of[-1,1]){let r=e.length/3;for(let e=0;e<=14;e++){let n=e/14,r=t*(.03+n*.4),a=-.055-.055*Math.sin(Math.min(n*2.2,1.57))+n**2*.2,o=.135*(1-n**1.9)+.012*(1-n);for(let e=0;e<4;e++)i(r,.012+.012*Math.sin(e/3*3.14)*(1-n),a+o*e/3,t*n,3)}for(let e=0;e<14;e++)for(let t=0;t<3;t++){let i=r+e*4+t;n.push(i,i+1,i+4,i+4,i+1,i+5)}let a=e.length/3;i(t*.008,0,.12,0,3),i(t*.03,0,.14,0,3),i(t*.055,.004,.3,0,3),i(t*.012,0,.19,0,3),n.push(a,a+1,a+3,a+1,a+2,a+3)}let o=new fa;return o.setAttribute(`position`,new gi(e,3)),o.setAttribute(`aW`,new gi(t,1)),o.setAttribute(`aK`,new gi(r,1)),o.setIndex(n),o}var lx=`float u=abs(aW);if(u>0.){float a=sin(ph)*(.62+.25*u)*am+.10*am+.12;float a2=sin(ph-1.1)*.55*u*am;float r=abs(p.x);p.x=sign(p.x)*(.03+(r-.03)*cos(a));p.y+=(r-.03)*sin(a)+u*u*.16*sin(a2);p.z+=abs(sin(ph*.5))*u*u*.03*am;}`,ux=`varying vec3 vM;varying float vK;uniform float uCl;void main(){vec3 N=normalize(cross(dFdx(vM),dFdy(vM))),V=normalize(vM-cameraPosition);if(dot(N,V)>0.)N=-N;vec3 c=vK<.5?vec3(.035,.055,.17):vK<1.5?vec3(.62,.56,.50):vK<2.5?vec3(.42,.10,.04):vec3(.045,.062,.15);
 vec3 l=ciel(normalize(N+vec3(0.,.35,0.)))*2.4+vec3(1.,.62,.34)*(.16+.30*max(dot(N,normalize(vec3(-.4,.55,.6))),0.))*uCl;c*=l*2.6+.35*uCl;c+=ciel(vec3(V.x,.1,V.z))*pow(1.-max(-dot(N,V),0.),3.)*1.6;gl_FragColor=vec4(brumer(c,vM),1.);}`,dx={projectxi:`foule`,modes:`foule`,basket:`ville`,panier:`ville`,minuitpile:`horloge`,cache:`horloge`,chaseme:`ruelle`,moi:`chambre`,partenaires:`friture`,fin:`aube`},fx={modes:4,panier:5,cache:5,partenaires:5,fin:11},px=e=>`./media/sons/${e}.m4a`;function mx({phrases:e={},etapes:t=[]}={}){let n,r,i=null,a=null,o=null,s=0,c=!1,l=0,u=0,d=new Map,f=new Map,p=new Map,m=Object.fromEntries(t.map((e,n)=>[e.nom,{e,n:t[n+1]}])),h=e=>{if(!d.has(e)){if(performance.now()-(p.get(e)??-1e9)<1500)return Promise.resolve(null);d.set(e,fetch(px(e)).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}).catch(()=>(d.delete(e),p.set(e,performance.now()),null)))}return d.get(e)},g=e=>{if(!f.has(e)){let t={b:null};t.p=h(e).then(e=>e&&n.decodeAudioData(e.slice(0))).then(n=>(t.b=n||null,n||f.delete(e),t.b)).catch(()=>{f.delete(e)}),f.set(e,t)}return f.get(e)},_=t=>e[t]?.length?[`fond-`+t,`voix-`+t]:[`fond-`+t],v=(e,t,r,i=0)=>{let a=e.gain,o=n.currentTime,s=i>o+.02,c=s?i:o,l=s?1:a.value;a.cancelScheduledValues(c),a.setValueAtTime(l,c),a.linearRampToValueAtTime(t,c+r)},y=(e,t,i)=>{let a=n.createBufferSource(),o=n.createGain();return a.buffer=e,o.gain.value=t,a.connect(o).connect(r),i&&(a.loop=!0,a.loopStart=.4,a.loopEnd=.4+Math.round((e.duration-1)*10)/10),a.onended=()=>{a.disconnect(),o.disconnect()},{s:a,g:o}},b=(e,t,r)=>{if(e)for(let i of e.l){v(i.g,0,t,r);try{i.s.stop(Math.max(r??0,n.currentTime)+t+.05)}catch{}}};function x(t,r,i=n.currentTime+.06,a=r>m[t].e.debut+.4?.8:.05){let o=_(t).map(g);if(o.some(e=>!e.b))return null;let s=i-r,c=[],l=y(o[0].b,0);if(l.s.start(i,Math.min(r,o[0].b.duration-.05)),l.g.gain.setValueAtTime(0,i),l.g.gain.linearRampToValueAtTime(1,i+a),c.push(l),o[1]){let n=e[t].find(e=>e.de>=r-.05);if(n){let e=y(o[1].b,0),t=Math.max(0,n.de-.12,r);e.s.start(s+t,t),e.g.gain.setValueAtTime(0,i),e.g.gain.setValueAtTime(0,s+t),e.g.gain.linearRampToValueAtTime(1,s+t+.06),c.push(e)}}return{e:t,t0:s,l:c}}let S=e=>{let t=m[e].n?.nom;for(let n of f.keys())/^(fond|voix)-/.test(n)&&!n.endsWith(`-`+e)&&!n.endsWith(`-`+t)&&f.delete(n);t&&_(t).forEach(g)},C=(e,t,n=1)=>{if(!T.marche)return;let r=g(e).b;if(!r)return;let{s:i}=y(r,t);i.playbackRate.value=n,i.start()},w=0;try{try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}n=new(window.AudioContext||window.webkitAudioContext)({latencyHint:`playback`}),r=n.createGain(),r.gain.value=.95,r.connect(n.destination),n.onstatechange=()=>{!c&&n.state!==`running`&&n.resume().catch(()=>{})}}catch{n=null}let T={get possible(){return!!n},get marche(){return!!n&&n.state===`running`},reveiller(){n&&n.state!==`running`&&n.resume().catch(()=>{})},pret:e=>!n||_(e).every(e=>f.get(e)?.b),telecharger:e=>Promise.all(_(e).map(h)),charger:e=>n?Promise.all(_(e).map(e=>g(e).p)):Promise.resolve(),suivre({e,t,vol:r,rideau:c}){if(!T.marche)return null;let d=performance.now();if(n.currentTime!==l)l=n.currentTime,u=d;else if(d-u>1200)return u=d,n.suspend().then(()=>n.resume()).catch(()=>{}),null;if(c)return b(i,.45),b(a,.05),b(o,.45),i=a=o=null,null;if(!r)return a&&=(b(a,.05),null),o&&o.e!==e&&(b(o,1),o=null),o||function(e){let t=g(`calme`),r=g(`lieu-`+(dx[e]||`foule`));if(!t.b||!r.b)return;let a=i?.e===e?fx[e]||2:.3,c=Math.max(n.currentTime,s+a),l=y(t.b,0,!0),u=y(r.b,0,!0);for(let[e,t,n]of[[l,.85,6],[u,.8,3]])e.s.start(c),e.g.gain.setValueAtTime(0,c),e.g.gain.linearRampToValueAtTime(t,c+n);o={e,l:[l,u]}}(e),null;if(o&&=(b(o,1.4),null),a&&a.e===e&&(i=a,a=null,S(e)),i&&i.e===e&&Math.abs(n.currentTime-i.t0-t)>1.5&&(b(i,.3),b(a,.05),i=a=null),!i||i.e!==e){let n=x(e,t);if(!n)return null;b(i,.8),b(a,.05),a=null,i=n,S(e)}let{e:f,n:p}=m[e];if(f.enchaine&&!a){let e=i.t0+f.duree,t=e-n.currentTime;t<4&&t>.1&&(a=x(p.nom,p.debut,e,f.fondu[0]))&&b(i,f.fondu[1],e)}return n.currentTime-i.t0-Math.min(.3,n.outputLatency||n.baseLatency||0)},arrivee(){n&&(s=n.currentTime,g(`calme`))},preparer(e){n&&e&&_(e).forEach(g)},rebond(){!T.marche||n.currentTime-w<.13||(w=n.currentTime,C(Math.random()<.5?`un-rebond1`:`un-rebond2`,.7,.94+Math.random()*.12))},cloche(e){C(`un-cloche`,e)},vibrer(e){T.marche&&navigator.vibrate&&navigator.vibrate(e>.75?[110,45,70,40,35]:Math.round(20+e*70))},pause(e){c=e,n&&(e?n.suspend():n.resume()).catch(()=>{})},etat:()=>({contexte:n?.state,piste:i&&{e:i.e,t:n.currentTime-i.t0,n:i.l.length},suite:a?.e,repos:o?.e,decodes:[...f.keys()]}),analyser(){let e=n.createAnalyser();return e.fftSize=32768,r.connect(e),e}};return T}var hx={L:1.95,H:2.75,Z0:41.2,Z1:75},gx=[[-34,0,6.6],[-14,-25,7.8],[-14,-8,8.4],[-14,8,9],[-14,25,9.6],[8,-17,9.9],[8,0,10.2],[8,17,10.5],[32,-20,10.8],[32,20,11.1],[32,0,11.4]],_x=[59.6,57.6,55.6,53.6,51.6,49.6],e5=[`GB`,`DG`,`DC`,`DC`,`DD`,`MG`,`MC`,`MD`,`AG`,`AD`,`BU`];function t5({carriere:e}){let t=new on,n={uTm:{value:0},uZ:{value:60},uTac:{value:0},uNeon:{value:0},uSortie:{value:1},uConf:{value:0},uFl:{value:0}},r=`varying vec3 vM,vL,vN;varying vec2 vU;void main(){vU=uv;vL=position;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,i=new mh,a=new uf(1,1,1,6).translate(0,.5,0);i.index=a.index,i.setAttribute(`position`,a.attributes.position),i.setAttribute(`uv`,a.attributes.uv),i.setAttribute(`aC`,new ls(new Float32Array(gx.flatMap(([e,t,n],r)=>[e,t,n,r])),4)),i.instanceCount=11;let o=new J(i,Z({side:2,u:{uTm:n.uTm,t:{value:function(){let e=m6(23),t=[`#e0a51b`,`#0f5fae`,`#0f5fae`,`#0f5fae`,`#0f5fae`,`#0e7a4b`,`#0e7a4b`,`#0e7a4b`,`#b4122f`,`#b4122f`,`#8f0f45`],n=[`#f0c9a4`,`#d9a27a`,`#a86c45`,`#7a4a2d`,`#e6b48d`],r=[`#1c1310`,`#3a2316`,`#7a4a1f`,`#b0792f`,`#141018`];return rb(1024,1464,(i,a,o)=>{i.fillStyle=`#000`,i.fillRect(0,0,a,o);let s=(e,t,n)=>{i.fillStyle=`#fbf6e9`,i.fillRect(e,t,256,366),i.fillStyle=`#14101f`,i.fillRect(e+10,t+10,236,346),i.fillStyle=n,i.fillRect(e+15,t+15,226,336)};for(let a=0;a<11;a++){let o=a%4*256,c=Math.floor(a/4)*366,l=n[Math.floor(e()*5)],u=r[Math.floor(e()*5)],d=o+128;s(o,c,t[a]),i.save(),i.beginPath(),i.rect(o+15,c+15,226,336),i.clip(),i.fillStyle=`rgba(255,255,255,.11)`;for(let e=0;e<7;e++){i.beginPath(),i.moveTo(d,c+175);let t=e/7*6.283+.2;i.lineTo(d+Math.cos(t)*330,c+175+Math.sin(t)*330),i.lineTo(d+Math.cos(t+.42)*330,c+175+Math.sin(t+.42)*330),i.fill()}i.lineWidth=6,i.strokeStyle=`#14101f`,i.lineJoin=`round`;let f=(e,t)=>{i.fillStyle=e,i.beginPath(),t(),i.fill(),i.stroke()};f(`#fbf6e9`,()=>{i.moveTo(o+34,c+330),i.quadraticCurveTo(o+40,c+236,d-34,c+222),i.lineTo(d+34,c+222),i.quadraticCurveTo(o+256-40,c+236,o+256-34,c+330),i.closePath()}),f(l,()=>i.rect(d-22,c+190,44,40)),f(l,()=>i.ellipse(d,c+142,47,56,0,0,6.283)),f(u,()=>{let t=e();i.moveTo(d-49,c+140),i.quadraticCurveTo(d-58,c+74,d,c+74-t*14),i.quadraticCurveTo(d+58,c+74,d+49,c+140),i.quadraticCurveTo(d+36,c+104+t*10,d,c+108),i.quadraticCurveTo(d-36,c+104+t*10,d-49,c+140)}),i.fillStyle=t[a],i.font=`900 54px Archivo,Arial`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText([1,3,4,5,2,8,6,10,11,7,9][a],d,c+284),i.restore(),i.fillStyle=`#14101f`,i.fillRect(o+15,c+312,226,39),i.fillStyle=`#fbf6e9`,i.font=`800 28px Archivo,Arial`,i.textAlign=`left`,i.textBaseline=`middle`,i.fillText(e5[a],o+26,c+333)}let c=768,l=732;s(c,l,`#14101f`),i.fillStyle=`#c9ff5a`,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`900 250px Archivo,Arial`,i.fillText(`?`,c+128,l+183+8),c=0,l=1098,s(c,l,`#12331f`),i.strokeStyle=`#c9ff5a`,i.lineWidth=5,i.strokeRect(c+28,l+28,200,310),i.fillStyle=`#c9ff5a`,i.font=`900 128px Archivo,Arial`,i.fillText(`XI`,c+128,l+183+4)})}()}},v:`attribute vec4 aC;uniform float uTm;varying vec2 vU;varying vec3 vM;varying float vI,vEcl,vQ;
    void main(){float i=aC.w,k=uTm-aC.z,av=clamp(-k/.42,0.,1.),chute=av*av;float gros=step(-.42,k)*step(uTm,18.4);
     float sq=k>0.?1.-.13*exp(-k*8.)*cos(k*34.):1.05;vec3 p=vec3(position.x*8.2,position.y*11.8*sq,0.);
     float rot=av*4.9;vec3 c=vec3(aC.x,.45+chute*38.,aC.y);float duel=step(9.5,i)*smoothstep(12.3,12.9,uTm)*(1.-smoothstep(16.,16.3,uTm));vQ=step(9.5,i)*step(12.6,uTm)*step(uTm,16.05);
     if(i>9.5){rot+=smoothstep(12.25,12.95,uTm)*6.2832+smoothstep(15.75,16.35,uTm)*6.2832;c.z+=duel*(sin(uTm*2.7)*2.2+sin(uTm*41.)*.10);c.y+=duel*.9+smoothstep(16.,17.6,uTm)*0.;}
     float s=smoothstep(16.7+i*.05,17.5+i*.05,uTm);c.y-=s*s*15.;
     vEcl=exp(-max(k,0.)*3.)*step(0.,k)+duel*.25+step(9.5,i)*exp(-abs(uTm-16.1)*5.)*1.6;
     // Chaque carte se tourne vers celui qui arrive
     float a=-1.5708+rot;vec3 dx=vec3(cos(a),0.,sin(a)),w0=(modelMatrix*vec4(c+dx*p.x+vec3(0.,p.y,0.),1.)).xyz;vU=uv;vI=i;vM=w0;gl_Position=gros<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w0,1.);}`,f:`varying vec2 vU;varying vec3 vM;varying float vI,vEcl,vQ;uniform sampler2D t;
    vec3 cel(float i,vec2 q){vec2 g=vec2(mod(i,4.),floor(i/4.));return texture2D(t,vec2((g.x+q.x)/4.,1.-(g.y+1.-q.y)/4.)).rgb;}
    void main(){vec2 q=vU;bool face=!gl_FrontFacing;float i=floor(vI+.5);if(face)q.x=1.-q.x;vec3 c=cel(face?(vQ>.5?11.:i):12.,clamp(q,.004,.996));
     float br=smoothstep(.10,.0,abs(fract((q.x+q.y*.6)*.55-uT*.16)-.5))*.35;vec3 l=c*(1.05+br)+vec3(.9,1.,.75)*vEcl*(.35+c);
     float b=min(min(q.x,1.-q.x),min(q.y,1.-q.y));l+=vec3(.55,.8,.25)*smoothstep(.035,.0,b)*(.5+vEcl*2.);gl_FragColor=vec4(brumer(l,vM),1.);}`}));o.frustumCulled=!1;let s=new mh,c=new uf(46,46).rotateX(-Math.PI/2);s.index=c.index,s.setAttribute(`position`,c.attributes.position),s.setAttribute(`uv`,c.attributes.uv),s.setAttribute(`aC`,i.attributes.aC),s.instanceCount=11;let l=new J(s,Z({transparent:!0,depthWrite:!1,blending:2,u:{uTm:n.uTm},v:`attribute vec4 aC;uniform float uTm;varying vec2 vU;varying float vK;varying vec3 vM;void main(){vU=(uv-.5)*46.;vK=uTm-aC.z;vec4 w=modelMatrix*vec4(position+vec3(aC.x,.10+aC.w*.004,aC.y),1.);vM=w.xyz;gl_Position=vK<0.||uTm>17.8?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w;}`,f:`varying vec2 vU;varying float vK;varying vec3 vM;uniform float uTm;void main(){float r=length(vU),o=smoothstep(1.6,0.,abs(r-vK*26.))*exp(-vK*3.4)*1.3*step(r,23.);float pied=exp(-length(vec2(max(abs(vU.y)-4.,0.),vU.x))*.55)*(.20+exp(-vK*3.)*1.5)*(1.-smoothstep(16.8,17.6,uTm));gl_FragColor=vec4(vec3(.72,1.,.42)*(o+pied)*smoothstep(23.,15.,r),1.);}`}));l.frustumCulled=!1;let u={value:0},d=(e,t)=>f8([{a:[42,35,e],b:[32,4,0],r0:.7,r1:6.5,f:1}],{uE:u,uTeinte:{value:new I(...t)}}),f=d(-34,[.25,.75,2.1]),p=d(34,[2.2,.62,.16]),m=new on;m.add(o,l,f,p);let h=new J(new uf(105,68).rotateX(-Math.PI/2),Z({transparent:!0,depthWrite:!1,blending:2,u:{uTm:n.uTm,uTac:n.uTac},v:r,f:`varying vec3 vM,vL,vN;varying vec2 vU;uniform float uTm,uTac;
    const vec2 N[11]=vec2[11](vec2(-46.,0.),vec2(-27.,-24.),vec2(-31.,-8.),vec2(-31.,8.),vec2(-27.,24.),vec2(-6.,-15.),vec2(-13.,1.),vec2(-5.,15.),vec2(17.,-24.),vec2(16.,23.),vec2(21.,0.));
    const vec2 E[10]=vec2[10](vec2(33.,-20.),vec2(37.,-7.),vec2(37.,7.),vec2(33.,20.),vec2(24.,-9.),vec2(25.,10.),vec2(9.,-6.),vec2(9.,9.),vec2(2.,-24.),vec2(3.,26.));
    float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
    float trait(float d,float w){return smoothstep(w+.22,w-.10,d)+.34*exp(-max(d-w,0.)*1.15);}
    float fleche(vec2 p,vec2 a,vec2 b,float k,float tirets){k=clamp(k,0.,1.);if(k<=0.)return 0.;vec2 f=mix(a,b,k),e=normalize(b-a),n=vec2(-e.y,e.x);float l=dot(p-a,e),d=seg(p,a,f);float t=trait(d,.26)*(tirets>.5?mix(.12,1.,step(.42,fract(l/2.6))):1.);float h=min(seg(p,f,f-e*2.6+n*1.7),seg(p,f,f-e*2.6-n*1.7));return max(t,trait(h,.26));}
    void main(){vec2 p=vL.xz;float s=uTm-18.;vec3 c=vec3(0.);
     for(int i=0;i<11;i++){float k=smoothstep(0.,.25,s-float(i)*.10);float d=length(p-N[i]);c+=vec3(.78,1.,.35)*k*(smoothstep(1.75,1.55,d)*.95+.5*exp(-max(d-1.6,0.)*.9)+1.2*exp(-k*0.)*smoothstep(.5,.0,abs(d-1.7-(1.-k)*9.)));}
     for(int i=0;i<10;i++){float k=smoothstep(0.,.25,s-1.2-float(i)*.07);vec2 q=abs(p-E[i]);float d=min(abs(q.x-q.y)*.7071+max(max(q.x,q.y)-1.35,0.)*3.,9.);c+=vec3(1.25,.16,.14)*k*trait(d,.30);}
     float v=s-3.1;c+=vec3(1.05,1.02,.92)*(fleche(p,vec2(-13.,1.),vec2(-5.2,12.6),v*2.4,1.)+fleche(p,vec2(-4.,16.6),vec2(27.,27.),v*1.5-.55,0.)+fleche(p,vec2(28.5,27.),vec2(39.,3.),v*1.8-1.7,1.));
     c+=vec3(1.4,.92,.16)*(fleche(p,vec2(19.,-24.),vec2(38.5,-10.),v*1.8-.35,0.)+fleche(p,vec2(23.,0.),vec2(43.5,1.),v*1.8-1.2,0.));
     float g=smoothstep(.10,.0,min(abs(fract(p.x/7.5+.5)-.5)*7.5,abs(fract(p.y/7.5+.5)-.5)*7.5));c+=vec3(.12,.20,.14)*g*.5;
     gl_FragColor=vec4(c*uTac*.95*(.75+.25*bruit(p*2.4)),1.);}`}));h.position.y=.09;let g=m6(4),_=[];for(let e=0;e<34;e++)_.push([(g()*2-1)*26,1+g()*1.5,-39-g()*3.4]);let v=new fa;v.setAttribute(`position`,new gi(_.flat(),3));let y=new dc(v,Z({transparent:!0,depthWrite:!1,blending:2,u:{uH:ib.uH,uFl:n.uFl},v:`uniform float uH,uFl,uT;varying float vA;void main(){vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;float k=floor(uT*10.+position.x);vA=step(.87,fract(sin(k*12.9+position.x*78.2)*43758.5))*uFl;gl_PointSize=vA>0.?uH*9./-e.z:0.;}`,f:`varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(vec3(.9,.95,1.1)*(exp(-d*d*50.)*8.+pow(1.-d,3.)*.7)*vA,1.);}`}));y.frustumCulled=!1;let{L:b,H:x,Z0:S,Z1:C}=hx,w=new on,T={uNeon:n.uNeon,uSortie:n.uSortie,uZ:n.uZ},E=`uniform float uNeon,uSortie,uZ;float neon(float i){float n=smoothstep(i,i+.12,uNeon);return n*(.93+.07*sin(uT*40.+i*9.))*(i>1.5&&i<2.5?step(.10,h11(floor(uT*13.))):1.);}
   vec3 eclairer(vec3 p,vec3 N){vec3 c=vec3(.012,.012,.020);for(int i=0;i<8;i++){float z=73.-float(i)*4.2;vec3 l=vec3(clamp(p.x,-.6,.6),2.70,z)-p;float d=dot(l,l);c+=vec3(1.,.90,.72)*neon(float(i))*max(dot(N,normalize(l)),.04)*1.5/(1.+d*1.1);}
    vec3 s=vec3(p.x*.2,1.5,${S.toFixed(1)})-p;float d=dot(s,s);c+=vec3(.86,.95,1.10)*uSortie*(max(dot(N,normalize(s)),0.)*.9+.10)*26./(d+9.);return c;}`,D=new J(new tl(2*b,x,C-S).translate(0,x/2+.06,(S+C)/2),Z({side:1,u:T,v:r,f:`varying vec3 vM,vL,vN;varying vec2 vU;${E}
    void main(){if(vL.z<${(S+.02).toFixed(2)})discard;vec3 p=vL,N=-normalize(vN),V=normalize(vM-cameraPosition),c;float sp=0.,ru=.3;
     if(N.y>.5){float n=fbm(p.xz*3.);c=vec3(.030,.055,.036)*(.7+.6*bruit(p.xz*vec2(30.,30.)));c=mix(c,vec3(.10),smoothstep(.03,.0,abs(abs(p.x)-1.55)));sp=.55;ru=.05+.10*n;}
     else if(N.y<-.5){c=vec3(.15,.15,.16)*(.8+.3*step(.03,fract(p.z/1.4)));float t=smoothstep(.07,.05,abs(p.x))*step(abs(fract((73.-p.z)/4.2+.5)-.5)*4.2,.85);float i=floor((73.-p.z)/4.2+.5);if(t>0.){gl_FragColor=vec4(mix(vec3(.05),vec3(1.,.93,.80)*7.,t*neon(i)),1.);return;}}
     else{float y=p.y,x=abs(N.x)>.5?p.z:p.x,b=step(.035,fract(x/.62+step(.5,fract(y/.62))*.5))*step(.05,fract(y/.31));c=mix(vec3(.30,.28,.25),vec3(.055,.13,.08),step(y,1.18))*(.72+.28*b)*(.70+.5*fbm(vec2(x,y)*2.6));c=mix(c,vec3(.62,.86,.22),smoothstep(.045,.03,abs(y-1.24)));c*=1.-.45*smoothstep(.35,.0,y)*fbm(vec2(x*3.,y*9.));sp=.10;ru=.18;}
     vec3 col=c*eclairer(p,N);vec3 R=reflect(V,normalize(N+(vec3(bruit(p.xz*24.),0.,bruit(p.zx*21.+7.))-.5)*ru));
     if(R.z<-.02){float k=(${S.toFixed(1)}-p.z)/R.z;vec2 h=(p+R*k).xy-vec2(0.,1.38);float m=smoothstep(.55,-.35,max(abs(h.x)-1.9,abs(h.y)-1.35));col+=vec3(.86,.95,1.1)*uSortie*m*sp*(.10+.90*pow(1.-abs(dot(V,N)),3.));}
     if(R.y>.02&&N.y>.5){float k=(2.75-p.y)/R.y;vec3 h=p+R*k;float i=floor((73.-h.z)/4.2+.5),m=smoothstep(.30,.0,abs(h.x))*smoothstep(1.15,.7,abs(73.-i*4.2-h.z));col+=vec3(1.,.9,.72)*m*neon(i)*sp*.9*(.12+.88*pow(1.-abs(dot(V,N)),3.));}
     gl_FragColor=vec4(col,1.);}`}));w.add(D);let O=new J(new uf(2*b,x).translate(0,x/2+.06,S+.15),Z({transparent:!0,depthWrite:!1,blending:2,u:T,v:r,f:`varying vec3 vM,vL,vN;varying vec2 vU;uniform float uSortie,uZ;void main(){gl_FragColor=vec4(vec3(.86,.95,1.10)*uSortie*smoothstep(42.5,52.,uZ)*(1.0+.5*vU.y),1.);}`}));w.add(O);for(let e=0;e<4;e++){let t=new J(new uf(2*b,x).translate(0,x/2+.06,S+1.6+e*2.6),Z({transparent:!0,depthWrite:!1,blending:2,u:T,v:r,f:`varying vec3 vM,vL,vN;varying vec2 vU;uniform float uSortie,uZ;void main(){vec2 q=(vU-vec2(.5,.52))*2.;float a=exp(-dot(q,q)*1.7)*(.6+.8*bruit(vL.xy*1.8+vec2(uT*.13,${e}.7)))*smoothstep(1.,3.5,uZ-vL.z);gl_FragColor=vec4(vec3(.80,.92,1.1)*a*${(.13-e*.025).toFixed(3)}*uSortie,1.);}`}));t.renderOrder=2,w.add(t)}let k=[];for(let e of[-1,1])k.push([[e*(b+.22),0,S+1.4],[e*(b+.22),x+.3,S+1.4],.36,2.8]);k.push([[-b-.36,x+.22,S+1.4],[b+.36,x+.22,S+1.4],.36,2.8]),w.add(ab(k,[.1,.13,.1],.5));let A=new fa,j=[],M=[],N=[],P=[];_x.forEach((e,t)=>{let n=t%2?1:-1,r=n*(b-.06),i=[[r-n*Math.sin(.42)*2*.86,e-.86*Math.cos(.42)],[r,e+.86*Math.cos(.42)]],a=j.length/3,o=t%3,s=Math.floor(t/3);for(let[r,a]of i)for(let i of[1.04,2.19]){j.push(r,i,a);let c=n<0?a>e:a<e;M.push((o+(c?.004:.996))/3,1-(s+(i<1.5?.994:.006))/2),N.push(e,t)}P.push(a,a+1,a+2,a+2,a+1,a+3)}),A.setAttribute(`position`,new gi(j,3)),A.setAttribute(`uv`,new gi(M,2)),A.setAttribute(`aK`,new gi(N,2)),A.setIndex(P),w.add(new J(A,Z({side:2,u:{...T,t:{value:e}},v:`attribute vec2 aK;varying vec2 vU,vK;varying vec3 vL;void main(){vU=uv;vK=aK;vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,f:`varying vec2 vU,vK;varying vec3 vL;uniform sampler2D t;uniform float uZ;void main(){float k=smoothstep(6.6,5.2,uZ-vK.x);k*=k<.999?step(.35,h11(floor(uT*22.)+vK.y)):1.;vec2 g=fract(vec2(vU.x*3.,vU.y*2.)),b=min(g,1.-g);vec3 c=pow(texture2D(t,vU).rgb,vec3(1.9))*(vK.y>2.5&&vK.y<3.5?3.6:1.7);c=mix(vec3(1.25,1.2,1.05),c,step(.022,b.x)*step(.034,b.y));gl_FragColor=vec4(c*(.03+1.05*k),1.);}`})));let F=[[[b-.28,.47,60.9],[b-.28,.47,64],.42,.05]];for(let e of[61.2,62.4,63.7])F.push([[b-.28,.06,e],[b-.28,.45,e],.3,.06]);w.add(ab(F,[.4,.24,.13],.55));let L=new J(new tl(.72,.72,1.9).translate(b-.4,.84,62.28),Z({side:1,u:T,v:`varying vec3 vL;void main(){vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,f:`varying vec3 vL;uniform mat4 modelMatrix;${E}
    mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}float un(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
    float bte(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
    vec2 mi(vec2 a,vec2 b){return a.x<b.x?a:b;}
    vec2 botte(vec3 p){float s=ell(p-vec3(0.,.052,-.055),vec3(.050,.050,.115));s=un(s,ell(p-vec3(0.,.075,.055),vec3(.046,.072,.075)),.05);s=max(s,-ell(p-vec3(0.,.150,.062),vec3(.030,.060,.046)));s=max(s,.012-p.y);
     float sem=max(ell(p-vec3(0.,.018,-.005),vec3(.056,.030,.165)),abs(p.y-.010)-.008);vec3 c=p;c.z=abs(abs(p.z+.01)-.065)-.030;c.x=abs(p.x)-.028;float cr=max(length(c.xz)-.009,abs(p.y+.008)-.012);
     vec2 r=vec2(s,3.);if(abs(fract((p.z*.6+p.y)*16.)-.5)<.17&&p.z>-.05&&p.z<.06&&abs(p.x)>.026&&p.y<.10)r.y=4.;if(abs(p.x)<.020&&p.z<.02&&p.z>-.085&&fract(p.z*62.)<.5)r.y=4.;return mi(r,mi(vec2(sem,4.),vec2(cr,5.)));}
    vec2 carte(vec3 p){vec3 q=p-vec3(${(b-.3).toFixed(2)},.655,62.72);float aff=.018*sin(q.z*9.)*sin(q.x*13.);float b=bte(q-vec3(0.,aff*.6,0.),vec3(.165,.155+aff*.5,.36),.13);b+=.004*sin(q.z*60.+q.y*12.)*smoothstep(.26,.34,abs(q.z));
     vec2 r=vec2(b,1.);if(abs(q.z)>.235&&abs(q.z)<.285)r.y=2.;if(q.y>.10&&abs(q.x)<.010)r.y=5.;if(abs(q.y-.0)<.030&&abs(q.z)<.235)r.y=2.;
     vec3 h=q-vec3(-.03,.150,0.);h.xy*=r2(.5);float an=length(vec2(length(h.zy*vec2(1.,1.25))-.150,h.x))-.011;r=mi(r,vec2(an,2.));h=q-vec3(-.155,.05,.0);an=length(vec2(length((h.zy)*vec2(1.,.9))-.165,h.x+.02+h.y*.12))-.010;r=mi(r,vec2(max(an,h.y-.12),2.));
     vec3 a=p-vec3(${(b-.37).toFixed(2)},.516,61.92);a.xz*=r2(.55);r=mi(r,botte(a));a=p-vec3(${(b-.24).toFixed(2)},.545,61.62);a.xz*=r2(-.35);a.xy*=r2(1.25);r=mi(r,botte(a));return r;}
    void main(){vec3 o=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz,d=normalize(vL-o);vec3 mn=vec3(${(b-.76).toFixed(2)},.48,61.33),mx=vec3(${(b-.04).toFixed(2)},1.20,63.23),a=(mn-o)/d,b=(mx-o)/d,i=min(a,b);float t=max(max(i.x,max(i.y,i.z)),0.),fin=length(vL-o);vec2 r;bool ok=false;
     for(int k=0;k<54;k++){r=carte(o+d*t);if(r.x<.0012){ok=true;break;}t+=r.x*.86;if(t>fin)break;}if(!ok)discard;
     vec3 p=o+d*t;vec2 e=vec2(.0016,0.);vec3 N=normalize(vec3(carte(p+e.xyy).x-carte(p-e.xyy).x,carte(p+e.yxy).x-carte(p-e.yxy).x,carte(p+e.yyx).x-carte(p-e.yyx).x));
     vec3 c=r.y<1.5?vec3(.035,.10,.060):r.y<2.5?vec3(.55,.74,.20):r.y<3.5?vec3(.52,.045,.035):r.y<4.5?vec3(.62,.60,.55):vec3(.05);c*=.72+.5*bruit(p.zy*190.)*step(r.y,2.5)+.25*step(2.5,r.y);
     float ao=clamp(carte(p+N*.05).x/.05,.25,1.);vec3 H=normalize(normalize(vec3(0.,2.7,62.6)-p)-d);vec3 col=c*eclairer(p,N)*1.5*ao+vec3(1.,.9,.72)*pow(max(dot(N,H),0.),r.y>2.5?46.:14.)*(r.y>2.5?.40:.05)*neon(2.)*ao+vec3(.8,.92,1.1)*pow(1.-abs(dot(N,d)),3.)*.10*uSortie;gl_FragColor=vec4(col,1.);}`}));w.add(L);let R=new mh,z=new uf(1.5,2.05).translate(0,1.025,0),ee=[];for(let e=0;e<8;e++)ee.push(e%2?.6:-.6,5+Math.floor(e/2)*1.75+e%2*.5,e,.96+e*37%10*.008);R.index=z.index,R.setAttribute(`position`,z.attributes.position),R.setAttribute(`aJ`,new ls(new Float32Array(ee),4)),R.instanceCount=8;let te=new J(R,Z({side:2,u:T,v:`attribute vec4 aJ;uniform float uZ;varying vec2 vP;varying vec3 vL;varying float vI,vPh;void main(){float z=uZ-aJ.y;vPh=z*4.2+aJ.z*2.3;vI=aJ.z;vP=position.xy;vec3 p=vec3(aJ.x+position.x+.03*sin(vPh),position.y*aJ.w+.022*abs(cos(vPh))+.06,z);vL=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,f:`varying vec2 vP;varying vec3 vL;varying float vI,vPh;${E}
    float seg(vec2 p,vec2 a,vec2 b,float r,float s){vec2 q=p-a,e=b-a;float h=clamp(dot(q,e)/dot(e,e),0.,1.);return length(q-e*h)-mix(r,s,h);}
    void main(){vec2 p=vP;float s=sin(vPh),d=length((p-vec2(0.,1.655))*vec2(1.16,1.))-.118;float peau=1.;d=min(d,seg(p,vec2(0.,1.46),vec2(0.,1.58),.058,.052));
     float to=seg(p,vec2(-.135,1.385),vec2(.135,1.385),.085,.085);to=min(to,seg(p,vec2(0.,1.34),vec2(0.,1.02),.205,.158));to=min(to,seg(p,vec2(0.,1.0),vec2(0.,.86),.172,.178));
     float g=max(s,0.),r=max(-s,0.);float ja=min(seg(p,vec2(-.095,.86),vec2(-.10,.50+.03*g),.098,.066),seg(p,vec2(-.10,.50+.03*g),vec2(-.095,.10+.20*g),.064,.040));ja=min(ja,min(seg(p,vec2(.095,.86),vec2(.10,.50+.03*r),.098,.066),seg(p,vec2(.10,.50+.03*r),vec2(.095,.10+.20*r),.064,.040)));ja=min(ja,min(seg(p,vec2(-.10,.055+.20*g),vec2(-.115,.05+.20*g),.05,.045),seg(p,vec2(.10,.055+.20*r),vec2(.115,.05+.20*r),.05,.045)));
     float br=min(min(seg(p,vec2(-.215,1.39),vec2(-.275,1.12),.056,.046),seg(p,vec2(-.275,1.12),vec2(-.265,.88+.04*s),.044,.034)),min(seg(p,vec2(.215,1.39),vec2(.275,1.12),.056,.046),seg(p,vec2(.275,1.12),vec2(.265,.88-.04*s),.044,.034)));
     float t=min(d,min(to,min(ja,br)));float a=fwidth(p.x);if(t>a)discard;
     vec3 c=vec3(.26,.17,.12)*(.4+.9*h11(vI+3.));if(to<=min(d,min(ja,br))+.01||br<=min(d,ja)&&p.y>1.2)c=p.y>.98?vec3(.52,.50,.47):vec3(.35,.03,.03);if(d<.0&&p.y>1.62)c=vec3(.03,.02,.018);if(ja<min(to,min(d,br))&&p.y<.44)c=vec3(.5,.48,.45);if(p.y<.86&&p.y>.62&&ja<br)c=vec3(.35,.03,.03);
     vec3 N=normalize(vec3(p.x*2.2,.15,1.));float lis=smoothstep(-.026,-.002,t);vec3 col=c*eclairer(vL,N)*.85+vec3(.86,.95,1.1)*lis*(.12+.55*smoothstep(.5,1.6,p.y))*uSortie*8./(6.+abs(vL.z-41.));
     gl_FragColor=vec4(col,1.);}`}));te.frustumCulled=!1,w.add(te);let ne=new mh,B=new uf(.2,.13),V=m6(9),re=new Float32Array(2080);for(let e=0;e<520;e++)re.set([(V()-.5)*64,V()*30,-38+V()*74,V()],e*4);ne.index=B.index,ne.setAttribute(`position`,B.attributes.position),ne.setAttribute(`aP`,new ls(re,4)),ne.instanceCount=520;let H=new J(ne,Z({side:2,u:{uConf:n.uConf},v:`attribute vec4 aP;uniform float uT,uConf;varying float vK,vB;varying vec3 vM;void main(){float h=aP.w,y=mod(aP.y-uT*(1.1+h*1.1),30.);vec3 a=normalize(vec3(sin(h*40.),.4,cos(h*61.)));float r=uT*(2.+h*4.)+h*50.,c=cos(r),s=sin(r);vec3 p=position;p=p*c+cross(a,p)*s+a*dot(a,p)*(1.-c);vec4 w=modelMatrix*vec4(p*step(h,uConf*1.02)+vec3(aP.x+sin(uT*.9+h*30.)*1.2,y,aP.z+cos(uT*.7+h*20.)*1.2),1.);vM=w.xyz;vK=h;vB=.55+.45*abs(c);gl_Position=uConf<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w;}`,f:`varying float vK,vB;varying vec3 vM;void main(){float k=fract(vK*7.);vec3 c=k<.45?vec3(.85,.85,.82):k<.75?vec3(.50,.82,.18):vec3(.80,.10,.10);gl_FragColor=vec4(brumer(c*vB*1.15,vM),1.);}`}));return H.frustumCulled=!1,t.add(m,h,y,w,H),t.userData.regler=(e,t,r)=>{n.uTm.value=e,n.uZ.value=t,m.visible=e<18.5,u.value=1.5*X(e,12.5,13)*(1-X(e,16.1,16.6))*(.85+.15*Math.sin(r*23)),f.visible=p.visible=u.value>.01,n.uTac.value=X(e,17.6,18.4)*(1-X(e,25,26.2)),h.visible=n.uTac.value>.005,n.uFl.value=X(e,24,24.3)*+(e<27.1),y.visible=n.uFl.value>0,n.uNeon.value=e<27.8?0:e<27.88?1:e<27.98?0:h6(1.2,8.5,g6((e-28)/3.2)),n.uSortie.value=.9+.25*X(e,38.5,41),w.visible=e>27,te.visible=e<41.35,L.visible=e>30&&e<37.5,n.uConf.value=X(e,41.6,43.5),H.visible=e>41.4},t}var n5=`varying vec3 vM,vN,vL,vNl;varying vec2 vU;void main(){vU=uv;vL=position;vNl=normal;vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,r5=`varying vec3 vM,vN,vL,vNl;varying vec2 vU;uniform float uVif;`,i5=`
float ouvre(vec3 p,vec3 o){if(p.z<1.03)return 1.;float k=(1.05-o.z)/max(p.z-o.z,.001);vec2 q=mix(o.xy,p.xy,k);return smoothstep(1.98,1.72,abs(q.x))*smoothstep(1.02,1.22,q.y)*smoothstep(2.46,2.26,q.y);}
vec3 lampe(vec3 p,vec3 N,vec3 o,float k){vec3 L=o-p;float d=dot(L,L);return vec3(max(dot(N,L)/sqrt(d)*.82+.18,0.)*k/(d+.45));}
bool dedans(vec3 p){return abs(p.x)<2.145&&p.z<1.0&&p.z>-1.0&&p.y>.5&&p.y<2.86;}
vec3 eclaire(vec3 p,vec3 N){vec3 s=vec3(0.);bool d=dedans(p);
 if(d||p.z>1.03)for(int i=0;i<2;i++){vec3 o=vec3(float(i)*1.9-.95,2.66,.05);s+=vec3(1.,.74,.44)*lampe(p,N,o,d?1.9:5.6)*ouvre(p,o);}
 if(!d){for(int i=0;i<3;i++)s+=vec3(1.,.55,.22)*lampe(p,N,vec3(float(i)*1.9-1.9,2.3,2.36),.72);
  for(int i=0;i<2;i++)s+=vec3(1.,.56,.24)*lampe(p,N,vec3(float(i)*8.2-4.1,2.9,3.0),1.1);
  if(p.y>2.9)s+=vec3(1.,.62,.30)*lampe(p,N,vec3(.7,3.3,1.7),3.4);}
 return s*uVif;}
vec3 eclats(vec3 p,vec3 R,float n){vec3 s=vec3(0.);bool d=dedans(p);if(d||p.z>1.0)for(int i=0;i<2;i++)s+=vec3(1.,.80,.52)*pow(max(dot(R,normalize(vec3(float(i)*1.9-.95,2.66,.05)-p)),0.),n);
 if(!d)for(int i=0;i<5;i++)s+=vec3(1.,.62,.28)*pow(max(dot(R,normalize(vec3(float(i)*1.05-2.1,2.3,2.36)-p)),0.),n*2.)*.8;return s*uVif;}`,a5=[.74,.66,.52],o5=[.52,.035,.03],s5=[.52,.53,.55],c5=[.022,.022,.026],l5=[.3,.17,.085],u5=[.95,.6,.1];function d5({x:e,z:t,tourne:n=0}){let r=new on,i=m6(404);r.position.set(e,0,t),r.rotation.y=n;let a={value:1},o={uVif:a},s=[],c=new ge,l=new F,u=new at,d=new I(1,1,1),f=new I,p=(e,t,n,r=0,i=0,a=0,o=1)=>c.compose(f.set(e,t,n),l.setFromEuler(u.set(r,i,a)),d.setScalar(o)).clone(),m=(e,t,n,r=0,i=.15)=>{(e=e.index?e.toNonIndexed():e.clone()).applyMatrix4(t);let a=e.attributes.position.count,o=new Float32Array(a*3),c=new Float32Array(a*2);for(let e=0;e<a;e++){let t=typeof n==`function`?n(Math.floor(e/3)):n;o.set(t,e*3),c[e*2]=r,c[e*2+1]=i}e.setAttribute(`aC`,new pi(o,3)),e.setAttribute(`aK`,new pi(c,2)),s.push(e)},h=(e,t,n,r,i,a,o,s,c,l=.012,u=[0,0,0])=>m(new ex(e,t,n,2,Math.min(l,e/2.1,t/2.1,n/2.1)),p(r,i,a,...u),o,s,c),g=(e,t,n,r=c5,i=0,a=.3)=>{let o=new I(...e),s=new I(...t),c=o.distanceTo(s),l=new F().setFromUnitVectors(new I(0,1,0),s.clone().sub(o).normalize());m(new rl(n,n,c,8),new ge().compose(o.add(s).multiplyScalar(.5),l,new I(1,1,1)),r,i,a)},_=(e,t,n,r,i,a,o,s,c,l=24,u=[0,0,0])=>m(new rl(e,t,n,l),p(r,i,a,...u),o,s,c);h(4.4,.1,2.1,0,.52,0,c5,0,.1),h(4.4,2.32,.06,0,1.7,-1.02,a5,1,.35);for(let e of[-1,1])h(.06,2.32,2.1,e*2.17,1.7,0,a5,1,.35);h(4.4,.66,.06,0,.84,1.02,a5,1,.35),h(4.4,.5,.06,0,2.61,1.02,a5,1,.35);for(let e of[-1,1])h(.32,1.22,.06,e*2.04,1.76,1.02,a5,1,.35);h(4.62,.17,2.34,0,2.93,0,a5,1,.3,.07),h(4.5,.05,.03,0,2.86,1.1,s5,2,.6),h(4.42,.035,.02,0,1.13,1.056,s5,2,.6),h(4.42,.05,.03,0,.54,1.056,s5,2,.6);for(let e of[-1,1])for(let t of[-1,1])_(.045,.045,2.34,e*2.19,1.7,t*1.04,s5,2,.6,14);for(let e of[1.18,2.34])h(3.78,.03,.09,0,e,1.03,s5,2,.7);for(let e of[-1,1])h(.03,1.18,.09,e*1.88,1.76,1.03,s5,2,.7);for(let e of[-1,1])for(let t of[-.36,.36])m(new ff(.235,.085,14,34),p(t,.32,e*.96),c5,0,.12),_(.16,.16,.1,t,.32,e*.97,s5,2,.6,20,[Math.PI/2,0,0]),_(.05,.05,.13,t,.32,e*.98,c5,0,.4,12,[Math.PI/2,0,0]);h(1.62,.05,.3,0,.685,.96,o5,1,.4,.02);for(let e of[-1,1])h(.05,.2,.3,e*.79,.6,.96,o5,1,.4,.02);for(let e of[-1.95,1.95])for(let t of[-.85,.85])g([e,0,t],[e,.5,t],.028,s5,2,.4),h(.18,.03,.18,e,.015,t,c5);for(let e of[-.6,.6])g([2.2,.5,e],[3.35,.46,0],.035);g([3.1,.46,0],[3.1,.12,0],.03,s5,2,.4),m(new ff(.08,.035,8,18),p(3.1,.115,0),c5),h(4,.045,.52,0,1.19,1.27,s5,2,.75,.02);for(let e of[-1.7,0,1.7])g([e,1.17,1.46],[e,.92,1.06],.014,s5,2,.5);let v=(e,t,n,r,a,o,s,c)=>{let l=1+i()*.5;m(new tl(a,r,a),p(e,t,n,o,s,c),[u5[0]*(.82+i()*.2),u5[1]*(.72+i()*.34),u5[2]*l],5,.35)},y=(e,t,n,r,a=20,o=0,s=0)=>{let c=new on;c.position.set(e,t,n),c.rotation.set(o,i()*6,s),c.scale.setScalar(r),c.updateMatrix();let l=c.matrix.clone(),u=(e,t,n,r,i)=>m(e,l.clone().multiply(t),n,r,i),d=e=>Math.floor(e/4)%2?[.86,.82,.74]:[.62,.03,.03],f=new rl(.062,.006,.17,32,1,!0);u(f,p(0,.085,0),d,1.5,.25);let h=f.clone();h.scale(.985,1,.985);let g=h.index.array;for(let e=0;e<g.length;e+=3){let t=g[e];g[e]=g[e+1],g[e+1]=t}h.computeVertexNormals(),u(h,p(0,.085,0),[.8,.75,.66],0,.1),u(new ff(.062,.0022,6,32),p(0,.17,0,Math.PI/2),[.9,.86,.78],0,.2);for(let e=0;e<a;e++){let t=e*2.4+i()*.5,n=.044*Math.sqrt((e+.5)/a),r=.1+i()*.05,o=n*7.5,s=.82+i()*.34;u(new tl(.0135,r,.0135).rotateY(i()*3),p(Math.cos(t)*n,.172+i()*.03-n*.3,Math.sin(t)*n,Math.sin(t)*o+(i()-.5)*.16,0,-Math.cos(t)*o+(i()-.5)*.16),[u5[0]*(.84+i()*.18),u5[1]*s,u5[2]*(.7+i()*.8)],5,.35)}};for(let[e,t]of[[.62,0],[.8,1],[.98,2]])y(e,1.265,1.3,1.15,20),m(new ff(.05,.004,6,20),p(e,1.36,1.3,Math.PI/2),s5,2,.7);h(.62,.012,.16,.8,1.222,1.3,s5,2,.7);for(let e of[.52,1.08])g([e,1.22,1.3],[e,1.36,1.3],.005,s5,2,.7);for(let e of[-.05,.05])g([.52,1.36,1.3+e],[1.08,1.36,1.3+e],.004,s5,2,.7);for(let[e,t]of[[-.62,[.62,.02,.015]],[-.48,[.86,.8,.62]],[-.34,[.8,.47,.03]]])_(.036,.038,.16,e,1.295,1.34,t,0,.7,18),_(.012,.034,.035,e,1.392,1.34,t,0,.7,18),_(.004,.01,.055,e,1.435,1.34,t,0,.7,12);h(.15,.13,.12,-1,1.278,1.3,s5,2,.7,.02),h(.12,.02,.1,-1,1.35,1.3,[.85,.84,.8],0,.1,.004),m(new df(.045,20,10,0,Math.PI*2,0,Math.PI/2),p(1.42,1.222,1.36),s5,2,.9),_(.055,.055,.012,1.42,1.218,1.36,c5,0,.4),_(.006,.006,.02,1.42,1.275,1.36,s5,2,.9,10),h(4.28,2.2,.02,0,1.7,-.98,[.7,.68,.62],3,.5,.004);for(let e of[-1,1])h(.02,2.2,1.98,e*2.13,1.7,0,[.7,.68,.62],3,.5,.004);h(4.28,.02,1.98,0,2.83,0,[.62,.6,.55],0,.2,.004);for(let e of[-.95,.95])h(1.15,.05,.13,e,2.79,.05,[5.5,4.5,3.1],4),h(1.25,.03,.2,e,2.82,.05,s5,2,.5);h(3.4,.5,.62,.42,.82,-.66,s5,2,.6),h(3.4,.04,.66,.42,1.09,-.65,s5,2,.8),h(1.35,.24,.58,1.1,1.22,-.65,s5,2,.7,.02);for(let e of[.8,1.4]){h(.5,.012,.44,e,1.338,-.65,[.2,.1,.02],2,1);for(let t of[-1,1])g([e-.2,1.47,-.65+t*.15],[e+.2,1.47,-.65+t*.15],.006,s5,2,.8),g([e+t*.2,1.47,-.8],[e+t*.2,1.47,-.5],.006,s5,2,.8);for(let t=0;t<7;t++)g([e-.18+t*.06,1.47,-.5],[e-.18+t*.06,1.36,-.5],.003,s5,2,.8);g([e,1.47,-.5],[e,1.6,-.22],.011,c5,0,.5);for(let t=0;t<46;t++)v(e+(i()-.5)*.34,1.4+i()*.08,-.65+(i()-.5)*.24,.09+i()*.05,.014,i()*3,i()*3,i()*3)}h(1.6,.34,.78,1.1,2.55,-.58,s5,2,.65,.03),h(1.6,.05,.82,1.1,2.37,-.57,s5,2,.8,.01),_(.13,.13,1,1.02,3.3,-.62,s5,2,.5),_(.2,.16,.1,1.02,3.84,-.62,s5,2,.5),h(.95,.08,.5,-.45,1.15,-.62,s5,2,.8,.02);for(let e=0;e<170;e++){let e=i()*6.283,t=Math.sqrt(i());v(-.45+Math.cos(e)*t*.4,1.19+(1-t)*.15+i()*.03,-.62+Math.sin(e)*t*.19,.08+i()*.06,.014,1.2+i()*.8,i()*6,i()*.8)}m(new il(.12,.16,28,1,!0),p(-.45,1.92,-.62),[.55,.03,.02],0,.6),m(new df(.05,16,12),p(-.45,1.86,-.62),[7,2.6,.6],4),g([-.45,2,-.62],[-.45,2.83,-.62],.006),h(1.35,.025,.24,-.45,2.12,-.85,s5,2,.7);let b=-1.06;for(;b<.14;){let e=.035+i()*.02,t=.12+i()*.09,n=[[.6,.04,.03],[.8,.74,.6],[.1,.26,.12],[.72,.42,.05],[.13,.16,.3]][Math.floor(i()*5)];_(e,e,t,b+e,2.133+t/2,-.85,n,0,.5,16),_(e*.9,e*.9,.014,b+e,2.14+t,-.85,s5,2,.8,16),b+=e*2+.012}h(.78,1.7,.6,-1.68,1.42,-.66,[.07,.07,.08],0,.5,.02);for(let e=0;e<5;e++){h(.68,.012,.02,-1.68,.82+e*.29,-.345,s5,2,.6);for(let t=0;t<9;t++){let n=[[1.1,.1,.07],[.15,.5,1.1],[1.1,.62,.08],[.25,.8,.3],[.95,.95,1]][(t*2+e*3)%5];_(.031,.031,.115,-1.98+t*.075,.885+e*.29,-.352,n.map(e=>e*.62),0,.8,14)}}h(.7,.03,.03,-1.68,2.235,-.35,[2.6,3,3.6],4),y(1.62,3,.35,8.6,26,.1,-.1),_(.5,.55,.05,1.62,3.03,.35,s5,2,.5);for(let e of[-1.95,.55])g([e,3,.42],[e,3.95,.42],.025,s5,2,.4),g([e,3.75,.42],[e,3,-.35],.02,s5,2,.4);let x=p(2.42,0,2.3,0,-.24,0),S=(e,t,n,r,i)=>m(e,x.clone().multiply(t),n,r,i);for(let e of[1,-1]){let t=e*-.17,n=e*.17;S(new tl(1,1.42,.025),p(0,.82,n*.72,t),[.012,.014,.015],0,.1);for(let r of[-1,1])S(new tl(.055,1.62,.045),p(r*.5,.79,n*.72,t),l5,6,.2),S(new tl(1,.055,.045),p(0,.82+r*.7,n*.72-r*e*.12,t),l5,6,.2)}_(.42,.42,.035,-3.3,1.09,2.75,l5,6,.5,48),_(.425,.425,.018,-3.3,1.075,2.75,s5,2,.7,48),_(.03,.03,1.06,-3.3,.54,2.75,s5,2,.6,16),_(.27,.3,.03,-3.3,.015,2.75,c5,0,.4,40),y(-3.22,1.1,2.86,1.15,18,.02,0),_(.045,.035,.035,-3.44,1.125,2.72,[.85,.83,.78],0,.2),_(.038,.038,.006,-3.44,1.141,2.72,[.86,.78,.52],0,.6),_(.032,.032,.115,-3.32,1.165,2.58,[.62,.02,.02],0,.85);for(let e=0;e<4;e++)v(-3.3+i()*.16,1.115,2.96+i()*.12,.1,.014,1.57,i()*3,0);for(let[e,t,n,r]of[[-3,.55,.22,0],[-2.92,.58,-.1,.34]]){let a=p(e,r,t,0,n,0),o=(e,t,n,r,o,s)=>m(new tl(e,t,n),a.clone().multiply(p(r,o,s)),l5.map(e=>e*(1.2+i()*.5)),6,.1);for(let e=0;e<3;e++)for(let t of[-1,1])o(.72,.085,.014,0,.055+e*.105,t*.25),o(.014,.085,.5,t*.36,.055+e*.105,0);if(o(.72,.012,.5,0,.012,0),r)for(let e=0;e<46;e++){let e=new lf(.05,2);e.scale(1.25+i()*.3,.8+i()*.2,.95),m(e,a.clone().multiply(p((i()-.5)*.58,.24+i()*.09,(i()-.5)*.38,i()*3,i()*3,i()*3)),[.4+i()*.1,.27+i()*.07,.13],0,.08)}}let C=[],w=(e,t,n,r)=>{let i=null;for(let a=0;a<=r;a++){let o=a/r,s=[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o-n*4*o*(1-o),e[2]+(t[2]-e[2])*o];i&&g(i,s,.006),a&&a<r&&a%2&&(_(.014,.014,.05,s[0],s[1]-.03,s[2],c5,0,.3,8),C.push([s[0],s[1]-.085,s[2]])),i=s}};for(let e of[-1,1])g([e*4.35,0,3.15],[e*4.35,3.2,3.15],.035,s5,2,.4),_(.26,.3,.08,e*4.35,.04,3.15,c5),w([e*2.28,2.98,1.12],[e*4.35,3.15,3.15],.3,14),w([e*2.28,2.98,-1.1],[e*4.35,3.15,3.15],.42,20);w([-4.35,3.15,3.15],[4.35,3.15,3.15],.55,38);for(let e=0;e<17;e++){let t=-2.2+e*.275;_(.014,.014,.04,t,2.405,2.335,c5,0,.3,8),C.push([t,2.355,2.335])}C.forEach(([e,t,n],r)=>m(new df(.036,12,10),p(e,t,n),[7.5,4.1,1.55],4));let T=new J(cb(s.map(e=>(e.deleteAttribute(`uv`),e))),Z({side:2,u:o,v:`attribute vec3 aC;attribute vec2 aK;varying vec3 vC;varying vec2 vK;`+n5.replace(`vU=uv;`,`vU=vec2(0.);vC=aC;vK=aK;`),f:r5+i5+`varying vec3 vC;varying vec2 vK;void main(){
     if(vK.x>3.5&&vK.x<4.5){gl_FragColor=vec4(brumer(vC*uVif,vM),1.);return;}
     vec3 Vm=normalize(vM-cameraPosition),N=normalize(vNl),Nm=normalize(vN);if(!gl_FrontFacing){N=-N;Nm=-Nm;}vec3 V=normalize(transpose(mat3(modelMatrixL))*Vm);float br=vK.y;vec3 c=vC;
     float sale=fbm(vL.xy*1.7+vL.z*2.3);
     if(vK.x>.5&&vK.x<1.2){ // la tôle : rouge en bas, crème en haut, des nervures et un peu de vécu
      float bas=smoothstep(1.150,1.144,vL.y)*step(vL.y,2.);c=mix(c,vec3(${o5}),bas*step(.3,c.g));bool cote=abs(N.x)>.6||N.z<-.6;if(cote){float f=fract(vL.y/.115)-.5;N.y+=-f*.55*smoothstep(.5,.36,abs(f));N=normalize(N);Nm=normalize(mat3(modelMatrixL)*N);c*=.86+.14*smoothstep(.5,.42,abs(f));}
      c*=.80+.30*sale;c=mix(c,vec3(.11,.085,.06),.55*smoothstep(1.0,.45,vL.y)*smoothstep(.35,.75,sale));c*=1.-.25*smoothstep(.55,.8,bruit(vec2(vL.x*9.+vL.z*9.,vL.y*.6)));}
     else if(vK.x>1.7&&vK.x<2.5){c*=.86+.18*bruit(vec2((vL.x+vL.z)*3.,vL.y*160.))+.10*sale;}
     else if(vK.x>2.7&&vK.x<3.5){vec2 t=(abs(N.x)>.5?vL.zy:vL.xy)/.15,f=fract(t);float j=smoothstep(.0,.05,f.x)*smoothstep(1.,.95,f.x)*smoothstep(0.,.05,f.y)*smoothstep(1.,.95,f.y);c=mix(vec3(.26,.24,.21),c*(.9+.14*h21(floor(t))),j);br*=j;}
     else if(vK.x>4.5&&vK.x<5.5){c*=.78+.5*bruit(vL.xy*90.+vL.z*70.);}
     else if(vK.x>5.5){c*=.62+.7*fbm(vec2((vL.x+vL.z)*4.,vL.y*3.)*vec2(3.,9.));}
     bool inox=vK.x>1.7&&vK.x<2.5;vec3 l=eclaire(vL,N),am=ciel(normalize(Nm+vec3(0.,.45,0.)))*(dedans(vL)?.6:2.6)+vec3(.030,.022,.040);
     if(dedans(vL))am+=vec3(.20,.13,.07)*uVif;else am+=vec3(1.,.5,.2)*.028*max(1.-vL.y*.2,0.)*uVif;
     if(inox)am=mix(am,vec3(dot(am,vec3(.33))),.75)*.8;if(!dedans(vL)&&vL.y<.62&&vL.z<1.0)am*=.35;
     float ao=1.;if(dedans(vL)){vec3 q=vec3(2.12-abs(vL.x),2.82-vL.y,vL.z+.97);if(abs(N.x)>.6)q.x=1.;if(abs(N.y)>.6)q.y=1.;if(abs(N.z)>.6)q.z=1.;ao=mix(.42,1.,smoothstep(-.05,.42,q.x))*mix(.6,1.,smoothstep(-.05,.35,q.y))*mix(.45,1.,smoothstep(-.05,.40,q.z));if(N.z>.6&&vL.z<-.9)ao*=mix(.45,1.,smoothstep(1.02,1.48,vL.y));if(N.y>.6)ao*=.8;}else if(vL.z>1.05&&vL.z<1.11&&vL.y<1.17)ao=mix(.38,1.,smoothstep(1.17,.86,vL.y));l*=ao;am*=ao;
     vec3 R=reflect(V,N),Rm=reflect(Vm,Nm);float fr=pow(1.-max(-dot(V,N),0.),4.);
     vec3 s=eclats(vL,R,inox?26.:14.+br*70.)*br*(inox?1.1:.35+fr);vec3 e=ciel(vec3(Rm.x,abs(Rm.y),Rm.z))*(dedans(vL)?.4:1.5)+(dedans(vL)?vec3(.42,.29,.17):vec3(.07,.05,.05)+vec3(1.,.55,.24)*.35*exp(-length(vL-vec3(0.,2.,2.))*.5))*uVif;
     if(inox)e=mix(e,vec3(dot(e,vec3(.33))),.6)*vec3(1.05,1.,.92);vec3 o=inox?c*(l*.27+am*.4)+c*e*.95*ao+s*.8:c*(l+am)+s*.55+e*br*(.03+.5*fr);
     if(vK.x>4.5&&vK.x<5.5)o+=c*vec3(1.,.6,.2)*.16*uVif;
     gl_FragColor=vec4(brumer(o,vM),1.);}`.replaceAll(`modelMatrixL`,`uTour`)}));T.material.uniforms.uTour={value:new ge().makeRotationY(n)},T.material.fragmentShader=T.material.fragmentShader.replace(`uniform float uVif;`,`uniform float uVif;uniform mat4 uTour;`),r.add(T);let E=(e,t,n,r,i,a=`900`,o=`"Archivo","Arial Black",Arial`)=>{e.font=`${a} ${i}px ${o}`;let s=e.measureText(t).width,c=Math.min(1,n/s);e.save(),e.translate(e.canvas.width/2,r),e.scale(c,1),e.fillText(t,0,0),e.restore()},D=(e,t,n,r={})=>new J(e,Z({u:{...o,t:{value:t}},v:n5,f:r5+i5+`uniform sampler2D t;`+n,...r})),O=D(new uf(4.2,.4).translate(0,.915,1.0525),rb(2048,195,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,E(e,`PARTENAIRES BIENVENUS`,t*.94,n*.54,150)}),`void main(){float a=texture2D(t,vU).a;if(a<.02)discard;vec3 N=normalize(vNl);vec3 c=vec3(.80,.72,.56)*(.8+.3*fbm(vL.xy*6.));vec3 l=eclaire(vL,N)+ciel(vec3(0.,.4,-1.))*1.2;gl_FragColor=vec4(brumer(c*l,vM),a);}`,{transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});r.add(O);let k=rb(700,994,(e,t,n)=>{e.fillStyle=`#101413`,e.fillRect(0,0,t,n);let r=m6(31);e.globalAlpha=.05;for(let i=0;i<60;i++)e.fillStyle=`#fff`,e.save(),e.translate(r()*t,r()*n),e.rotate(r()*3),e.fillRect(-160,-14,320,28),e.restore();e.globalAlpha=1,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#ffd23c`,E(e,`AU MENU`,t*.72,n*.13,120),e.strokeStyle=`#f4efe2`,e.lineWidth=7,e.lineCap=`round`,e.beginPath(),e.moveTo(t*.14,n*.225),e.lineTo(t*.86,n*.218),e.stroke(),e.fillStyle=`#f7f2e6`,E(e,`Une vidéo`,t*.8,n*.34,128,`800`),E(e,`Un live`,t*.8,n*.485,128,`800`),E(e,`Ta pub ici`,t*.8,n*.63,128,`800`),e.fillStyle=`#ff6a4d`,E(e,`Clique et`,t*.7,n*.8,88,`800`),E(e,`écris-moi`,t*.7,n*.895,88,`800`);let i=e.getImageData(0,0,t,n),a=i.data;for(let e=0;e<a.length;e+=4){let t=.72+r()*.36;a[e]*=t,a[e+1]*=t,a[e+2]*=t}e.putImageData(i,0,0)}),A=D(new uf(.93,1.32),k,`void main(){vec3 c=texture2D(t,vU).rgb;c=c*c;vec3 N=vec3(0.,.1,1.);vec3 p=vec3(2.42,vM.y,2.5);gl_FragColor=vec4(brumer(c*(eclaire(p,N)*1.25+.30*uVif+ciel(vec3(0.,.5,-1.))),vM),1.);}`);A.applyMatrix4(x.clone().multiply(p(0,.82,.1385,-.17))),r.add(A);let j=rb(1280,384,(e,t,n)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,n),e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.fillStyle=`#f00`,E(e,`FRITES`,t*.8,n*.535,300),e.font=`900 300px "Archivo","Arial Black",Arial`;let r=Math.min(1,t*.8/e.measureText(`FRITES`).width);e.save(),e.translate(t/2,n*.535),e.scale(r,1),e.strokeStyle=`rgba(255,255,0,1)`,e.lineWidth=9,e.strokeText(`FRITES`,0,0),e.restore()},{data:!0}),M=D(new uf(2.9,.87),j,`void main(){vec2 q=(vU-.5)*vec2(2.9,.87);vec2 d=vec2(1.45,.435)-abs(q);float bo=min(d.x,d.y);if(!gl_FrontFacing){gl_FragColor=vec4(brumer(vec3(.02),vM),1.);return;}
   vec3 x=texture2D(t,vU).rgb;vec3 c=vec3(.42,.018,.014)*(.65+.5*fbm(vL.xy*3.));vec3 l=vec3(.9,.55,.3)*.55*uVif+ciel(vec3(0.,.4,-1.));c*=l;c=mix(c,vec3(2.6,1.75,.74)*uVif,x.r*(1.-x.g));c=mix(c,vec3(3.8,2.9,1.6)*uVif,x.g);
   c=mix(c,vec3(.55,.38,.16)*l,smoothstep(.115,.105,bo));float hz=step(d.y,d.x);float s=hz>.5?q.x*sign(q.y):q.y*-sign(q.x)+3.;float i=floor(s/.116),f=fract(s/.116)-.5;vec2 o=vec2(f*.116,(hz>.5?d.y:d.x)-.055);float r=length(o);float on=step(.34,fract((i-floor(uT*5.))/3.))*.85+.15;
   if(max(abs(q.x)-1.40,abs(q.y)-.385)<.0&&bo<.11)c=mix(c,vec3(5.6,3.5,1.35)*on*uVif,smoothstep(.034,.026,r));c+=vec3(1.,.55,.2)*.22*on*exp(-r*r*900.)*step(bo,.12)*uVif;
   gl_FragColor=vec4(brumer(c,vM),1.);}`,{side:2});M.position.set(-.7,3.52,.46),M.rotation.x=-.05,r.add(M);let N=new uf(4.6,1,92,26),P=N.attributes.position;for(let e=0;e<P.count;e++){let t=P.getX(e),n=.5-P.getY(e),r=Math.min(n/.84,1),i=Math.max(0,(n-.84)/.16);P.setXYZ(e,t,2.84-.36*r-.07*Math.sin(r*Math.PI)*(.6+.4*Math.sin(t*1.36+1.57)**2)-i*.21,1.06+1.28*r+i*.015+i*.012*Math.sin(t*14))}N.computeVertexNormals();let L=new J(N,Z({side:2,u:o,v:n5,f:r5+i5+`void main(){float k=1.-vU.y,l=vU.x*4.6/.2875;if(k>.84){float c=abs(fract(l)-.5)*2.;if((k-.84)/.16>.50+.50*sqrt(max(1.-c*c,0.)))discard;}
    vec3 N=normalize(vNl);if(!gl_FrontFacing)N=-N;float r=step(.5,fract(l*.5));vec3 c=mix(vec3(.80,.73,.60),vec3(.60,.030,.026),r)*(.78+.34*fbm(vL.xz*5.))*(.93+.07*sin(vU.x*2600.));
    vec3 e=eclaire(vL,N)+eclaire(vL,-N)*.42+ciel(normalize(vN+vec3(0.,.6,0.)))*1.7;gl_FragColor=vec4(brumer(c*e,vM),1.);}`}));r.add(L);let R=`float pose(vec2 p){float a=1.;${[[-3.3,2.75,.3],[-2.98,.55,.5],[2.42,2.3,.52],[-4.35,3.15,.28],[4.35,3.15,.28]].map(([e,t,n])=>`a*=mix(1.,smoothstep(0.,1.,(length(p-vec2(${e.toFixed(2)},${t.toFixed(2)}))-${(n*.7).toFixed(2)})/${(n*1.1).toFixed(2)}),.78);`).join(``)}return a;}`,z=new J(new uf(12,10).rotateX(-Math.PI/2).translate(0,.022,0),Z({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,u:o,v:n5,f:r5+R+`void main(){vec2 d=abs(vL.xz)-vec2(1.9,.8);float a=smoothstep(1.1,-.3,length(max(d,0.))+min(max(d.x,d.y),0.));a=1.-(1.-a*.82)*pose(vL.xz);gl_FragColor=vec4(0.,0.,0.,a);}`}));z.renderOrder=1,r.add(z);let ee=new J(new nl(17,72).rotateX(-Math.PI/2).translate(0,.035,2),Z({transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,u:{...o,uTour:{value:new ge().makeRotationY(n)},t:{value:j}},v:n5,f:r5+i5+R+`uniform mat4 uTour;uniform sampler2D t;void main(){vec2 p=vM.xz;float b=1.-smoothstep(9.,16.5,length(vL.xz-vec2(0.,2.)));if(b<=0.)discard;vec2 d=fract(p/1.2);float n=fbm(p*.35);vec3 al=vec3(.105,.098,.098)*(.75+.35*n)*(.72+.28*step(.03,d.x)*step(.03,d.y))*(.8+.35*bruit(p*22.));
     float sous=smoothstep(-.1,.8,length(max(abs(vL.xz)-vec2(2.1,.95),0.)))*pose(vL.xz);vec3 c=al*eclaire(vL,vec3(0.,1.,0.))*1.9*sous;
     float fl=smoothstep(.46,.62,fbm(p*.16+4.))*.8+.2;vec3 V=normalize(vM-cameraPosition);vec3 Nn=normalize(vec3((bruit(p*3.)-.5)*.06*(1.-fl*.6),1.,(bruit(p*3.+9.)-.5)*.06*(1.-fl*.6)));vec3 Rm=reflect(V,Nn),Q=transpose(mat3(uTour))*Rm;float fr=.05+.9*pow(1.-max(-V.y,0.),4.);vec3 r=vec3(0.);
     if(Q.z<-.001)for(int i=0;i<6;i++){vec2 j=(vec2(h21(p*77.+float(i)),h21(p*31.+float(i)*5.))-.5);float k=(1.03-vL.z)/Q.z;if(k>0.){vec3 h=vL+Q*k;h.xy+=j*vec2(.05,.16)*k*.55;r+=vec3(1.15,.74,.38)*smoothstep(1.95,1.8,abs(h.x))*smoothstep(1.15,1.28,h.y)*smoothstep(2.4,2.25,h.y)*(.75+.25*sin(h.x*7.));r+=vec3(.42,.02,.015)*.35*step(abs(h.x),2.2)*step(.5,h.y)*step(h.y,1.15);}
       k=(2.33-vL.z)/Q.z;if(k>0.){vec3 h=vL+Q*k;h.xy+=j*vec2(.04,.14)*k*.55;r+=vec3(3.4,1.9,.75)*step(abs(h.x),2.3)*exp(-pow((h.y-2.36)/.05,2.))*(.5+.5*cos(h.x*22.85));}
       k=(.46-vL.z)/Q.z;if(k>0.){vec3 h=vL+Q*k;h.xy+=j*vec2(.05,.16)*k*.5;vec2 q=(h.xy-vec2(-.70,3.52))/vec2(2.9,.87)+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)r+=vec3(1.6,.9,.35)*texture2D(t,q).r+vec3(.3,.05,.03);}}
     c+=r/6.*fr*(.30+.9*fl)*uVif*sous;c*=b;float k=length(vM-cameraPosition);gl_FragColor=vec4(c*exp(-k*uBrume*.9),1.);}`}));ee.renderOrder=2,r.add(ee);let te=new J(new uf(2.6,4.2).translate(.25,2,0),Z({transparent:!0,depthWrite:!1,side:2,u:o,v:n5,f:r5+`void main(){vec2 p=vec2(vU.x-.40-.22*vU.y*vU.y,vU.y);float l=.045+.26*p.y;p.x+=(fbm(vec2(p.y*2.2-uT*.35,uT*.07))-.5)*.34*p.y;float d=1.-smoothstep(0.,l,abs(p.x));float n=fbm(vec2(p.x*7.,p.y*5.-uT*1.05)+fbm(vec2(p.x*4.,p.y*3.-uT*.5))*1.2);float a=d*smoothstep(.30,.74,n)*smoothstep(0.,.05,p.y)*smoothstep(1.,.35,p.y);vec3 c=ciel(vec3(0.,.35,-1.))*1.3+vec3(1.,.56,.26)*(.10+.42*exp(-p.y*3.2))*uVif;gl_FragColor=vec4(brumer(c,vM),a*.55);}`}));te.position.set(1.02,3.86,-.62),te.renderOrder=3,r.add(te),r.add(ib([...C.map(e=>({p:e,c:[.62,.33,.12],r:.55})),{p:[-.7,3.52,.7],c:[.55,.3,.13],r:5.5},{p:[0,1.9,1.3],c:[.36,.21,.1],r:7},{p:[1.62,4.4,.6],c:[.28,.17,.06],r:3.4},{p:[0,3,1.5],c:[.1,.058,.024],r:22}]));let ne=new J(new tl(6.6,4.9,4.6).translate(0,2.45,.9),new oo);return ne.visible=!1,r.add(ne),r.updateMatrixWorld(!0),r.userData={uVif:a,zone:ne},r}var f5={"basket-dedans":[0,5.62,8.02,10.36,12.3,13.7,14.58,15.55,22.98],"minuit-dedans":[0,3.2,5.62,7.52,10.56,13.42,15.3,17.02,20.72]};function p5({leger:e}){let t=new Map,n=e=>(e.colorSpace=``,e.minFilter=e.magFilter=ll,e.generateMipmaps=!1,e);function r(e){let r=innerWidth<innerHeight,i=e+(r?`-haut`:``);if(t.has(i))return t.get(i);let a=document.createElement(`video`);a.muted=a.playsInline=!0,a.setAttribute(`muted`,``),a.setAttribute(`playsinline`,``),a.preload=`auto`;let o={nom:e,v:a,ratio:r?9/16:16/9,tex:n(new pc(a)),fixe:n(new hm().load(`./media/${i}.webp`)),saut:0};return t.set(i,o),fetch(`./media/${i}.mp4`).then(e=>{if(!e.ok)throw Error(i);return e.blob()}).then(e=>{t.has(i)&&(o.url=URL.createObjectURL(e),a.src=o.url,a.load())}).catch(()=>{o.rate=!0}),o}return{prendre:r,films:t,suivre(e,t){let n=e.v,r=performance.now();if(n.readyState<2)return!1;if(n.paused)return r-e.saut>400&&(e.saut=r,n.currentTime=t,n.play().catch(()=>{})),!n.paused;let i=n.currentTime-t;if(Math.abs(i)>.28)r-e.saut>900&&(e.saut=r,n.playbackRate=1,n.currentTime=t+.05);else{let e=Math.abs(i)<.035?1:i>0?.94:1.06;n.playbackRate!==e&&(n.playbackRate=e)}return!0},arreter(){for(let e of t.values())e.v.paused||e.v.pause()},garder(e){for(let[n,r]of t)e.includes(r.nom)||(t.delete(n),r.v.pause(),r.v.removeAttribute(`src`),r.v.load(),r.url&&URL.revokeObjectURL(r.url),r.tex.dispose(),r.fixe.dispose());e.forEach(r)}}}var Q=(e,t,n)=>[e-160,t,n-1040],m5={x:101,z:86,tourne:Math.PI/4},h5=(e,t,n)=>[+(m5.x+(e+n)*Math.SQRT1_2).toFixed(2),t,+(m5.z+(n-e)*Math.SQRT1_2).toFixed(2)],$=[{nom:`depart`,duree:15.4,voix:3.6,enchaine:!0,fondu:[.25,.25],pause:[0,0],chocs:[[1.3,.25],[1.78,.3],[2.26,.4],[2.72,.7],[5.8,.22]],calme:12.8,debut:1.15,elan:[[0,[13,69.5,156],[0,19,-58],44],1.2],cles:[[1.15,[12,66,150],[0,20,-62],44],[2,[8,52,126],[0,26,-75],44],[2.8,[3.5,38,99],[0,31,-90],42],[3.3,[1,29.5,82.5],[-.3,31,-75],40],[3.7,[-.2,23.6,67],[-.6,27,-50],38],[4.1,[-.5,22.5,54],[-1,12,-10],42],[4.55,[-1,13.6,37],[-1.2,4,0],46],[5.1,[-1.9,4.2,14.5],[-.5,.8,0],44],[5.6,[-1.75,.92,3.7],[0,.42,0],44],[5.95,[-1.45,.72,2.2],[.35,.55,-.9],46],[6.6,[-.3,1.15,-1],[3,1.9,-8],54],[7.3,[4,2.4,-6.5],[18,4,-12],60],[8.1,[15,4.2,-9],[27,6.5,4],62],[8.9,[22.5,5.6,4],[16,8,24],62],[9.6,[15,6.8,16.5],[-6,13,14],60],[10.4,[2,8.2,17],[-9,30,-60],56],[11.4,[-2.5,10,9],[0,40.5,-95],52],[12.8,[-1.5,14,-3],[0,42,-95],52],[14.2,[2,26,-25],[4,46,-95],56],[15.4,[5.5,41,-51],[7.2,48.5,-110],60]]},{nom:`projectxi`,duree:25.5,debut:3.9,voix:1,enchaine:!0,fondu:[.5,1.2],pause:[.17,.15],chocs:[[4.8,.8],[20.4,1]],cles:[[3.9,[5.5,41,-51],[7.2,48.5,-110],60],[4.78,[7.2,48,-92],[7.2,48.6,-130],68],[6.4,[6,74,-165],[0,52,-320],62],[8.8,[3,88,-290],[0,18,-470],60],[11,[0,34,-430],[0,15,-560],67],[12.8,[0,13,-590],[0,17,-700],72],[14.6,[-4,27,-735],[-60,44,-850],64],[16.8,[-80,66,-868],[-150,30,-985],58],[19,[-128,64,-930],[-158,12,-1036],56],[20.9,[-140,60,-950],[-160,8,-1046],56],[22.3,[-150,51,-975],[-161,9,-1062],60],[23.4,[-157,39,-994],[-161,14,-1080],60],[25.5,Q(-4,8,19),[-160,22.5,-1092],52]]},{nom:`modes`,duree:46.5,voix:0,pause:[.17,.13],coupe:27.6,chocs:[[6.6,.55],[7.8,.3],[8.4,.35],[9,.35],[9.6,.3],[9.9,.25],[10.2,.3],[10.5,.25],[10.8,.3],[11.1,.3],[11.4,.7],[16.1,.5],[18,.5],[27.15,.6],[41.4,1]],cles:[[0,Q(-4,8,19),Q(0,22.5,-52),52],[2.3,Q(-27,13,23),Q(12,9,-8),58],[4.9,Q(-52,13.5,11),Q(-10,6,0),60],[6.9,Q(-50,11,10),Q(-10,6,0),58],[8.5,Q(-33,8.5,10),Q(-4,6.5,-2),60],[9.8,Q(-15,7,.6),Q(20,6.5,2),60],[11.2,Q(6,6.6,8.6),Q(32,6,0),58],[12.6,Q(11.5,6.2,6.4),Q(32,6.6,0),52],[16.2,Q(13,6.4,-3),Q(32,6.6,0),50],[17.6,Q(9,26,21),Q(3,2,0),56],[19.2,Q(4,45,35),Q(0,0,1),56],[22.9,Q(-5,41,33),Q(1,0,0),55],[24.5,Q(-2,17,6),Q(0,15,-50),54],[27.6,Q(0,12.5,-9),Q(0,17,-50),50]],suite:[[27.6,Q(0,1.7,71.4),Q(0,1.6,41),56],[30.4,Q(.05,1.7,69.6),Q(0,1.55,41),56],[32.4,Q(-.45,1.5,65.9),Q(1.55,.8,62.3),50],[33.9,Q(-.25,1.65,62),Q(.1,1.5,48),56],[36.4,Q(0,1.7,53.2),Q(0,1.6,40),60],[38.6,Q(0,1.72,47.6),Q(0,1.9,20),60],[40.6,Q(0,1.8,43.4),Q(0,2.6,10),60],[41.6,Q(0,2.1,39.2),Q(0,7,-10),68],[43.4,Q(-.6,3.6,28),Q(0,15,-40),64],[46.5,Q(-2,4.6,17),Q(0,20.5,-52),55]]},{nom:`basket`,calme:38,duree:39.5,voix:.5,enchaine:!0,fondu:[.05,.5],pause:[.15,.13],chocs:[[.35,.5],[16.1,1],[27,.9],[36.15,.5]],cles:[[0,Q(-2,4.6,17),Q(0,20.5,-52),55],[2.8,Q(-7,9,5),Q(50,15,-8),56],[9,Q(-6,11,3),Q(52,17,-8),50],[15.6,Q(0,13.5,0),Q(54,17,-8),53],[16.6,Q(0,13.6,0),Q(54,17,-8),54],[22.2,Q(-6,14,0),Q(54,16,-7),47],[26.6,Q(6,24,-3),Q(70,28,-22),56],[28.8,[-92,70,-1070],[20,34,-1130],60],[31,[20,66,-1130],[160,26,-1195],60],[33.3,[185,40,-1204],[270,6,-1226],60],[34.9,[263,11,-1228],[280,3.2,-1227.6],64],[35.8,[279,4.3,-1227.9],[280.6,2.4,-1227.5],70],[36.15,[280,3.05,-1227.6],[280.7,1.6,-1228.2],72],[36.7,[280.8,1.35,-1229.4],[281.4,2,-1240],66],[38,[283.6,1.9,-1240.4],[282,6.4,-1262],56],[39.5,[283,8.3,-1258.4],[283,8.5,-1262],62]]},{nom:`panier`,duree:31,voix:1.2,plein:[`basket-dedans`,29.2],pause:[.15,.13],coupe:15,chocs:[[.02,.8],[5.62,.3],[12.62,.6],[14.58,.4],[20.15,.25],[22.98,1]],coeur:[16.2,17.25,18.2,19.05,19.8,20.5,21.15,21.75,22.3].map(e=>[e,.1]),cles:[[0,[283,8.3,-1258.4],[283,8.5,-1262],62],[.5,[283,8.5,-1260.8],[283,8.5,-1262],66],[15,[283,8.5,-1260.8],[283,8.5,-1262],66]],suite:[[15,[285.4,1.3,-1235],[280.6,4.6,-1262],58],[31,[283.4,1.7,-1239.4],[280.4,5.6,-1262],56]]},{nom:`minuitpile`,calme:13.4,duree:15.6,voix:1.2,enchaine:!0,fondu:[.05,.35],pause:[.17,.12],chocs:[[13.2,.6]],cles:[...((e,t)=>t.map(([t,...n])=>[+(t*e).toFixed(3),...n]))(14/11.5,[[0,[283.4,1.7,-1239.4],[280.4,5.6,-1262],56],[1.8,[285,5,-1238],[310,20,-1225],60],[3.4,[312,32,-1214],[400,36,-1140],62],[5.6,[400,58,-1130],[540,34,-1030],60],[8.2,[500,44,-1026],[592,27,-1e3],56],[11.5,[548,7.2,-987],[600,24,-1e3],60]]),[15.6,[587,2.3,-1e3],[600,2.3,-1e3],72]]},{nom:`cache`,duree:29.4,voix:1.2,plein:[`minuit-dedans`,27.6],pause:[.17,.12],coupe:14,chocs:[[8.72,.2],[26.6,1]],coeur:[21.3,22.15,22.95,23.7,24.4,25.05,25.65,26.2].map(e=>[e,.1]),cles:[[0,[587,2.3,-1e3],[600,2.3,-1e3],72],[.5,[588,2.3,-1e3],[600,2.3,-1e3],72],[14,[588,2.3,-1e3],[600,2.3,-1e3],72]],suite:[[14,[538,6.4,-983],[600,23,-1e3],58],[29.4,[545,7.5,-986],[600,25.5,-1e3],60]]},{nom:`chaseme`,duree:21,voix:1,enchaine:!0,fondu:[.8,1.6],pause:[.17,.12],chocs:[],cles:[[0,[545,7.5,-986],[600,25.5,-1e3],60],[2.6,[562,24,-952],[610,28,-870],60],[5.6,[606,44,-880],[642,16,-760],62],[8.8,[639,18,-770],[641,9,-660],64],[12.6,[640,6,-660],[641,5,-570],62],[16.8,[645,3,-566],[668,4.5,-530],58],[21,[662.5,1.75,-534.5],[696,6.8,-517.5],56]]},{nom:`moi`,calme:29,duree:35.4,voix:4.6,enchaine:!0,fondu:[1,2],pause:[.17,.1],chocs:[],cles:[[0,[662.5,1.75,-534.5],[696,6.8,-517.5],56],[1.5,[660,20,-512],[640,38,-400],62],[3.1,[610,58,-400],[520,54,-230],62],[4.9,[530,70,-190],[470,54,-110],60],[6.6,[462,60,-100],[441,47.6,-165],54],[8.4,[441.6,48.2,-145],[440,46.6,-172],48],[9.8,[440.4,46.5,-170.8],[440,46.05,-173.2],54],[13.5,[441,46.32,-170.75],[439.75,45.75,-173.1],54],[17.5,[440.75,46.2,-171.2],[439.8,45.75,-173.2],50],[21,[440.3,46,-172],[440,45.8,-173.5],44],[24.4,[440.08,45.86,-172.55],[440,45.8,-173.5],38],[27.4,[440.2,46.1,-171.7],[440.1,45.88,-173.4],48],[30.4,[440.3,46.4,-170.4],[440.05,46.1,-173.4],54],[35.4,[440.4,46.9,-164.6],[440,46.6,-174],56]]},{nom:`partenaires`,duree:24.6,voix:4.6,pause:[.17,.12],chocs:[],cles:[[0,[440.4,46.9,-164.6],[440,46.6,-174],56],[2.3,[434,53,-144],[408,49,-178],60],[4.2,[398,66,-106],[230,34,-20],62],[6.1,[304,63,-8],[96,10,62],60],[7.8,[212,40,74],[96,4,82],57],[9.3,[146,15,118],[98,1,88],54],[11,h5(1.2,2.7,13),h5(-.4,2.2,0),50],[13.6,h5(-1.7,1.9,5.4),h5(-.1,1.5,.6),46],[16.4,h5(-.4,1.68,4),h5(.5,1.42,.9),44],[19.2,h5(1.5,1.42,6),h5(1.9,1.05,2.2),44],[21.6,h5(.8,1.7,9.4),h5(.7,1.9,1),45],[24.6,h5(-.2,1.85,11.6),h5(.45,2.45,0),45]]},{nom:`fin`,duree:26,voix:1.2,pause:[.2,.06],chocs:[[17.4,.9]],cles:[[0,h5(-.2,1.85,11.6),h5(.45,2.45,0),45],[2.6,h5(5,6,18),h5(0,6,0),52],[6.4,[150,34,128],[60,22,20],60],[11,[170,82,178],[40,40,-40],60],[16,[122,112,206],[26,48,-90],57],[20.6,[58,96,172],[8,50,-95],54],[26,[6,58,112],[0,47,-95],48]]}],g5=[[.9,[440.4,46.9,-164.6],[440,46.6,-174],56],[6.4,[436,56,-136],[425,46,-190],58],[11.4,[372,100,-30],[260,44,-330],58],[17,[215,122,96],[90,58,-230],56],[21,[92,104,142],[16,52,-200],54],[26,[6,58,112],[0,47,-95],48]],_5=e=>$.findIndex(t=>t.nom===e);function e7(e,t,n,r){let i=e.map(t),a=e.map(e=>e[0]),o=i.length,s=(e,t,n,r)=>n.clone().sub(e).multiplyScalar(1/(r-t)),c=i.map((e,c)=>c&&c<o-1?s(i[c-1],a[c-1],i[c+1],a[c+1]):!c&&n?s(t(n.c),a[0]-n.d,i[1],a[1]):c&&r?s(i[c-1],a[c-1],t(r.c),a[c]+r.d):e.clone().multiplyScalar(0));return(e,t)=>{e=g6(e,a[0],a[o-1]);let n=0;for(;n<o-2&&e>a[n+1];)n++;let r=a[n+1]-a[n],s=(e-a[n])/r,l=s*s,u=l*s;return t.copy(i[n]).multiplyScalar(2*u-3*l+1).addScaledVector(c[n],(u-2*l+s)*r).addScaledVector(i[n+1],3*l-2*u).addScaledVector(c[n+1],(u-l)*r)}}$.forEach((e,t)=>{e.debut??=0;let n=$[t-1],r=$[t+1],i=n?.suite||n?.cles,a=n?.enchaine?{c:i[i.length-2],d:n.duree-i[i.length-2][0]}:e.elan&&{c:e.elan[0],d:e.elan[1]},o=e.enchaine&&{c:r.cles[1],d:r.cles[1][0]-(r.debut||0)},s=t=>{let n=e7(e.cles,t,a,e.suite?null:o);if(!e.suite)return n;let r=e7(e.suite,t);return(t,i)=>(t<e.coupe?n:r)(t,i)};e.pos=s(e=>new I(...e[1])),e.dir=s(e=>new I(...e[2]).sub(new I(...e[1])).normalize()),e.fov=s(e=>new I(e[3],0,0))});var t7=e7([[4.4,[-1.3,15,38]],[4.8,[-1.6,6.8,20]],[5.2,[-1.1,2.3,8.4]],[5.55,[-.42,.6,2.1]],[5.8,[0,.37,0]],[6.1,[.62,.66,-2.1]],[6.7,[2.3,1.75,-5.4]],[7.4,[7.2,3,-9]],[8.2,[17.5,4.3,-7]]],e=>new I(...e[1])),n7=5.8,r7=(e,t)=>t7(e,t),i7=(e,t,n,r)=>{for(let i=n;i<=r;i+=.06)e.push(t(i,new I));return e},a7=e=>e.nom===`partenaires`||e.nom===`fin`,o7=()=>$.filter(a7).reduce((e,t)=>i7(e,t.pos,t.debut,t.duree),[]),s7=e=>document.querySelector(e),c7=document.documentElement,l7=matchMedia(`(pointer:coarse)`).matches||innerWidth<700,u7=matchMedia(`(prefers-reduced-motion: reduce)`).matches;async function d7({reprise:e}={}){let t=new f6({antialias:!1,powerPreference:`high-performance`});t.toneMapping=0,await Promise.race([document.fonts.load(`900 30px Archivo`).then(()=>document.fonts.load(`800 30px Archivo`)),new Promise(e=>setTimeout(e,2500))]);let n=new hn,r=new uh(50,1,.05,6e3),i=sb(t,{leger:l7}),a=$.map(e=>document.getElementById(e.nom)),o=a.map(e=>[...e.querySelectorAll(`.voix p`)].map(e=>({de:+e.dataset.de,a:+e.dataset.a,texte:e.textContent}))),s=mx({etapes:$,phrases:Object.fromEntries($.map((e,t)=>[e.nom,o[t]]))}),c=_5(e),l=_5(location.hash.slice(1)),u=Math.max(0,c>=0?c:l);u7||s.charger($[u].nom);let d=!1,f=0,p=0,m=0,h=()=>{},g=()=>{p||=performance.now(),s.marche||(s.reveiller(),h())};for(let e of[`pointerdown`,`pointerup`,`touchend`,`mousedown`,`click`,`keydown`])addEventListener(e,g,{capture:!0,passive:!0});let _=[],v=e=>{let t=document.createElement(`video`);t.src=e,t.muted=t.loop=t.playsInline=!0,t.setAttribute(`playsinline`,``),t.preload=`auto`,_.push(t);let n=new pc(t);return n.colorSpace=``,n},y=async e=>{let t=new Image;return t.src=e,await t.decode(),t},[b,x,S,C,w,T]=await Promise.all([`7-aout`,`7-aout-accueil`,`maintenant`,`minuit-zones`,`minuit-titre`,`px-carriere`].map(e=>y(`./media/${e}.webp`))),E=e=>{let t=new ue(e);return t.colorSpace=``,t.anisotropy=4,t.generateMipmaps=!0,t.minFilter=hl,t.needsUpdate=!0,t},D=u8({x:0,z:0,intro:!0,leger:l7}),O=u8({x:-160,z:-1040,leger:l7,video:v(`./media/projectxi-but.mp4`)}),k=ix({x:280,z:-1240,video:v(`./media/basket.mp4`)}),A=ax({x:600,z:-1e3,zones:E(C),titre:E(w)}),j=ox({x:690,z:-520}),M=sx({x:440,z:-169,avant:b,avant2:x,apres:S}),N=[O.userData.ecran.value,v(`./media/px-interview.mp4`),v(`./media/px-entree.mp4`)],L=t5({carriere:E(T)});O.add(L);let R=function(){let e={uPh:{value:0},uAm:{value:1},uCl:{value:1}},t=new J(cx(),Z({side:2,u:e,v:`attribute float aW,aK;uniform float uPh,uAm;varying vec3 vM;varying float vK;void main(){vec3 p=position;float ph=uPh,am=uAm;${lx}vK=aK;vec4 w=modelMatrix*vec4(p,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:ux}));return t.frustumCulled=!1,t.userData=e,t}(),z=function(e){let t=cx(),n=new mh;n.index=t.index;for(let e in t.attributes)n.setAttribute(e,t.attributes[e]);let r=m6(5),i=new Float32Array(e*4);for(let t=0;t<e;t++){let e=Math.ceil(t/2),n=t%2?1:-1;i.set([n*e*2.1+(r()-.5)*1.4,(r()-.5)*1.8,e*1.7+(r()-.5)*1.2,r()*6.3],t*4)}n.setAttribute(`aA`,new ls(i,4)),n.instanceCount=e;let a=new J(n,Z({side:2,u:{uCl:{value:.4}},v:`attribute float aW,aK;attribute vec4 aA;uniform float uT;varying vec3 vM;varying float vK;void main(){vec3 p=position;float ph=uT*(12.+sin(aA.w)*2.)+aA.w,am=.55+.45*step(-.35,sin(uT*1.1+aA.w));${lx}vK=aK;p=p*2.6+aA.xyz+vec3(sin(uT*.8+aA.w)*.5,sin(uT*1.1+aA.w*2.)*.4,sin(uT*.6+aA.w*3.)*.6);vec4 w=modelMatrix*vec4(p,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:ux}));return a.frustumCulled=!1,a}(l7?11:19),ee=t8(function(){let e=[];for(let t of $)!t.plein&&!a7(t)&&i7(e,t.pos,t.debut,t.duree);return i7(e,e7(g5,e=>new I(...e[1]),{c:$[_5(`moi`)].cles.at(-2),d:5}),.9,26)}(),{leger:l7,passage:o7(),calme:[m5.x,m5.z]}),te=d5(m5),ne=function(e){let t=m6(31),n=new mh,r=new Float32Array(e*4);for(let n=0;n<e*4;n++)r[n]=t();n.setAttribute(`position`,new gi([0,-1,0,0,1,0,1,-1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]),n.setAttribute(`aG`,new ls(r,4)),n.instanceCount=e;let i={uVit:{value:new I},uTaille:{value:new P(1,1)}},a=new J(n,Z({transparent:!0,depthWrite:!1,blending:2,side:2,u:i,v:`attribute vec4 aG;uniform vec3 uVit;uniform vec2 uTaille;uniform float uT;varying float vA,vL;
    void main(){float v=length(uVit);vec3 B=vec3(54.,40.,54.),p=mod(aG.xyz*B-cameraPosition+vec3(sin(uT*.6+aG.w*30.),cos(uT*.5+aG.w*50.),0.)*.8,B)-B*.5;float r=length(p.xz)/27.;p+=cameraPosition;
     vec4 a=projectionMatrix*viewMatrix*vec4(p,1.),b=projectionMatrix*viewMatrix*vec4(p-uVit*(.012+.022*aG.w),1.);vL=position.x;
     vA=smoothstep(16.,78.,v)*smoothstep(1.,.6,r)*smoothstep(3.,9.,a.w)*(.35+.65*aG.w);if(a.w<.4||b.w<.4||vA<.003){gl_Position=vec4(2.,2.,2.,1.);return;}
     vec2 d=(b.xy/b.w-a.xy/a.w)*uTaille;d/=max(length(d),1e-4);vec4 q=mix(a,b,position.x);q.xy+=vec2(-d.y,d.x)*position.y*(.6+9./max(q.w,4.))/uTaille*q.w;gl_Position=q;}`,f:`varying float vA,vL;void main(){float k=sin(vL*3.1416);gl_FragColor=vec4((vec3(.62,.70,1.)+ciel(vec3(0.,.12,-1.)))*vA*k*.62,1.);}`}));return a.frustumCulled=!1,a.renderOrder=5,a.userData=i,a}(l7?90:190),B=function(){let e=new on,t={value:0},n={value:1},r=new J(new df(.11,40,28),Z({u:{uLueur:t,uCl:n},v:`varying vec3 vM,vN,vO;void main(){vO=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vM=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f:`varying vec3 vM,vN,vO;uniform float uLueur,uCl;void main(){vec3 N=normalize(vN),V=normalize(vM-cameraPosition),o=normalize(vO);const float a=.5257311,b=.8506508;float d[6];d[0]=abs(dot(o,vec3(0.,a,b)));d[1]=abs(dot(o,vec3(0.,-a,b)));d[2]=abs(dot(o,vec3(a,b,0.)));d[3]=abs(dot(o,vec3(-a,b,0.)));d[4]=abs(dot(o,vec3(b,0.,a)));d[5]=abs(dot(o,vec3(-b,0.,a)));float x=0.,y=0.;for(int i=0;i<6;i++){if(d[i]>x){y=x;x=d[i];}else if(d[i]>y)y=d[i];}
     float e=fwidth(x)+.004,s=fwidth(x-y)+.004;vec3 c=mix(vec3(.80,.78,.74),vec3(.025,.026,.034),smoothstep(.925-e,.925+e,x));c*=mix(.35,1.,smoothstep(.006,.014+s,x-y));
     vec3 l=ciel(normalize(N+vec3(0.,.5,0.)))*2.2+vec3(1.,.74,.46)*(.10+.85*max(dot(N,normalize(vec3(-.25,.75,-.6))),0.)+.25*max(N.y,0.))*uCl;c*=l;vec3 R=reflect(V,N);c+=vec3(1.,.8,.55)*pow(max(dot(R,normalize(vec3(0.,.45,-1.))),0.),30.)*.6*uCl;gl_FragColor=vec4(brumer(c+uLueur*vec3(5.,4.4,3.),vM),1.);}`}));e.add(r);let i=new J(new uf(2,2),Z({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,u:{uLueur:t},v:`varying vec2 vU;uniform float uLueur;void main(){vU=position.xy;vec4 e=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);e.xy+=position.xy*(.4+uLueur*4.2);gl_Position=projectionMatrix*e;}`,f:`varying vec2 vU;uniform float uLueur;void main(){float d=length(vU);if(d>1.||uLueur<=.001)discard;gl_FragColor=vec4(vec3(1.,.86,.60)*(exp(-d*d*60.)*5.+pow(1.-d,3.)*.55)*uLueur,1.);}`}));i.frustumCulled=r.frustumCulled=!1,i.renderOrder=5,e.add(i);let a=new J(new uf(.9,.9).rotateX(-Math.PI/2),new np({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float k;void main(){gl_FragColor=vec4(0.,0.,0.,k*exp(-dot(v,v)*9.));}`}));return a.position.y=.035,e.userData={uLueur:t,uCl:n,balle:r,ombre:a},e}(),V=p5({leger:l7});n.add(B,function(){let e=new J(new df(3800,48,32),Z({side:1,depthWrite:!1,v:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,f:`varying vec3 vD;
    void main(){vec3 d=normalize(vD);vec3 c=ciel(d);
     // Étoiles
     vec2 q=vec2(atan(d.x,d.z),asin(clamp(d.y,-1.,1.)))*vec2(110.,130.);vec2 i=floor(q),f=fract(q)-.5;float k=h21(i);
     float e=step(.965,k)*smoothstep(.16,.0,length(f-(vec2(h21(i+7.),h21(i+3.))-.5)*.6))*(.55+.45*sin(uT*2.+k*400.));
     c+=vec3(.8,.85,1.)*e*(k-.965)*36.*smoothstep(.05,.35,d.y)*(1.-uAube)*(1.-uSoir*.65);
     // Nuages en bancs, éclairés par en dessous
     if(d.y>.005){vec2 p=d.xz/(d.y+.16)*1.15+vec2(uT*.004,0.);float n=fbm(p*vec2(1.,2.3)),n2=fbm(p*vec2(1.,2.3)+vec2(.10,-.22));
      float a=smoothstep(.47,.80,n)*smoothstep(.0,.13,d.y)*.85;float bord=clamp((n-n2)*3.+.45,0.,1.);
      float s=.5+.5*dot(normalize(d.xz),vec2(0.,-1.));
      vec3 nu=vec3(.020,.018,.048),so=mix(vec3(.050,.022,.090),vec3(1.05,.26,.22),bord*(.15+.85*s*s)*exp(-d.y*1.9)),au=mix(vec3(.13,.11,.24),vec3(1.25,.50,.36),bord*(.25+.75*s));
      c=mix(c,mix(mix(nu,so,uSoir),au,uAube),a);}
     // Le soleil du matin, tout au bout
     float so=max(dot(d,normalize(vec3(.10,.050,-1.))),0.);c+=uAube*(vec3(7.,4.2,1.7)*smoothstep(.99955,.9998,so)+vec3(1.4,.75,.30)*pow(so,220.)+vec3(.5,.22,.10)*pow(so,14.));
     gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-10,e}(),ee,D,O,k,A,j,M,te,R,z,ne);let re=(e,t)=>{let n=e-t;return n<0?0:n<.06?1:n<.13?.15:n<.19?.8:n<.24?.4:1},H=(e,t,n)=>e<t?0:Math.exp(-(e-t)*n),ie=O.userData.uTeinte.value.clone(),ae=new I(1.5,.1,.07),oe=0,se=0,ce=!1,le=new I,de=new I,fe=new I,pe=new I,me=new I(0,1,0),he=new I,_e=new I,et={px:0,py:0,sx:0,sy:0,roulis:0,vit:0,tr:0},tt={depart:.25,projectxi:.5,modes:.35,basket:.16,panier:.16,minuitpile:.5,cache:.5,chaseme:.22,moi:.035,partenaires:.16,fin:.6},nt=new I,U=0,W=0,G=!0,rt=0,it=0,at=0,ot=1,st=1,ct=1.6,lt=()=>Math.min(devicePixelRatio||1,ct,Math.sqrt((l7?1e6:175e4)/(innerWidth*innerHeight))),K=lt();function ut(){K=Math.min(K,lt()),ot=innerWidth,st=innerHeight,t.setPixelRatio(K),t.setSize(ot,st,!1),i.taille(t.domElement.width,t.domElement.height),ib.uH.value=t.domElement.height,ne.userData.uTaille.value.set(ot/2,st/2)}let dt=new I,ft=new I,q=new I,pt=new I,mt=new ge,ht=new F,gt=new I(-128,63,-932),_t=s7(`#soustitre`),en=null,tn=e=>a.forEach((t,n)=>{t.classList.toggle(`ici`,n===e),t.inert=n!==e}),nn=()=>$[U].nom,rn=0,an=null,sn=0,cn=$.length-1,ln=()=>!G&&U===cn;function un(){G=!1,at=rt,sn=performance.now(),s.arrivee(),s.preparer($[U+1]?.nom),c7.classList.remove(`vol`),history.replaceState({etape:nn()},``,location.pathname),U===cn?(tn(-1),c7.classList.add(`final`),scrollTo(0,0),dispatchEvent(new Event(`accueil`))):tn(U);let e=U===cn?s7(`#accueil h2`):a[U].querySelector(`h1,h2`);e.tabIndex=-1,lr&&e.focus({preventScroll:!0})}function dn(){h(),nr=W,u7||V.garder($.slice(U,U+3).filter(e=>e.plein).map(e=>e.plein[0])),nn()===`modes`&&W<2&&(N[1].image.currentTime=4,N[2].image.currentTime=1)}function fn(){G=!0,c7.classList.toggle(`vol`,!d),c7.classList.toggle(`attend`,d),c7.classList.remove(`final`),gr(!1),tn(-1),dn()}function pn(e,t){d=!1,c7.classList.remove(`attend`,`final`),an===null&&(rn=0),an={n:e,s:t},_t.classList.remove(`dit`),en=null,tn(-1)}let mn=(e,t=5)=>[e,Math.max($[e].debut,$[e].duree-t)];function gn(e){(e=g6(e,0,$.length-1))===U+1&&!G&&!u7&&an===null?(U=e,W=$[e].debut,fn()):pn(e,$[e].debut)}let _n=()=>an===null&&(U<cn||G&&W<$[cn].duree-3);function er(){(_n()||an!==null&&an.n<cn)&&pn(cn,$[cn].duree)}h=()=>{let e={projectxi:[0],modes:[0,2,3],basket:[0,1,3],panier:[1],minuitpile:[1]}[nn()]||[];_.forEach((t,n)=>e.includes(n)?t.paused&&t.play().catch(()=>{}):t.pause())};function tr(){let e=G&&!d&&an===null&&o[U].find(e=>W>=e.de&&W<e.a)||null;e!==en&&(en=e,e?(_t.textContent=e.texte,_t.classList.add(`dit`)):_t.classList.remove(`dit`))}let nr=0,rr=0,ir=0,ar=0,or=0,sr=0,cr=0,lr=!1;function ur(e){if(an!==null){if(rn+=e,sr=Math.max(sr,X(rn,0,.45)),rn>.55){U=an.n,W=u7?$[U].calme??$[U].duree:an.s;let e=u7||an.s>=$[U].duree;an=null,et.roulis=0,it=0,fe.copy($[U].pos(W,he)),e?(dn(),un()):fn()}}else sr=Math.max(0,sr-e*1.8);c7.classList.toggle(`entend`,s.marche),d&&an===null&&function(){let e=performance.now(),t=(e-f)/1e3,n=p>f,r=t>3.6;(s.possible?s.marche&&s.pret(nn())&&(r||n)||p&&(r||n)&&e-Math.max(p,f)>2500:r)?(d=!1,c7.classList.remove(`attend`),c7.classList.add(`vol`),h()):s.possible&&!s.pret(nn())&&s.charger(nn())}(),m=Math.max(0,Math.min(1,m+(d?e*4:-e*1.6))),c7.classList.toggle(`apasser`,_n());let t=d?null:s.suivre({e:nn(),t:W,vol:G,rideau:an!==null});if(G&&!d&&an===null){W+=t===null?e:g6(e+(t-W-e)*Math.min(1,e*5),0,e*3);let n=$[U];W>=n.duree&&(n.enchaine?(W=$[++U].debut+(W-n.duree),dn()):(W=n.duree,un()))}fr(e),tr(),function(){if(G)for(let[e,t]of[...$[U].chocs,...$[U].coeur||[]])nr<e&&W>=e&&s.vibrer(t);nr=W}(),!G&&k.visible&&k.userData.rebond&&nn()===`panier`&&s.rebond(),!G&&A.visible&&A.userData.sonne&&nn()===`cache`&&s.cloche(.5)}function dr(e){requestAnimationFrame(dr);let t=Math.min(.05,(e-rr)/1e3||.016),n=e-rr;if(rr=e,!(window.__fige||ln()&&scrollY>innerHeight)&&(rt+=t,ur(t),n<200&&!document.hidden&&(ar++,or+=n,ar>=90))){let e=or/ar;ar=or=0,(ir=e>25?ir+1:0)>=2&&K>.7&&(ir=0,ct=K=Math.max(.7,K*.85),ut())}}function fr(e){let t=nn();p6.uT.value=rt+20,se+=((!G&&t===`partenaires`?ce?1:.2+.2*Math.sin(rt*2.6):0)-se)*Math.min(1,e*7),function(e,t){let n=$[e].nom,r=n===`depart`,a=n===`projectxi`,o=n===`modes`,s=n===`basket`,c=n===`fin`,l=n===`partenaires`,u=n===`panier`,d=n===`cache`,f=o&&t>=27.6&&t<41.4,p=r?[re(t,1.3),re(t,1.78),re(t,2.26)]:[1,1,1],m=r?X(t,2.7,2.85):1;p6.uLampes.value.set(...p),p6.uSoir.value=r?1:a?1-X(t,8,17.5):0,p6.uAube.value=c?X(t,4,20):0,p6.uBrume.value=r?45e-5:a?h6(45e-5,.0019,X(t,4.5,9)):l?h6(.0018,.0011,X(t,3,9)):c?h6(.0011,55e-5,X(t,8,19)):.0018,D.userData.uE.value=r?.06*(p[0]+p[1]+p[2])+.62*m:.8*(c?1-.6*p6.uAube.value:1);let h=0;r&&(h=m*(1-.55*X(t,4.2,5.4))+.55*H(t,n7,.8)),a&&(h=t<7?.45+.5*Math.exp(-((t-2)**2)):t<20.4?.1:.55+.45*H(t,20.4,.28)),o&&(h=t<27?.3+.5*H(t,11.4,.8)+.55*Math.max(0,1-Math.abs(t-16.4)/1.6):t<41?.4:.7+.3*H(t,41.4,.2)),s&&(h=t<.35?.5:t<16.1?.12*X(t,6.4,8)+.3*X(t,11.8,14.5):t<27?0:H(t,27,.22)),(c||l)&&(h=.3),p6.uCri.value=Math.min(1,h);let g=1,_=0,v=0,y=0;a&&(g=t<20.4?.03:re(t,20.4)),o&&(g=t<27.15?1:t<27.6?[.2,.9,.1,.5,0][Math.min(4,Math.floor((t-27.15)/.06))]:1),s&&(y=X(t,17.2,17.6)*(1-X(t,21.4,22.2)),g=t<.35?1:t<27?(t<.6?[.3,.9,.15,.5,0][Math.floor((t-.35)/.05)]??0:0)+y*(.1+.34*Math.max(0,Math.sin(t*7.4))**2):re(t,27),_=t<6.35?0:t<11.6?Math.floor(17*g6((t-6.35)/1.8)):t<16.1?17+783*g6((t-11.6)/3.9)**2.2:t<22.4?0:t<27.2?800*X(t,22.4,25.8):800*(1-X(t,27.2,28.6)),v=+(t>16.1&&t<27)),O.userData.uTeinte.value.lerpVectors(ie,ae,+(y>.02)),O.userData.uE.value=g,O.userData.uV.value=s&&t<27?+(t<.4):a&&t<20.4?0:g,p6.uTel.value=_,p6.uNoir.value=v,p6.uFeux.value=1-v,O.userData.ecran.value=o?N[t<17.2?0:t<27.6?1:2]:s&&t<3?N[2]:N[0];let b=i.fin.uEclat;b.value=r?.55*Math.max(0,1-Math.abs(t-2.78)/.16):a?.5*Math.max(0,1-Math.abs(t-4.8)/.22)+.38*H(t,20.4,4.5):o?(t<41.4?.75*X(t,40.7,41.4):.75*H(t,41.4,2.6))+.14*H(t,11.4,7)+.2*H(t,16.1,5):s?.3*H(t,27,5)+.5*X(t,39.05,39.5):u?t<28?.8*Math.max(0,1-Math.abs(t-.12)/.3)+.22*H(t,22.98,4):t<29.2?.95*X(t,28.5,29.2):.95*H(t,29.2,2.4):d?t<27.6?.3*H(t,26.6,5)+.95*X(t,27.05,27.6):.95*H(t,27.6,2):c?.2*H(t,17.4,1.6):0,oe=o?X(t,27.28,27.5)*(1-X(t,27.72,28.02)):n===`minuitpile`?X(t,15,15.5):d&&t<2?1-X(t,.05,.6):0,D.visible=r||a||l||c,te.visible=l||c||n===`moi`&&t>30,te.userData.uVif.value=(1-.55*p6.uAube.value)*(1+.5*se),O.visible=r&&t>13||a||o||s||n===`minuitpile`,k.visible=s&&t>20||u||n===`minuitpile`,A.visible=s&&t>20||u||d||n===`minuitpile`||n===`chaseme`&&t<11,j.visible=[`minuitpile`,`cache`,`chaseme`,`moi`].includes(n),M.visible=[`chaseme`,`moi`,`partenaires`].includes(n),L.visible=o,ee.visible=!f,B.visible=r||a&&t<21.4;let x=i.fin;if(x.uPl.value=0,$[e].plein&&t<$[e].plein[1]){let[n,r]=$[e].plein,i=V.prendre(n),a=!window.__fige&&V.suivre(i,t),o=f5[n],s=o.length-1;for(;s&&t<o[s];)s--;let c=ot/st,l=1/(1+(a?0:.06*(t-o[s])/((o[s+1]??r)-o[s]))+.02*et.tr);x.uP.value=a?i.tex:i.fixe,a?x.uPc.value.set(0,0,1,1):x.uPc.value.set(s%3/3,(2-Math.floor(s/3))/3,1/3,1/3),x.uPs.value.set(c>i.ratio?l:l*c/i.ratio,c>i.ratio?l*i.ratio/c:l),x.uPl.value=u?X(t,.04,.2):1}else V.arreter()}(U,W),t===`minuitpile`&&G?A.userData.regler(W-13.2):t===`cache`&&G?A.userData.regler(W-27.6):A.userData.avancer(e),cr=t===`basket`&&G?W-34.87:cr+e,k.visible&&k.userData.animer(cr);for(let e of[A,j])e.visible&&e.userData.animer(p6.uT.value);(function(e){let t=$[U],n=$[Math.max(0,U-1)],a=t.nom,o=t.enchaine&&!u7?0:1,s=U&&(!n.enchaine||u7)?1:0,c=a===`modes`&&W>27.6&&W<41.3,l=t.coupe&&Math.abs(W-t.coupe)<.12;t.pos(W,r.position),t.dir(W,le).normalize(),t.fov(W,de);let u=e>0?he.copy(r.position).sub(fe).length()/Math.max(e,.004):0;e>0&&!l&&(nt.copy(r.position).sub(fe).divideScalar(Math.max(e,.004)),nt.length()<260&&ne.userData.uVit.value.lerp(nt,1-Math.exp(-e*7))),fe.copy(r.position),ne.visible=!u7&&ne.userData.uVit.value.length()>14;let d=s*(1-X(W,0,2.2)),f=u7?1:o*X(W,t.duree-2.6,t.duree),p=ot/st<1,h=p?0:n.pause[0]*d+t.pause[0]*f,g=p?.17*d+.17*f:a===`depart`?.1*f:a===`fin`?.06*f:0,_=Math.atan2(le.x,-le.z),v=_-it;v=Math.atan2(Math.sin(v),Math.cos(v)),it=_;let y=e>0&&!l?g6(v/e,-1.6,1.6):0,b=1-Math.exp(-e*2.6);et.roulis+=((G?y*.42:0)-et.roulis)*b,et.vit+=(g6(l?0:u/88,0,1)-et.vit)*(1-Math.exp(-e*5)),et.sx+=(et.px-et.sx)*b,et.sy+=(et.py-et.sy)*b;let x=tt[a]*(1+m*3),S=u7?0:Math.max(f,m);_e.crossVectors(le,me).normalize(),r.position.addScaledVector(_e,(et.sx*.9+Math.sin(rt*.31)*.5)*x*S),r.position.y+=(-et.sy*.35+Math.sin(rt*.43+1)*.3)*x*S+(G&&!u7?c?Math.abs(Math.sin(rt*4.4))*.05:Math.sin(rt*6.2)*.035*(1-S)*(a===`moi`&&W>8.6?.2:1):0);let C=0;if(G&&!u7){for(let[e,n]of t.chocs)W>=e&&W<e+1.6&&(C+=n*Math.exp(-(W-e)*4.2));a===`basket`&&(C+=.16*X(W,17.3,18)*(1-X(W,24.6,26)))}C>.002&&(r.position.x+=Math.sin(rt*71)*.1*C,r.position.y+=Math.sin(rt*83+1)*.12*C),pe.copy(r.position).add(le),r.up.copy(me),r.lookAt(pe),r.rotateY(-et.sx*.045),r.rotateX(-et.sy*.028),r.rotateZ(-et.roulis+Math.sin(rt*64+2)*.009*C),C>.002&&r.rotateX(Math.sin(rt*77)*.007*C),et.tr=C;let w=de.x+et.vit*9+C*1.5;r.aspect=ot/st,p&&(w=Math.min(92,2*Math.atan(Math.tan(w*.72*Math.PI/360)/r.aspect)*180/Math.PI)),r.fov=w,r.setViewOffset(ot,st,-h*ot,g*st,ot,st),r.updateProjectionMatrix(),i.fin.uF.value.set(.5+h,.5+g),i.fin.uV.value=u7?0:Math.min(1,et.vit*.95+C*.35);let T=a===`depart`,E=T?1:s?X(W,.9,2.6):a===`partenaires`?X(W,1.4,3.4):1,D=a===`moi`?1-X(W,7.2,8.9):o?1-X(W,t.duree-3.4,t.duree-1.2):1,O=a===`basket`&&W>1&&W<27.4||a===`moi`&&W>8.9||a===`modes`&&W>26&&W<42.4||t.plein;if(R.visible=E*D>.002&&!O&&!u7,R.visible){let t=1-D,n=1-E,i=-.3+.22*m+Math.sin(rt*.7)*.42+g6(y,-1,1)*.8+n*-1.6+t*5,a=-.4+.14*m+Math.sin(rt*1.1)*.09+n*.3+t*3.4,o=-2.05-Math.sin(rt*.5)*.25+n*2.6-t*14;R.position.set(i,a,o).applyQuaternion(r.quaternion).add(r.position),R.quaternion.copy(r.quaternion),R.rotateY(-y*.35-Math.cos(rt*.7)*.1-t*.5),R.rotateX(.34+Math.cos(rt*1.1)*.06+t*.3),R.rotateZ(-y*.75-Math.cos(rt*.7)*.22);let s=Math.sin(rt*.9)>-.25?1:.25,c=T?X(W,4.6,5.2)*(1-X(W,7,8.2)):0;if(c>0){r7(W,dt),r7(W+.06,ft).sub(dt),r7(W+.3,q).sub(r7(W+.24,pt)).sub(ft);let e=g6(-(q.x*ft.z-q.z*ft.x)*-9,-.9,.9);mt.lookAt(pt.set(0,0,0),ft,me),ht.setFromRotationMatrix(mt),R.position.lerp(dt,c),R.quaternion.slerp(ht,c),R.rotateZ(e*c),s=W<5.35?.2:1}R.userData.uAm.value+=(s-R.userData.uAm.value)*b*2,R.userData.uPh.value+=e*(9+9*R.userData.uAm.value),R.userData.uCl.value=1-p6.uNoir.value,R.updateMatrixWorld()}if(B.visible){let e=B.userData,t=T?X(W,n7-.07,n7+.07):1,n=a===`projectxi`?g6((W-18.6)/1.7999999999999972):0;e.ombre.visible=T&&W<6.3,e.ombre.position.set(0,.035-B.position.y,0),R.visible&&n<=0?(dt.set(Math.sin(rt*5)*.012,-.142,.02+Math.sin(rt*3.1)*.012),R.localToWorld(dt),B.position.set(0,.13,0).lerp(dt,t),e.balle.rotation.set(rt*.6*t,.4,rt*.35*t),gt.copy(B.position)):n<=0?B.position.set(0,.13,0):(B.position.set(h6(gt.x,-160,n),h6(gt.y,.3,n*n*.8+n*.2),h6(gt.z,-1062,n)),e.balle.rotation.set(W*9,W*4,0)),e.uLueur.value=n<=0?0:W<20.4?X(n,.05,.8):2.2*Math.exp(-(W-20.4)*5),e.balle.visible=W<20.4||T,T&&W<5.8?e.ombre.material.uniforms.k.value=.8:e.ombre.material.uniforms.k.value=.8*Math.max(0,1-(W-n7)*5)}if(z.visible=!u7&&(a===`projectxi`&&W>4.5&&W<12.5||a===`fin`&&W>13),a===`projectxi`)z.position.set(26-(W-5.6)*4.6,86,-262-(W-5.6)*27),z.rotation.y=.16;else if(z.visible){let e=G?W:t.duree+rt-at,n=Math.min(e,t.duree-.2);t.pos(n,he),t.pos(n+.1,pe).sub(he).normalize(),e>21&&pe.lerp(le,X(e,21,25)).normalize(),_e.crossVectors(pe,me).normalize(),z.position.copy(he).addScaledVector(pe,15+26*X(e,17,22)+6*Math.max(0,e-22)**1.35).addScaledVector(_e,-5+4*X(e,17,21)),z.position.y+=-15+17*X(e,14.5,18.6)+1.4*Math.max(0,e-22),z.rotation.y=Math.atan2(-pe.x,-pe.z),z.visible=e<t.duree+40}})(e),L.visible&&L.userData.regler(W,r.position.z+1040,rt),i.fin.uNoirci.value=Math.max(sr,oe),i.fin.uT.value=rt,i.dessiner(n,r)}let pr=new fg,mr=new P,hr=(e,t)=>G||an!==null||nn()!==`partenaires`?!1:(pr.setFromCamera(mr.set(e/ot*2-1,1-t/st*2),r),pr.intersectObject(te.userData.zone).length>0),gr=e=>{e!==ce&&(ce=e,c7.classList.toggle(`vise`,e))},_r=e=>e.target.closest?.(`a,button,header,.arret h2,.arret p`);addEventListener(`pointermove`,e=>gr(e.pointerType===`mouse`&&!_r(e)&&hr(e.clientX,e.clientY)));let ei=[0,0];addEventListener(`pointerdown`,e=>{ei=[e.clientX,e.clientY]}),document.addEventListener(`click`,e=>{Math.hypot(e.clientX-ei[0],e.clientY-ei[1])<14&&!_r(e)&&hr(e.clientX,e.clientY)&&(location.href=`/partenaires#ecrire`)}),addEventListener(`resize`,()=>{l7&&ln()&&innerWidth===ot||ut()}),addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(et.px=e.clientX/ot*2-1,et.py=e.clientY/st*2-1)}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-suite],[data-aller]`);t&&(e.preventDefault(),lr=e.detail===0,t.dataset.aller===void 0?gn(U+1):gn(+t.dataset.aller))}),s7(`#passer`).onclick=er;let ti=0,ni=()=>!G&&U<cn&&an===null&&performance.now()-sn>900,ri=e=>{e>0?U<$.length-1&&gn(U+1):function(){let e=U-1;if(!(e<0)){if(!u7){for(;e>0&&$[e].enchaine;)e--;if($[e].enchaine)return gn(0)}pn(...mn(e))}}()};addEventListener(`wheel`,e=>{let t=performance.now(),n=t-ti>260;ti=t,ni()&&n&&Math.abs(e.deltaY)>=4&&ri(e.deltaY)},{passive:!0});let ii=null;addEventListener(`touchstart`,e=>{ii=ni()?e.touches[0].clientY:null},{passive:!0}),addEventListener(`touchend`,e=>{if(ii===null)return;let t=ii-e.changedTouches[0].clientY;ii=null,Math.abs(t)>=60&&ni()&&ri(t)},{passive:!0}),addEventListener(`keydown`,e=>{lr=!0,ln()||([`ArrowDown`,`ArrowRight`,`PageDown`].includes(e.key)&&(e.preventDefault(),ni()&&ri(1)),[`ArrowUp`,`ArrowLeft`,`PageUp`].includes(e.key)&&(e.preventDefault(),ni()&&ri(-1)),e.key===`Escape`&&er())}),document.addEventListener(`visibilitychange`,()=>{s.pause(document.hidden),document.hidden?(_.forEach(e=>e.pause()),V.arreter()):h()}),ut();for(let e of[D,O,k,A,j,M,te,L,ne,z,B,R])e.visible=!0;L.children.forEach(e=>e.visible=!0),await t.compileAsync(n,r);for(let[e,t]of[[`projectxi`],[`modes`,9.8],[`modes`,32.5],[`modes`],[`basket`,36.5],[`minuitpile`,12],[`chaseme`],[`moi`],[`partenaires`],[`depart`,6.2]])U=_5(e),W=t??$[U].duree,fr(0),await new Promise(e=>setTimeout(e));let ai=t.getContext(),oi=new Uint8Array(4),si=()=>{t.setRenderTarget(null),ai.readPixels(0,0,1,1,ai.RGBA,ai.UNSIGNED_BYTE,oi)},ci=await(async()=>{let e=0;for(let[t,n]of[[`projectxi`,11],[`modes`,9.8],[`chaseme`,21],[`partenaires`,13],[`fin`,15]]){U=_5(t),W=n,fr(0),si();let r=[];for(let e=0;e<5;e++){let e=performance.now();fr(0),si(),r.push(performance.now()-e)}e=Math.max(e,Math.min(...r)),await new Promise(e=>setTimeout(e))}return e})();ci>11.5&&(ct=K=Math.max(.75,K*Math.sqrt(11.5/ci)),ut()),window.__cout=[ci,K],u7||await Promise.race([s.charger($[u].nom),new Promise(e=>setTimeout(e,3e3))]);let li=u7||c>=0;U=u,W=u7?$[U].calme??$[U].duree:li?$[U].duree:$[U].enchaine||l<0?$[U].debut:mn(U)[1],location.hash&&history.replaceState(null,``,location.pathname),rt=0,et.vit=et.roulis=0,fe.copy($[U].pos(W,he)),s.reveiller(),d=!li,m=+!!d,f=performance.now(),c7.classList.add(`film`),c7.classList.remove(`attente`),c7.classList.toggle(`muet`,!s.possible),document.body.prepend(t.domElement),li?(dn(),un()):fn(),rr=performance.now(),requestAnimationFrame(dr),setTimeout(()=>$.slice(U+1,U+3).forEach(e=>s.telecharger(e.nom)),1500),window.__film={ETAPES:$,voir(e,t,n={}){window.__fige=!0,U=e,W=t,G=W<$[e].duree,rt=(n.H??8)-.1,at=rt-(n.pose??0),et.vit=et.roulis=0;for(let e=9;e>=0;e--)W=Math.max(0,t-e*.04),rt+=.01,fr(.04);W=t,G?c7.classList.add(`vol`):c7.classList.remove(`vol`),tn(G?-1:e),en=void 0,tr()},etat:()=>({etape:U,nom:nn(),t:W,vol:G,attend:d,flotte:m,qualite:K,W:ot,HH:st,cible:an,rideau:sr}),son:s,aller:gn,couper:pn,passer:er,pleins:V,une(){fr(.016)},pas(e){rt+=e,ur(e)},videos:_,finesse(e){ct=K=e,ut()},scene:n,image:i,rendu:t,camera:r}}export{d7 as monter};