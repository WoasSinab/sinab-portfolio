(()=>{var $l=0,yo=1,tc=2;var ms=1,ec=2,Oi=3,zn=0,Ie=1,Qe=2,ri=0,Ni=1,vo=2,Mo=3,Ao=4,nc=5;var ai=100,ic=101,sc=102,rc=103,ac=104,oc=200,lc=201,cc=202,hc=203,Eo=204,bo=205,uc=206,dc=207,fc=208,pc=209,mc=210,gc=211,Sc=212,xc=213,yc=214,ar=0,or=1,lr=2,_i=3,cr=4,hr=5,ur=6,dr=7,To=0,vc=1,Mc=2,Sn=0,_o=1,wo=2,Co=3,Ro=4,Io=5,Uo=6,Po=7;var Do=300,Pn=301,Jn=302,oi=303,gs=304,fr=1e3,dn=1001,pr=1002,ae=1003,kr=1004;var Bo=1005;var Re=1006,Ac=1007;var li=1008;var Pe=1009,Oo=1010,No=1011,Fi=1012,Vr=1013,an=1014,Xe=1015,on=1016,qr=1017,Kr=1018,ci=1020,Fo=35902,Lo=35899,ko=1021,Vo=1022,ln=1023,mn=1026,xn=1027,qo=1028,Hr=1029,Wn=1030,Gr=1031;var zr=1033,Ss=33776,xs=33777,ys=33778,vs=33779,Jr=35840,Wr=35841,Qr=35842,Xr=35843,Yr=36196,Zr=37492,jr=37496,$r=37488,ta=37489,Ms=37490,ea=37491,na=37808,ia=37809,sa=37810,ra=37811,aa=37812,oa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,fa=37819,pa=37820,ma=37821,ga=36492,Sa=36494,xa=36495,ya=36283,va=36284,As=36285,Ma=36286;var Ji=2300,mr=2301,ir=2302,ho=2303,uo=2400,fo=2401,po=2402;var Ec=3200;var Aa=0,bc=1,Dn="",Ce="srgb",Wi="srgb-linear",Qi="linear",Qt="srgb";var sr=7680;var Tc=519,_c=512,wc=513,Cc=514,Ko=515,Rc=516,Ic=517,Ho=518,Go=519,Uc=35044;var zo="300 es",Ge=2e3,wi=2001;function Ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rh.Float16Array=Float16Array);function Ih(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ci(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pc(){let i=Ci("canvas");return i.style.display="block",i}var Al={},Ri=null;function Jo(...i){let t="THREE."+i.shift();Ri?Ri("log",t,...i):console.log(t,...i)}function Dc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=Dc(i);let t="THREE."+i.shift();if(Ri)Ri("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Rt(...i){i=Dc(i);let t="THREE."+i.shift();if(Ri)Ri("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fn(...i){let t=i.join(" ");t in Al||(Al[t]=!0,It(...i))}function Bc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Oc={[ar]:ar,[lr]:ur,[cr]:cr,[_i]:hr,[or]:or,[ur]:lr,[dr]:dr,[hr]:_i},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,gr=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function Uh(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],f=r[a+0],g=r[a+1],S=r[a+2],v=r[a+3];if(p!==v||l!==f||c!==g||u!==S){let d=l*f+c*g+u*S+p*v;d<0&&(f=-f,g=-g,S=-S,v=-v,d=-d);let h=1-o;if(d<.9995){let M=Math.acos(d),C=Math.sin(M);h=Math.sin(h*M)/C,o=Math.sin(o*M)/C,l=l*h+f*o,c=c*h+g*o,u=u*h+S*o,p=p*h+v*o}else{l=l*h+f*o,c=c*h+g*o,u=u*h+S*o,p=p*h+v*o;let M=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=M,c*=M,u*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],f=r[a+1],g=r[a+2],S=r[a+3];return t[e]=o*S+u*p+l*g-c*f,t[e+1]=l*S+u*f+c*p-o*g,t[e+2]=c*S+u*g+o*f-l*p,t[e+3]=u*S-o*p-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),f=l(n/2),g=l(s/2),S=l(r/2);switch(a){case"XYZ":this._x=f*u*p+c*g*S,this._y=c*g*p-f*u*S,this._z=c*u*S+f*g*p,this._w=c*u*p-f*g*S;break;case"YXZ":this._x=f*u*p+c*g*S,this._y=c*g*p-f*u*S,this._z=c*u*S-f*g*p,this._w=c*u*p+f*g*S;break;case"ZXY":this._x=f*u*p-c*g*S,this._y=c*g*p+f*u*S,this._z=c*u*S+f*g*p,this._w=c*u*p-f*g*S;break;case"ZYX":this._x=f*u*p-c*g*S,this._y=c*g*p+f*u*S,this._z=c*u*S-f*g*p,this._w=c*u*p+f*g*S;break;case"YZX":this._x=f*u*p+c*g*S,this._y=c*g*p+f*u*S,this._z=c*u*S-f*g*p,this._w=c*u*p-f*g*S;break;case"XZY":this._x=f*u*p-c*g*S,this._y=c*g*p-f*u*S,this._z=c*u*S+f*g*p,this._w=c*u*p+f*g*S;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],f=n+o+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new O,El=new ze,Pt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],f=n[2],g=n[5],S=n[8],v=s[0],d=s[3],h=s[6],M=s[1],C=s[4],T=s[7],_=s[2],E=s[5],m=s[8];return r[0]=a*v+o*M+l*_,r[3]=a*d+o*C+l*E,r[6]=a*h+o*T+l*m,r[1]=c*v+u*M+p*_,r[4]=c*d+u*C+p*E,r[7]=c*h+u*T+p*m,r[2]=f*v+g*M+S*_,r[5]=f*d+g*C+S*E,r[8]=f*h+g*T+S*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,f=o*l-u*r,g=c*r-a*l,S=e*p+n*f+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/S;return t[0]=p*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=g*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Va.makeScale(t,e)),this}rotate(t){return fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new Pt,bl=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bh(){let i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Qi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:Qi,toXYZ:bl,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:bl,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var zt=Bh();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ui,Sr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ui===void 0&&(ui=Ci("canvas")),ui.width=t.width,ui.height=t.height;let s=ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ci("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Oh=0,Ii=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qa(s[a].image)):r.push(qa(s[a]))}else r=qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Nh=0,Ka=new O,be=class i extends gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=dn,s=dn,r=Re,a=li,o=ln,l=Pe,c=i.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Es(),this.name="",this.source=new Ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Do)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=Do;be.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Vt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],g=l[5],S=l[9],v=l[2],d=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-v)<.01&&Math.abs(S-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+v)<.1&&Math.abs(S+d)<.1&&Math.abs(c+g+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,T=(g+1)/2,_=(h+1)/2,E=(u+f)/4,m=(p+v)/4,A=(S+d)/4;return C>T&&C>_?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=E/n,r=m/n):T>_?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=A/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=m/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-S)*(d-S)+(p-v)*(p-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(d-S)/M,this.y=(p-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+g+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xr=class extends gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ii(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xi=class extends be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yr=class extends be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,p,f,g,S,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,f,g,S,v,d)}set(t,e,n,s,r,a,o,l,c,u,p,f,g,S,v,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=p,h[14]=f,h[3]=g,h[7]=S,h[11]=v,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*u,g=a*p,S=o*u,v=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=g+S*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=S+g*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,g=l*p,S=c*u,v=c*p;e[0]=f+v*o,e[4]=S*o-g,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=g*o-S,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,g=l*p,S=c*u,v=c*p;e[0]=f-v*o,e[4]=-a*p,e[8]=S+g*o,e[1]=g+S*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,g=a*p,S=o*u,v=o*p;e[0]=l*u,e[4]=S*c-g,e[8]=f*c+v,e[1]=l*p,e[5]=v*c+f,e[9]=g*c-S,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,g=a*c,S=o*l,v=o*c;e[0]=l*u,e[4]=v-f*p,e[8]=S*p+g,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=g*p+S,e[10]=f-v*p}else if(t.order==="XZY"){let f=a*l,g=a*c,S=o*l,v=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=f*p+v,e[5]=a*u,e[9]=g*p-S,e[2]=S*p-g,e[6]=o*u,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fh,t,Lh)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),On.crossVectors(n,Be),On.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),On.crossVectors(n,Be)),On.normalize(),Is.crossVectors(Be,On),s[0]=On.x,s[4]=Is.x,s[8]=Be.x,s[1]=On.y,s[5]=Is.y,s[9]=Be.y,s[2]=On.z,s[6]=Is.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],f=n[9],g=n[13],S=n[2],v=n[6],d=n[10],h=n[14],M=n[3],C=n[7],T=n[11],_=n[15],E=s[0],m=s[4],A=s[8],D=s[12],R=s[1],B=s[5],q=s[9],I=s[13],L=s[2],K=s[6],z=s[10],V=s[14],Y=s[3],G=s[7],j=s[11],ht=s[15];return r[0]=a*E+o*R+l*L+c*Y,r[4]=a*m+o*B+l*K+c*G,r[8]=a*A+o*q+l*z+c*j,r[12]=a*D+o*I+l*V+c*ht,r[1]=u*E+p*R+f*L+g*Y,r[5]=u*m+p*B+f*K+g*G,r[9]=u*A+p*q+f*z+g*j,r[13]=u*D+p*I+f*V+g*ht,r[2]=S*E+v*R+d*L+h*Y,r[6]=S*m+v*B+d*K+h*G,r[10]=S*A+v*q+d*z+h*j,r[14]=S*D+v*I+d*V+h*ht,r[3]=M*E+C*R+T*L+_*Y,r[7]=M*m+C*B+T*K+_*G,r[11]=M*A+C*q+T*z+_*j,r[15]=M*D+C*I+T*V+_*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],g=t[14],S=t[3],v=t[7],d=t[11],h=t[15],M=l*g-c*f,C=o*g-c*p,T=o*f-l*p,_=a*g-c*u,E=a*f-l*u,m=a*p-o*u;return e*(v*M-d*C+h*T)-n*(S*M-d*_+h*E)+s*(S*C-v*_+h*m)-r*(S*T-v*E+d*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],g=t[11],S=t[12],v=t[13],d=t[14],h=t[15],M=e*o-n*a,C=e*l-s*a,T=e*c-r*a,_=n*l-s*o,E=n*c-r*o,m=s*c-r*l,A=u*v-p*S,D=u*d-f*S,R=u*h-g*S,B=p*d-f*v,q=p*h-g*v,I=f*h-g*d,L=M*I-C*q+T*B+_*R-E*D+m*A;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/L;return t[0]=(o*I-l*q+c*B)*K,t[1]=(s*q-n*I-r*B)*K,t[2]=(v*m-d*E+h*_)*K,t[3]=(f*E-p*m-g*_)*K,t[4]=(l*R-a*I-c*D)*K,t[5]=(e*I-s*R+r*D)*K,t[6]=(d*T-S*m-h*C)*K,t[7]=(u*m-f*T+g*C)*K,t[8]=(a*q-o*R+c*A)*K,t[9]=(n*R-e*q-r*A)*K,t[10]=(S*E-v*T+h*M)*K,t[11]=(p*T-u*E-g*M)*K,t[12]=(o*D-a*B-l*A)*K,t[13]=(e*B-n*D+s*A)*K,t[14]=(v*C-S*_-d*M)*K,t[15]=(u*_-p*C+f*M)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,f=r*c,g=r*u,S=r*p,v=a*u,d=a*p,h=o*p,M=l*c,C=l*u,T=l*p,_=n.x,E=n.y,m=n.z;return s[0]=(1-(v+h))*_,s[1]=(g+T)*_,s[2]=(S-C)*_,s[3]=0,s[4]=(g-T)*E,s[5]=(1-(f+h))*E,s[6]=(d+M)*E,s[7]=0,s[8]=(S+C)*m,s[9]=(d-M)*m,s[10]=(1-(f+v))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=di.set(s[0],s[1],s[2]).length(),o=di.set(s[4],s[5],s[6]).length(),l=di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),tn.copy(this);let c=1/a,u=1/o,p=1/l;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=p,tn.elements[9]*=p,tn.elements[10]*=p,e.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ge,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),S,v;if(l)S=r/(a-r),v=a*r/(a-r);else if(o===Ge)S=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wi)S=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=S,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ge,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),S,v;if(l)S=1/(a-r),v=a/(a-r);else if(o===Ge)S=-2/(a-r),v=-(a+r)/(a-r);else if(o===wi)S=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=S,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},di=new O,tn=new Yt,Fh=new O(0,0,0),Lh=new O(1,1,1),On=new O,Is=new O,Be=new O,_l=new Yt,wl=new ze,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kh=0,Cl=new O,fi=new ze,An=new Yt,Us=new O,Ki=new O,Vh=new O,qh=new ze,Rl=new O(1,0,0),Il=new O(0,1,0),Ul=new O(0,0,1),Pl={type:"added"},Kh={type:"removed"},pi={type:"childadded",child:null},Ha={type:"childremoved",child:null},Ga=!0,za=!0,Te=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Rn,n=new ze,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Pt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Ga,this.matrixWorldAutoUpdate=za,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Ul,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Us.copy(t):Us.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ki,Us,this.up):An.lookAt(Us,Ki,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(An),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),pi.child=t,this.dispatchEvent(pi),pi.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),f=a(t.skeletons),g=a(t.animations),S=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za=t}};Te.DEFAULT_UP=new O(0,1,0);var wn=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hh={type:"move"},Ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),h=this._getHandJoint(c,v);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),g=.02,S=.005;c.inputState.pinching&&f>g+S?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-S&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=zt.workingColorSpace){if(t=Uh(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ja(a,r,t+1/3),this.g=Ja(a,r,t),this.b=Ja(a,r,t-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return zt.workingToColorSpace(Ee.copy(this),t),Math.round(Vt(Ee.r*255,0,255))*65536+Math.round(Vt(Ee.g*255,0,255))*256+Math.round(Vt(Ee.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=zt.workingColorSpace){return zt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Ce){zt.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(en),this.setHSL(en.h+t,en.s+e,en.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(en),t.getHSL(Zn),en.s===0&&(en.h=Zn.h),Zn.s===0&&(Zn.h=en.h);let n=La(en.h,Zn.h,e),s=La(en.s,Zn.s,e),r=La(en.l,Zn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new Kt;Kt.NAMES=Nc;var ni=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},nn=new O,En=new O,Wa=new O,bn=new O,mi=new O,gi=new O,Dl=new O,Qa=new O,Xa=new O,Ya=new O,Za=new $t,ja=new $t,$a=new $t,Zi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),En.subVectors(n,e),Wa.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(En),l=nn.dot(Wa),c=En.dot(En),u=En.dot(Wa),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(c*l-o*u)*f,S=(a*u-o*l)*f;return r.set(1-g-S,S,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Za.setScalar(0),ja.setScalar(0),$a.setScalar(0),Za.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Za,r.x),a.addScaledVector(ja,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),En.subVectors(t,e),nn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),nn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;mi.subVectors(s,n),gi.subVectors(r,n),Qa.subVectors(t,n);let l=mi.dot(Qa),c=gi.dot(Qa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,s);let u=mi.dot(Xa),p=gi.dot(Xa);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(mi,a);Ya.subVectors(t,r);let g=mi.dot(Ya),S=gi.dot(Ya);if(S>=0&&g<=S)return e.copy(r);let v=g*c-l*S;if(v<=0&&c>=0&&S<=0)return o=c/(c-S),e.copy(n).addScaledVector(gi,o);let d=u*S-g*p;if(d<=0&&p-u>=0&&g-S>=0)return Dl.subVectors(r,s),o=(p-u)/(p-u+(g-S)),e.copy(s).addScaledVector(Dl,o);let h=1/(d+v+f);return a=v*h,o=f*h,e.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hi),Ds.subVectors(this.max,Hi),Si.subVectors(t.a,Hi),xi.subVectors(t.b,Hi),yi.subVectors(t.c,Hi),!to(Gh,Si,xi,yi,Ds)))return!1;Nn.subVectors(xi,Si),Fn.subVectors(yi,xi),jn.subVectors(Si,yi);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-jn.z,jn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,jn.z,0,-jn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-jn.y,jn.x,0];return to(e,Si,xi,yi,Ds)?(Bs.crossVectors(Nn,Fn),e=[Bs.x,Bs.y,Bs.z],to(e,Si,xi,yi,Ds)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new O,new O,new O,new O,new O,new O,new O,new O],sn=new O,Ps=new kn,Si=new O,xi=new O,yi=new O,Nn=new O,Fn=new O,jn=new O,Hi=new O,Ds=new O,Bs=new O,$n=new O,Gh=[1,0,0,0,1,0,0,0,1];function to(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);let o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),u=n.dot($n);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ue=new O,Os=new Lt,zh=0,pn=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=Xe,this.version=0,this._normalizationScale=t!==void 0?Wo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Os.fromBufferAttribute(this,e),Os.applyMatrix3(t),this.setXY(e,Os.x,Os.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ph(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dh(t,this.array)}};var ji=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $i=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jh=new kn,Gi=new O,eo=new O,ii=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);let e=Gi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(eo)),this.expandByPoint(Gi.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wh=0,He=new Yt,no=new Te,vi=new O,Oe=new kn,zi=new kn,hn=new O,Ns=new O,Fs=new O,Je=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?$i:ji)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ns.addVectors(this.boundingBox.min,Oe.min),Fs.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(Ns),this.boundingBox.expandByPoint(Fs)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ns.addVectors(Oe.min,zi.min),Fs.addVectors(Oe.max,zi.max),Oe.expandByPoint(Ns),Oe.expandByPoint(Fs)):(Oe.expandByPoint(zi.min),Oe.expandByPoint(zi.max))}Oe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)hn.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),hn.add(vi)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let u=new O,p=new O,f=new O,g=new Lt,S=new Lt,v=new Lt,d=new O,h=new O;function M(D,R,B){c[D]=c[R]=c[B]=1,u.fromBufferAttribute(n,D),p.fromBufferAttribute(n,R),f.fromBufferAttribute(n,B),g.fromBufferAttribute(r,D),S.fromBufferAttribute(r,R),v.fromBufferAttribute(r,B),p.sub(u),f.sub(u),S.sub(g),v.sub(g);let q=1/(S.x*v.y-v.x*S.y);isFinite(q)&&(d.copy(p).multiplyScalar(v.y).addScaledVector(f,-S.y).multiplyScalar(q),h.copy(f).multiplyScalar(S.x).addScaledVector(p,-v.x).multiplyScalar(q),o[D].add(d),o[R].add(d),o[B].add(d),l[D].add(h),l[R].add(h),l[B].add(h))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,R=C.length;D<R;++D){let B=C[D],q=B.start,I=B.count;for(let L=q,K=Math.min(t.count,q+I);L<K;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let T=new O,_=new O,E=new O,m=new O;function A(D){E.fromBufferAttribute(s,D),m.copy(E);let R=o[D];T.copy(R),T.sub(E.multiplyScalar(E.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),_.crossVectors(m,R);let q=_.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,q)}for(let D=0,R=n.count;D<R;++D)c[D]&&A(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,p=new O;if(t)for(let f=0,g=t.count;f<g;f+=3){let S=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,S),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,f=new c.constructor(l.length*u),g=0,S=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let h=0;h<u;h++)f[S++]=c[g++]}return new pn(f,u,p)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let f=c[u],g=t(f,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let g=c[p];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let f=0,g=p.length;f<g;f++)u.push(p[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var io=new O,Qh=new O,Xh=new Pt,rn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=io.subVectors(n,e).cross(Qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(io),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xh.getNormalMatrix(t),s=this.coplanarPoint(io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yh=0,In=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ni,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=bo,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _n=new O,so=new O,Ls=new O,ks=new O,ts=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){so.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(so);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),o=ks.dot(this.direction),l=-ks.dot(Ls),c=ks.lengthSq(),u=Math.abs(1-a*a),p,f,g,S;if(u>0)if(p=a*l-o,f=a*o-l,S=r*u,p>=0)if(f>=-S)if(f<=S){let v=1/u;p*=v,f*=v,g=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f<=-S?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c):f<=S?(p=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(so).addScaledVector(Ls,f),g}intersectSphere(t,e){if(t.radius<0)return null;_n.subVectors(t.center,this.origin);let n=_n.dot(this.direction),s=_n.dot(_n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,f=t.y-a.y,g=t.z-a.z,S=e.x-a.x,v=e.y-a.y,d=e.z-a.z,h=n.x-a.x,M=n.y-a.y,C=n.z-a.z,T=Math.abs(l),_=Math.abs(c),E=Math.abs(u),m,A,D,R,B,q,I,L,K,z,V,Y;if(T>=_&&T>=E?(D=l,q=p,K=S,Y=h,l>=0?(m=c,A=u,R=f,B=g,I=v,L=d,z=M,V=C):(m=u,A=c,R=g,B=f,I=d,L=v,z=C,V=M)):_>=E?(D=c,q=f,K=v,Y=M,c>=0?(m=u,A=l,R=g,B=p,I=d,L=S,z=C,V=h):(m=l,A=u,R=p,B=g,I=S,L=d,z=h,V=C)):(D=u,q=g,K=d,Y=C,u>=0?(m=l,A=c,R=p,B=f,I=S,L=v,z=h,V=M):(m=c,A=l,R=f,B=p,I=v,L=S,z=M,V=h)),D===0)return null;let G=m/D,j=A/D,ht=1/D,St=R-G*q,qt=B-j*q,X=I-G*K,pt=L-j*K,yt=z-G*Y,Tt=V-j*Y,mt=yt*pt-Tt*X,Bt=St*Tt-qt*yt,ce=X*qt-pt*St;if(s){if(mt<0||Bt<0||ce<0)return null}else if((mt<0||Bt<0||ce<0)&&(mt>0||Bt>0||ce>0))return null;let _t=mt+Bt+ce;if(_t===0)return null;let Xt=ht*(mt*q+Bt*K+ce*Y);return(_t>0?Xt<0:Xt>0)?null:this.at(Xt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vr=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bl=new Yt,ti=new ts,Vs=new ii,Ol=new O,qs=new O,Ks=new O,Hs=new O,Nl=new O,Fl=new O,Ll=new O,Gs=new Lt,zs=new Lt,Js=new Lt,ro=new $t,Ws=new $t,kl=new O,Qs=new O,Fe=class extends Te{constructor(t=new Je,e=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ws.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(ro.fromBufferAttribute(a[c],e),o?Ws.addScaledVector(ro,p):Ws.addScaledVector(ro.sub(n),p))}n.add(Ws)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Vs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Vs,Ol)===null||ti.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Bl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,v=f.length;S<v;S++){let d=f[S],h=a[d.materialIndex],M=Math.max(d.start,g.start),C=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let T=M,_=C;T<_;T+=3){let E=o.getX(T),m=o.getX(T+1),A=o.getX(T+2);s=Xs(this,h,t,n,c,u,p,E,m,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let S=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let d=S,h=v;d<h;d+=3){let M=o.getX(d),C=o.getX(d+1),T=o.getX(d+2);s=Xs(this,a,t,n,c,u,p,M,C,T),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let S=0,v=f.length;S<v;S++){let d=f[S],h=a[d.materialIndex],M=Math.max(d.start,g.start),C=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let T=M,_=C;T<_;T+=3){let E=T,m=T+1,A=T+2;s=Xs(this,h,t,n,c,u,p,E,m,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let S=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let d=S,h=v;d<h;d+=3){let M=d,C=d+1,T=d+2;s=Xs(this,a,t,n,c,u,p,M,C,T),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Zh(i,t,e,n,s,r,a,o){let l;if(t.side===Ie?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zn,o),l===null)return null;Qs.copy(o),Qs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qs);return c<e.near||c>e.far?null:{distance:c,point:Qs.clone(),object:i}}function Xs(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,qs),i.getVertexAttribute("position",l,Ks),i.getVertexAttribute("position",c,Hs);let u=Zh(i,t,e,n,qs,Ks,Hs,kl);if(u){let p=new O;Zi.getBarycoord(kl,qs,Ks,Hs,p),s&&(i.getVertexAttribute("uv",o,Gs),i.getVertexAttribute("uv",l,zs),i.getVertexAttribute("uv",c,Js),u.uv=new Lt().addScaledVector(Gs,p.x).addScaledVector(zs,p.y).addScaledVector(Js,p.z)),r&&(i.getVertexAttribute("uv1",o,Gs),i.getVertexAttribute("uv1",l,zs),i.getVertexAttribute("uv1",c,Js),u.uv1=new Lt().addScaledVector(Gs,p.x).addScaledVector(zs,p.y).addScaledVector(Js,p.z)),a&&(i.getVertexAttribute("normal",o,Nl),i.getVertexAttribute("normal",l,Fl),i.getVertexAttribute("normal",c,Ll),u.normal=new O().addScaledVector(Nl,p.x).addScaledVector(Fl,p.y).addScaledVector(Ll,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};Zi.getNormal(qs,Ks,Hs,f.normal),u.face=f,u.barycoord=p}return u}var Mr=class extends be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ae,u=ae,p,f){super(null,a,o,l,c,u,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=new ii,jh=new Lt(.5,.5),Ys=new O,Vn=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ge,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],f=r[6],g=r[7],S=r[8],v=r[9],d=r[10],h=r[11],M=r[12],C=r[13],T=r[14],_=r[15];if(s[0].setComponents(c-a,g-u,h-S,_-M).normalize(),s[1].setComponents(c+a,g+u,h+S,_+M).normalize(),s[2].setComponents(c+o,g+p,h+v,_+C).normalize(),s[3].setComponents(c-o,g-p,h-v,_-C).normalize(),n)s[4].setComponents(l,f,d,T).normalize(),s[5].setComponents(c-l,g-f,h-d,_-T).normalize();else if(s[4].setComponents(c-l,g-f,h-d,_-T).normalize(),e===Ge)s[5].setComponents(c+l,g+f,h+d,_+T).normalize();else if(e===wi)s[5].setComponents(l,f,d,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=jh.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ys.x=s.normal.x>0?t.max.x:t.min.x,Ys.y=s.normal.y>0?t.max.y:t.min.y,Ys.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vl=new Yt,Ar=class i{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vn),n[s].setFromProjectionMatrix(Vl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Pi=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ql=new Yt,mo=new ts,Zs=new ii,js=new O,es=class extends Te{constructor(t=new Je,e=new Pi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;ql.copy(s).invert(),mo.copy(t.ray).applyMatrix4(ql);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let S=f,v=g;S<v;S++){let d=c.getX(S);js.fromBufferAttribute(p,d),Kl(js,d,l,s,t,e,this)}}else{let f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let S=f,v=g;S<v;S++)js.fromBufferAttribute(p,S),Kl(js,S,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kl(i,t,e,n,s,r,a){let o=mo.distanceSqToPoint(i);if(o<e){let l=new O;mo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ns=class extends be{constructor(t=[],e=Pn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends be{constructor(t,e,n=an,s,r,a,o=ae,l=ae,c,u=mn,p=1){if(u!==mn&&u!==xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ii(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ss=class extends Un{constructor(t,e=an,n=Pn,s,r,a=ae,o=ae,l,c=mn){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rs=class extends be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],f=0,g=0;S("z","y","x",-1,-1,n,e,t,a,r,0),S("z","y","x",1,-1,n,e,-t,a,r,1),S("x","z","y",1,1,t,n,e,s,a,2),S("x","z","y",1,-1,t,n,-e,s,a,3),S("x","y","z",1,-1,t,e,n,s,r,4),S("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(p,2));function S(v,d,h,M,C,T,_,E,m,A,D){let R=T/m,B=_/A,q=T/2,I=_/2,L=E/2,K=m+1,z=A+1,V=0,Y=0,G=new O;for(let j=0;j<z;j++){let ht=j*B-I;for(let St=0;St<K;St++){let qt=St*R-q;G[v]=qt*M,G[d]=ht*C,G[h]=L,c.push(G.x,G.y,G.z),G[v]=0,G[d]=0,G[h]=E>0?1:-1,u.push(G.x,G.y,G.z),p.push(St/m),p.push(1-j/A),V+=1}}for(let j=0;j<A;j++)for(let ht=0;ht<m;ht++){let St=f+ht+K*j,qt=f+ht+K*(j+1),X=f+(ht+1)+K*(j+1),pt=f+(ht+1)+K*j;l.push(St,qt,pt),l.push(qt,X,pt),Y+=6}o.addGroup(g,Y,D),g+=Y,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,g=(a-u)/f;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Yt;for(let g=0;g<=t;g++){let S=g/t;s[g]=this.getTangentAt(S,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Vt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Vt(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let S=1;S<=t;S++)r[S].applyMatrix4(l.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Qo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+p)+(l-o)/p;f*=u,g*=u,s(a,o,f,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hl=new O,Gl=new O,ao=new Qo,oo=new Qo,lo=new Qo,as=class extends Er{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Gl.subVectors(s[0],s[1]).add(s[0]),c=Gl);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hl),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(c.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(f),g),d=Math.pow(f.distanceToSquared(u),g);v<1e-4&&(v=1),S<1e-4&&(S=v),d<1e-4&&(d=v),ao.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,S,v,d),oo.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,S,v,d),lo.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,S,v,d)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),oo.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),lo.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return n.set(ao.calc(l),oo.calc(l),lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var si=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,f=e/l,g=[],S=[],v=[],d=[];for(let h=0;h<u;h++){let M=h*f-a;for(let C=0;C<c;C++){let T=C*p-r;S.push(T,-M,0),v.push(0,0,1),d.push(C/o),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<o;M++){let C=M+c*h,T=M+c*(h+1),_=M+1+c*(h+1),E=M+1+c*h;g.push(C,T,E),g.push(T,_,E)}this.setIndex(g),this.setAttribute("position",new Ue(S,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zl(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _e(i){let t={};for(let e=0;e<i.length;e++){let n=hi(i[e]);for(let s in n)t[s]=n[s]}return t}function zl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $h(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var Fc={clone:hi,merge:_e},tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hi(t.uniforms),this.uniformsGroups=$h(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},br=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},os=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tr=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_r=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $s(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Kn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uo,endingEnd:uo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fo:r=t,o=2*e-n;break;case po:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fo:a=t,l=2*n-e;break;case po:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,S=(n-e)/(s-e),v=S*S,d=v*S,h=-f*d+2*f*v-f*S,M=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*S+1,C=(-1-g)*d+(1.5+g)*v+.5*S,T=g*d-g*v;for(let _=0;_!==o;++_)r[_]=h*a[u+_]+M*a[c+_]+C*a[l+_]+T*a[p+_];return r}},Cr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*u;return r}},Rr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ir=class extends Kn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let S=(n-e)/(s-e),v=1-S;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*S;return r}let f=o*2,g=t-1;for(let S=0;S!==o;++S){let v=a[c+S],d=a[l+S],h=g*f+S*2,M=p[h],C=p[h+1],T=t*f+S*2,_=u[T],E=u[T+1],m=iu(n,e,M,_,s);r[S]=Lc(m,v,C,E,d)}return r}};function Lc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function iu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Le=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mi(e,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mi(t.times,Array),values:Mi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$s(t.settings)&&(n.settings={inTangents:Mi(t.settings.inTangents,Array),outTangents:Mi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ir(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ji:e=this.InterpolantFactoryMethodDiscrete;break;case mr:e=this.InterpolantFactoryMethodLinear;break;case ir:e=this.InterpolantFactoryMethodSmooth;break;case ho:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ir;case this.InterpolantFactoryMethodBezier:return ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$s(this.settings)&&(Jl(this.settings.inTangents,t),Jl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$s(this.settings)&&(Wl(this.settings.inTangents,t),Wl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ih(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ir,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,g=p+n;for(let S=0;S!==n;++S){let v=e[p+S];if(v!==e[f+S]||v!==e[g+S]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[p+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$s(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Le.prototype.ValueTypeName="";Le.prototype.TimeBufferType=Float32Array;Le.prototype.ValueBufferType=Float32Array;Le.prototype.DefaultInterpolation=mr;var Hn=class extends Le{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Ji;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="color";var Pr=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Pr.prototype.ValueTypeName="number";var Dr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},ls=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dr(this.times,this.values,this.getValueSize(),t)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Le{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ji;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Br.prototype.ValueTypeName="vector";var rr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ql(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ql(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ql(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Or=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let g=c[p],S=c[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kc=new Or,Di=class{constructor(t){this.manager=t!==void 0?t:kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai=new WeakMap,Nr=class extends Di{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=rr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Ai.get(a);p===void 0&&(p=[],Ai.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Ci("img");function l(){u(),e&&e(this);let p=Ai.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onLoad&&g.onLoad(this)}Ai.delete(this),r.manager.itemEnd(t)}function c(p){u(),s&&s(p),rr.remove(`image:${t}`);let f=Ai.get(this)||[];for(let g=0;g<f.length;g++){let S=f[g];S.onError&&S.onError(p)}Ai.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var cs=class extends Di{constructor(t){super(t)}load(t,e,n,s){let r=new be,a=new Nr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},hs=class extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var co=new Yt,Xl=new O,Yl=new O,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Pe,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xl),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tr=new O,er=new ze,un=new O,us=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tr,er,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,er,un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tr,er,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,er,un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ln=new O,Zl=new Lt,jl=new Lt,ye=class extends us{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,jl),e.subVectors(jl,Zl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ds=class extends us{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},go=class extends Fr{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new go}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ps=class extends hs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ei=-90,bi=1,Bi=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Ei,bi,t,e);s.layers=this.layers,this.add(s);let r=new ye(Ei,bi,t,e);r.layers=this.layers,this.add(r);let a=new ye(Ei,bi,t,e);a.layers=this.layers,this.add(a);let o=new ye(Ei,bi,t,e);o.layers=this.layers,this.add(o);let l=new ye(Ei,bi,t,e);l.layers=this.layers,this.add(l);let c=new ye(Ei,bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ge)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,f,g),t.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Lr=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yo="\\[\\]\\.:\\/",su=new RegExp("["+Yo+"]","g"),Zo="[^"+Yo+"]",ru="[^"+Yo.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",Zo),ou=/(WCOD+)?/.source.replace("WCOD",ru),lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zo),cu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zo),hu=new RegExp("^"+au+ou+lu+cu+"$"),uu=["material","materials","bones","map"],nr=["__proto__","constructor","prototype"],So=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(su,"")}static parseTrackName(t){let e=hu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(nr.includes(n)||nr.includes(e.objectIndex)||nr.includes(s)||nr.includes(r)){Rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=So;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var og=new Float32Array(1);var xo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function jo(i,t,e,n){let s=du(n);switch(e){case ko:return i*t;case qo:return i*t/s.components*s.byteLength;case Hr:return i*t/s.components*s.byteLength;case Wn:return i*t*2/s.components*s.byteLength;case Gr:return i*t*2/s.components*s.byteLength;case Vo:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case zr:return i*t*4/s.components*s.byteLength;case Ss:case xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ys:case vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wr:case Xr:return Math.max(i,16)*Math.max(t,8)/4;case Jr:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case Yr:case Zr:case $r:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Ms:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case Sa:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ya:case va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case As:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function du(i){switch(i){case Pe:case Oo:return{byteLength:1,components:1};case Fi:case No:case on:return{byteLength:2,components:1};case qr:case Kr:return{byteLength:2,components:4};case an:case Vr:case Xe:return{byteLength:4,components:1};case Fo:case Lo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function oh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fu(i){let t=new WeakMap;function e(l,c){let u=l.array,p=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,p),l.onUploadCallback();let S;if(u instanceof Float32Array)S=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)S=i.HALF_FLOAT;else if(u instanceof Uint16Array)S=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)S=i.SHORT;else if(u instanceof Uint32Array)S=i.UNSIGNED_INT;else if(u instanceof Int32Array)S=i.INT;else if(u instanceof Int8Array)S=i.BYTE;else if(u instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:S,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let p=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,p);else{f.sort(s);let g=0;for(let S=1;S<f.length;S++){let v=f[g],d=f[S];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++g,f[g]=d)}f.length=g+1;for(let S=0,v=f.length;S<v;S++){let d=f[S];i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mu=`#ifdef USE_ALPHAHASH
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
#endif`,gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vu=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Cu=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fu=`#define PI 3.141592653589793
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
} // validated`,Lu=`vec3 transformedNormal = objectNormal;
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
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rd=`#ifdef USE_ANISOTROPY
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`uniform sampler2D dfgLUT;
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jd=`float getShadowMask() {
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
}`,$d=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mf=`uniform sampler2D t2D;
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform float backgroundBlurriness;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Af=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`uniform float scale;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Rf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Uf=`#define LAMBERT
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
}`,Pf=`#define MATCAP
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
}`,Df=`#define MATCAP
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
}`,Bf=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,Nf=`#define PHONG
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
}`,Ff=`#define PHONG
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
}`,Lf=`#define STANDARD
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
}`,kf=`#define STANDARD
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
}`,Vf=`#define TOON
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
}`,qf=`#define TOON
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
}`,Kf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Gf=`#include <common>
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
}`,zf=`uniform vec3 color;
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
}`,Jf=`uniform float rotation;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:pu,alphahash_pars_fragment:mu,alphamap_fragment:gu,alphamap_pars_fragment:Su,alphatest_fragment:xu,alphatest_pars_fragment:yu,aomap_fragment:vu,aomap_pars_fragment:Mu,batching_pars_vertex:Au,batching_vertex:Eu,begin_vertex:bu,beginnormal_vertex:Tu,bsdfs:_u,iridescence_fragment:wu,bumpmap_pars_fragment:Cu,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Uu,clipping_planes_vertex:Pu,color_fragment:Du,color_pars_fragment:Bu,color_pars_vertex:Ou,color_vertex:Nu,common:Fu,defaultnormal_vertex:Lu,displacementmap_pars_vertex:ku,displacementmap_vertex:Vu,emissivemap_fragment:qu,emissivemap_pars_fragment:Ku,colorspace_fragment:Hu,colorspace_pars_fragment:Gu,envmap_fragment:zu,envmap_common_pars_fragment:Ju,envmap_pars_fragment:Wu,envmap_pars_vertex:Qu,envmap_physical_pars_fragment:rd,envmap_vertex:Xu,fog_vertex:Yu,fog_pars_vertex:Zu,fog_fragment:ju,fog_pars_fragment:$u,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,lightprobes_pars_fragment:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:Sd,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:yd,map_fragment:vd,map_pars_fragment:Md,map_particle_fragment:Ad,map_particle_pars_fragment:Ed,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Td,morphinstance_vertex:_d,morphcolor_vertex:wd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Rd,morphtarget_vertex:Id,normal_fragment_begin:Ud,normal_fragment_maps:Pd,normal_pars_fragment:Dd,normal_pars_vertex:Bd,normal_vertex:Od,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Vd,opaque_fragment:qd,packing:Kd,premultiplied_alpha_fragment:Hd,project_vertex:Gd,dithering_fragment:zd,dithering_pars_fragment:Jd,roughnessmap_fragment:Wd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:Xd,shadowmap_pars_vertex:Yd,shadowmap_vertex:Zd,shadowmask_pars_fragment:jd,skinbase_vertex:$d,skinning_pars_vertex:tf,skinning_vertex:ef,skinnormal_vertex:nf,specularmap_fragment:sf,specularmap_pars_fragment:rf,tonemapping_fragment:af,tonemapping_pars_fragment:of,transmission_fragment:lf,transmission_pars_fragment:cf,uv_pars_fragment:hf,uv_pars_vertex:uf,uv_vertex:df,worldpos_vertex:ff,background_vert:pf,background_frag:mf,backgroundCube_vert:gf,backgroundCube_frag:Sf,cube_vert:xf,cube_frag:yf,depth_vert:vf,depth_frag:Mf,distance_vert:Af,distance_frag:Ef,equirect_vert:bf,equirect_frag:Tf,linedashed_vert:_f,linedashed_frag:wf,meshbasic_vert:Cf,meshbasic_frag:Rf,meshlambert_vert:If,meshlambert_frag:Uf,meshmatcap_vert:Pf,meshmatcap_frag:Df,meshnormal_vert:Bf,meshnormal_frag:Of,meshphong_vert:Nf,meshphong_frag:Ff,meshphysical_vert:Lf,meshphysical_frag:kf,meshtoon_vert:Vf,meshtoon_frag:qf,points_vert:Kf,points_frag:Hf,shadow_vert:Gf,shadow_frag:zf,sprite_vert:Jf,sprite_frag:Wf},_s=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:ri});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Re),new Bi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_a=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bi(1,10,null),this._boxMesh=new Fe(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pn||t.mapping===Jn?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wa(i,t,e){return new _s(i,{minFilter:li,generateMipmaps:t,type:on,colorSpace:Wi,depthBuffer:e})}function ki(i,t,e){return new We({name:i,uniforms:t,vertexShader:Ft.cube_vert,fragmentShader:e,side:Ie,blending:ri,depthTest:!1,depthWrite:!1})}function Vc(i){return ki(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qc(i){return ki(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qf=256,Kc=256,Xf=512,el=class{constructor(t){this._cubeMapGenerator=new _a(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),Qf),o=Math.min(2*a,Kc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wa(a,!1,!1),n.texture.minFilter=Re);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yf());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pn||t.mapping===Jn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),Kc),Xf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yf(){return ki("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ft={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},vn={basic:{uniforms:_e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:_e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:_e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:_e([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:_e([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:_e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:_e([ft.points,ft.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:_e([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:_e([ft.common,ft.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:_e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:_e([ft.sprite,ft.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:_e([ft.common,ft.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:_e([ft.lights,ft.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};vn.physical={uniforms:_e([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var ba={r:0,b:0,g:0},Zf=new Yt,lh=new Pt;lh.set(-1,0,0,0,1,0,0,0,1);function jf(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,u=null,p=0,f=null,g=new WeakMap,S=null;function v(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let m=E.mapping;(m===Pn||m===Jn||m===oi||m===gs)&&_.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(_):E=t.get(E)}return E}function d(_){let E=_.background,m=g.get(_);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(_,m));let A=_.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==A){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;S===null&&(S=new el(i)),m.renderTarget=S.fromTexture(E,A,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=A}return m.renderTarget.texture}function h(_){let E=!1,m=v(_);m===null?C(a,o):m&&m.isColor&&(C(m,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(_,E){let m=v(E);m&&m.isCubeTexture?(c===void 0&&(c=new Fe(new qn(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:hi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lh),c.material.toneMapped=zt.getTransfer(m.colorSpace)!==Qt,(u!==m||p!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,p=m.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Fe(new si(2,2),new We({name:"BackgroundMaterial",uniforms:hi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=zt.getTransfer(m.colorSpace)!==Qt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function C(_,E){_.getRGB(ba,Xo(i)),e.buffers.color.setClear(ba.r,ba.g,ba.b,E,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,C(a,o)},render:h,addToRenderList:M,dispose:T}}function $f(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(B,q,I,L,K){let z=!1,V=p(B,L,I,q);r!==V&&(r=V,c(r.object)),z=g(B,L,I,K),z&&S(B,L,I,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,T(B,q,I,L),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function p(B,q,I,L){let K=L.wireframe===!0,z=n[q.id];z===void 0&&(z={},n[q.id]=z);let V=B.isInstancedMesh===!0?B.id:0,Y=z[V];Y===void 0&&(Y={},z[V]=Y);let G=Y[I.id];G===void 0&&(G={},Y[I.id]=G);let j=G[K];return j===void 0&&(j=f(l()),G[K]=j),j}function f(B){let q=[],I=[],L=[];for(let K=0;K<e;K++)q[K]=0,I[K]=0,L[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:I,attributeDivisors:L,object:B,attributes:{},index:null}}function g(B,q,I,L){let K=r.attributes,z=q.attributes,V=0,Y=I.getAttributes();for(let G in Y)if(Y[G].location>=0){let ht=K[G],St=z[G];if(St===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(St=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(St=B.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function S(B,q,I,L){let K={},z=q.attributes,V=0,Y=I.getAttributes();for(let G in Y)if(Y[G].location>=0){let ht=z[G];ht===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(ht=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(ht=B.instanceColor));let St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),K[G]=St,V++}r.attributes=K,r.attributesNum=V,r.index=L}function v(){let B=r.newAttributes;for(let q=0,I=B.length;q<I;q++)B[q]=0}function d(B){h(B,0)}function h(B,q){let I=r.newAttributes,L=r.enabledAttributes,K=r.attributeDivisors;I[B]=1,L[B]===0&&(i.enableVertexAttribArray(B),L[B]=1),K[B]!==q&&(i.vertexAttribDivisor(B,q),K[B]=q)}function M(){let B=r.newAttributes,q=r.enabledAttributes;for(let I=0,L=q.length;I<L;I++)q[I]!==B[I]&&(i.disableVertexAttribArray(I),q[I]=0)}function C(B,q,I,L,K,z,V){V===!0?i.vertexAttribIPointer(B,q,I,K,z):i.vertexAttribPointer(B,q,I,L,K,z)}function T(B,q,I,L){v();let K=L.attributes,z=I.getAttributes(),V=q.defaultAttributeValues;for(let Y in z){let G=z[Y];if(G.location>=0){let j=K[Y];if(j===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let ht=j.normalized,St=j.itemSize,qt=t.get(j);if(qt===void 0)continue;let X=qt.buffer,pt=qt.type,yt=qt.bytesPerElement,Tt=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===Vr;if(j.isInterleavedBufferAttribute){let mt=j.data,Bt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ce=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let _t=0;_t<G.locationSize;_t++)h(G.location+_t,mt.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let _t=0;_t<G.locationSize;_t++)d(G.location+_t);i.bindBuffer(i.ARRAY_BUFFER,X);for(let _t=0;_t<G.locationSize;_t++)C(G.location+_t,St/G.locationSize,pt,ht,Bt*yt,(ce+St/G.locationSize*_t)*yt,Tt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)h(G.location+mt,j.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<G.locationSize;mt++)d(G.location+mt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let mt=0;mt<G.locationSize;mt++)C(G.location+mt,St/G.locationSize,pt,ht,St*yt,St/G.locationSize*mt*yt,Tt)}}else if(V!==void 0){let ht=V[Y];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(G.location,ht);break;case 3:i.vertexAttrib3fv(G.location,ht);break;case 4:i.vertexAttrib4fv(G.location,ht);break;default:i.vertexAttrib1fv(G.location,ht)}}}}M()}function _(){D();for(let B in n){let q=n[B];for(let I in q){let L=q[I];for(let K in L){let z=L[K];for(let V in z)u(z[V].object),delete z[V];delete L[K]}}delete n[B]}}function E(B){if(n[B.id]===void 0)return;let q=n[B.id];for(let I in q){let L=q[I];for(let K in L){let z=L[K];for(let V in z)u(z[V].object),delete z[V];delete L[K]}}delete n[B.id]}function m(B){for(let q in n){let I=n[q];for(let L in I){let K=I[L];if(K[B.id]===void 0)continue;let z=K[B.id];for(let V in z)u(z[V].object),delete z[V];delete K[B.id]}}}function A(B){for(let q in n){let I=n[q],L=B.isInstancedMesh===!0?B.id:0,K=I[L];if(K!==void 0){for(let z in K){let V=K[z];for(let Y in V)u(V[Y].object),delete V[Y];delete K[z]}delete I[L],Object.keys(I).length===0&&delete n[q]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:d,disableUnusedAttributes:M}}function tp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ep(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ln&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let A=m===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Pe&&m!==Xe&&!A&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(It("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:S,maxTextureSize:v,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:T,maxSamples:_,samples:E}}function np(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rn,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||n!==0||s;return s=f,n=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,g){let S=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,h=i.get(p);if(!s||S===null||S.length===0||r&&!d)r?u(null):c();else{let M=r?0:n,C=M*4,T=h.clippingState||null;l.value=T,T=u(S,f,C,g);for(let _=0;_!==C;++_)T[_]=e[_];h.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,f,g,S){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=l.value,S!==!0||d===null){let h=g+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<h)&&(d=new Float32Array(h));for(let C=0,T=g;C!==v;++C,T+=4)a.copy(p[C]).applyMatrix4(M,o),a.normal.toArray(d,T),d[T+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Hc=256,ip=3,sp=20,ch=256,hh=16,rp=3,ap=new O,op=new Kt,Ca=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _a(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ap}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,S=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(op));let d=new Bi(n,s,u);return d.position.copy(o),d.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=S,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hc,Ea(t))}_fromTexture(t,e){t.mapping===Pn||t.mapping===Jn?this._setSize(t.image.length===0?Hc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wa(t,!1,!1),n=Math.log2(t)-ip;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lp(),this._integrationMaterial=cp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-rp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ch*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lp(){return ki("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ch}u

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
	`)}function cp(){return ki("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hh}},`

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
	`)}function hp(){return ki("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sp}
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
	`)}function up(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===oi||g===gs)if(t.has(f)){let S=t.get(f).texture;return o(S,f.mapping)}else{let S=f.image;if(S&&S.height>0){let v=new _s(S.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,S=g===oi||g===gs,v=g===Pn||g===Jn;if(S||v){let d=e.get(f),h=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new Ca(i)),d=S?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let M=f.image;return S&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Ca(i)),d=S?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,g){return g===oi?f.mapping=Pn:g===gs&&(f.mapping=Jn),f}function l(f){let g=0,S=6;for(let v=0;v<S;v++)f[v]!==void 0&&g++;return g===S}function c(f){let g=f.target;g.removeEventListener("dispose",c);let S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let S=e.get(g);S!==void 0&&(e.delete(g),S.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fn("WebGLRenderer: "+n+" extension not supported."),s}}}function fp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(S=>delete s[S]);function o(S){l(S.target)}function l(S){S.index!==null&&t.remove(S.index);for(let d in S.attributes)t.remove(S.attributes[d]);S.removeEventListener("dispose",o),delete s[S.id],a.unregister(S);let v=r.get(S);v&&(t.remove(v),r.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function c(S,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(S){let v=S.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function p(S){let v=S.index,d=S.attributes.position,h=0;if(d===void 0)return;let M=v!==null?v.count:d.count-1,C=d.count>=65535?$i:ji,T=new C(Math.ceil(M/3)*6,1),_=T.array;if(v!==null){let m=v.array;h=v.version;for(let A=0,D=0;A<M;A+=3){let R=m[A+0],B=m[A+1],q=m[A+2];_[D++]=R,_[D++]=B,_[D++]=B,_[D++]=q,_[D++]=q,_[D++]=R}}else{h=d.version;for(let m=0,A=0;m<M;m+=3){let D=m+0,R=m+1,B=m+2;_[A++]=D,_[A++]=R,_[A++]=R,_[A++]=B,_[A++]=B,_[A++]=D}}T.version=h;let E=r.get(S);E&&t.remove(E),r.set(S,T)}function f(S){let v=r.get(S);if(v){let d=S.index;d!==null&&v.version<d.version&&p(S)}else p(S);return r.get(S)}function g(){for(let S in s){let v=s[S].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function pp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*a,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let v=0;for(let d=0;d<g;d++)v+=f[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,t,e){let n=new WeakMap,s=new $t;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==p){let D=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;g===!0&&(C=1),S===!0&&(C=2),v===!0&&(C=3);let T=o.attributes.position.count*C,_=1;T>t.maxTextureSize&&(_=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let E=new Float32Array(T*_*4*p),m=new Xi(E,T,_,p);m.type=Xe,m.needsUpdate=!0;let A=C*4;for(let R=0;R<p;R++){let B=d[R],q=h[R],I=M[R],L=T*_*4*R;for(let K=0;K<B.count;K++){let z=K*A;g===!0&&(s.fromBufferAttribute(B,K),E[L+z+0]=s.x,E[L+z+1]=s.y,E[L+z+2]=s.z,E[L+z+3]=0),S===!0&&(s.fromBufferAttribute(q,K),E[L+z+4]=s.x,E[L+z+5]=s.y,E[L+z+6]=s.z,E[L+z+7]=0),v===!0&&(s.fromBufferAttribute(I,K),E[L+z+8]=s.x,E[L+z+9]=s.y,E[L+z+10]=s.z,E[L+z+11]=I.itemSize===4?s.w:1)}}f={count:p,texture:m,size:new Lt(T,_)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let S=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Sp(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var xp={[_o]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[Co]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Uo]:"AGX_TONE_MAPPING",[Po]:"NEUTRAL_TONE_MAPPING",[Io]:"CUSTOM_TONE_MAPPING"};function yp(i,t,e,n,s,r){let a=new Ne(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Je;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let p=new br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Fe(u,p),g=new ds(-1,1,1,-1,0,1),S=null,v=null,d=!1,h,M=null,C=[],T=!1,_=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let A=0;A<C.length;A++){let D=C[A];D.setSize&&D.setSize(E,m)}},this.setEffects=function(E){C=E,T=C.length>0&&C[0].isRenderPass===!0;let m=a.width,A=a.height;C.length>0&&o===null&&(o=new Ne(m,A,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Ne(m,A,{type:on,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Un(m,A),r===!0&&(c.format=xn,c.type=ci)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<C.length;R++){let B=C[R];B.setSize&&B.setSize(m,A),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(E,m){if(d||E.toneMapping===Sn&&C.length===0)return!1;if(M=m,m!==null){let A=m.width,D=m.height;(a.width!==A||a.height!==D)&&this.setSize(A,D)}return T===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=Sn,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=h,d=!0;let m=performance.now(),A=(m-_)/1e3;_=m;let D=a,R=o;for(let B=0;B<C.length;B++){let q=C[B];q.enabled!==!1&&(q.render(E,R,D,A),q.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(S!==E.outputColorSpace||v!==E.toneMapping){S=E.outputColorSpace,v=E.toneMapping,p.defines={},zt.getTransfer(S)===Qt&&(p.defines.SRGB_TRANSFER="");let B=xp[v];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(M),E.render(f,g),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var uh=new be,dh=new Un(1,1),fh=new ss(1),ph=new Xi,mh=new yr,gh=new ns,Gc=[],zc=[],Jc=new Float32Array(16),Wc=new Float32Array(9),Qc=new Float32Array(4);function Vi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gc[s];if(r===void 0&&(r=new Float32Array(s),Gc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),me(e,n)}}function Tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),me(e,n)}}function _p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),me(e,n)}}function wp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ua(i){return i.version===0&&(i.compareFunction=Go,i.needsUpdate=!0),i}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ua(dh):r=uh,e.setTexture2D(t||r,s)}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mh,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ua(fh):r=gh,e.setTextureCube(t||r,s)}function Lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ph,s)}function kp(i){switch(i){case 5126:return vp;case 35664:return Mp;case 35665:return Ap;case 35666:return Ep;case 35674:return bp;case 35675:return Tp;case 35676:return _p;case 5124:case 35670:return wp;case 35667:case 35671:return Cp;case 35668:case 35672:return Rp;case 35669:case 35673:return Ip;case 5125:return Up;case 36294:return Pp;case 36295:return Dp;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Lp}}function Vp(i,t){i.uniform1fv(this.addr,t)}function qp(i,t){let e=Vi(t,this.size,2);i.uniform2fv(this.addr,e)}function Kp(i,t){let e=Vi(t,this.size,3);i.uniform3fv(this.addr,e)}function Hp(i,t){let e=Vi(t,this.size,4);i.uniform4fv(this.addr,e)}function Gp(i,t){let e=Vi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zp(i,t){let e=Vi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jp(i,t){let e=Vi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wp(i,t){i.uniform1iv(this.addr,t)}function Qp(i,t){i.uniform2iv(this.addr,t)}function Xp(i,t){i.uniform3iv(this.addr,t)}function Yp(i,t){i.uniform4iv(this.addr,t)}function Zp(i,t){i.uniform1uiv(this.addr,t)}function jp(i,t){i.uniform2uiv(this.addr,t)}function $p(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ua(dh):a=uh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function nm(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mh,r[a])}function im(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ua(fh):a=gh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sm(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ph,r[a])}function rm(i){switch(i){case 5126:return Vp;case 35664:return qp;case 35665:return Kp;case 35666:return Hp;case 35674:return Gp;case 35675:return zp;case 35676:return Jp;case 5124:case 35670:return Wp;case 35667:case 35671:return Qp;case 35668:case 35672:return Xp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return jp;case 36295:return $p;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}var nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kp(e.type)}},il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$o=/(\w+)(\])?(\[|\.)?/g;function Xc(i,t){i.seq.push(t),i.map[t.id]=t}function am(i,t,e){let n=i.name,s=n.length;for($o.lastIndex=0;;){let r=$o.exec(n),a=$o.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xc(e,c===void 0?new nl(o,i,t):new il(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new sl(o),Xc(e,p)),e=p}}}var Li=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);am(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var om=37297,lm=0;function cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zc=new Pt;function hm(i){zt._getMatrix(Zc,zt.workingColorSpace,i);let t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(i)){case Qi:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cm(i.getShaderSource(t),o)}else return r}function um(i,t){let e=hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dm={[_o]:"Linear",[wo]:"Reinhard",[Co]:"Cineon",[Ro]:"ACESFilmic",[Uo]:"AgX",[Po]:"Neutral",[Io]:"Custom"};function fm(i,t){let e=dm[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new O;function pm(){zt.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function gm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function $c(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(xm,ym)}function ym(i,t){let e=Ft[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rl(e)}var vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(vm,Mm)}function Mm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Am={[ms]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function Em(i){return Am[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bm={[Jn]:"ENVMAP_MODE_REFRACTION"};function Tm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _m={[To]:"ENVMAP_BLENDING_MULTIPLY",[vc]:"ENVMAP_BLENDING_MIX",[Mc]:"ENVMAP_BLENDING_ADD"};function wm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_m[i.combine]||"ENVMAP_BLENDING_NONE"}function Cm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Em(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tm(e),p=wm(e),f=mm(e),g=gm(r),S=s.createProgram(),v,d,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),d.length>0&&(d+=`
`)):(v=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),d=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Sn?fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,um("linearToOutputTexel",e.outputColorSpace),pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=rl(a),a=$c(a,e),a=th(a,e),o=rl(o),o=$c(o,e),o=th(o,e),a=eh(a),o=eh(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=h+v+a,C=h+d+o,T=Yc(s,s.VERTEX_SHADER,M),_=Yc(s,s.FRAGMENT_SHADER,C);s.attachShader(S,T),s.attachShader(S,_),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function E(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(S)||"",q=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(_)||"",L=B.trim(),K=q.trim(),z=I.trim(),V=!0,Y=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,T,_);else{let G=jc(s,T,"vertex"),j=jc(s,_,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+G+`
`+j)}else L!==""?It("WebGLProgram: Program Info Log:",L):(K===""||z==="")&&(Y=!1);Y&&(R.diagnostics={runnable:V,programLog:L,vertexShader:{log:K,prefix:v},fragmentShader:{log:z,prefix:d}})}s.deleteShader(T),s.deleteShader(_),m=new Li(s,S),A=Sm(s,S)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(S,om)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lm++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=_,this}var Rm=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ol(t),e.set(t,n)),n}},ol=class{constructor(t){this.id=Rm++,this.code=t,this.usedTimes=0}};function Im(i){return i===Wn||i===Ms||i===As}function Um(i,t,e,n,s,r){let a=new Yi,o=new al,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function S(m,A,D,R,B,q){let I=R.fog,L=B.geometry,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=t.get(m.envMap||K,z),Y=f[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&It("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=j!==void 0?j.length:0,St=0;L.morphAttributes.position!==void 0&&(St=1),L.morphAttributes.normal!==void 0&&(St=2),L.morphAttributes.color!==void 0&&(St=3);let qt,X,pt,yt;if(Y){let dt=vn[Y];qt=dt.vertexShader,X=dt.fragmentShader}else{qt=m.vertexShader,X=m.fragmentShader;let dt=o.getVertexShaderStage(m),Nt=o.getFragmentShaderStage(m);o.update(m,dt,Nt),pt=dt.id,yt=Nt.id}let Tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Bt=B.isInstancedMesh===!0,ce=B.isBatchedMesh===!0,_t=!!m.map,Xt=!!m.matcap,ne=!!V,Ht=ne&&V.isPMREMTexture===!0,Se=!!m.aoMap,oe=!!m.lightMap,ke=!!m.bumpMap&&m.wireframe===!1,ie=!!m.normalMap,Ze=!!m.displacementMap,xe=!!m.emissiveMap,De=!!m.metalnessMap,Ve=!!m.roughnessMap,qe=m.anisotropy>0,P=m.clearcoat>0,Ke=m.diffuseRoughness>0,se=m.dispersion>0,re=m.retroreflectivity>0,rt=m.iridescence>0,de=m.sheen>0,wt=m.transmission>0,Dt=qe&&!!m.anisotropyMap,b=P&&!!m.clearcoatMap,x=P&&!!m.clearcoatNormalMap,N=P&&!!m.clearcoatRoughnessMap,$=Ke&&!!m.diffuseRoughnessMap,Z=rt&&!!m.iridescenceMap,it=rt&&!!m.iridescenceThicknessMap,at=de&&!!m.sheenColorMap,W=de&&!!m.sheenRoughnessMap,Q=!!m.specularMap,st=!!m.specularColorMap,xt=!!m.specularIntensityMap,w=wt&&!!m.transmissionMap,J=wt&&!!m.thicknessMap,tt=!!m.gradientMap,nt=!!m.alphaMap,ct=m.alphaTest>0,ut=!!m.alphaHash,Ct=!!m.extensions,et=Sn;m.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ot=Ht?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Et={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:qt,fragmentShader:X,defines:m.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:ce,batchingColor:ce&&B._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&B.instanceColor!==null,instancingMorph:Bt&&B.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:_t,matcap:Xt,envMap:ne,envMapMode:ne&&V.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Ot.length-1:null,envMapSize:Ht?Ot[0].width:null,aoMap:Se,lightMap:oe,bumpMap:ke,normalMap:ie,displacementMap:Ze,emissiveMap:xe,normalMapObjectSpace:ie&&m.normalMapType===bc,normalMapTangentSpace:ie&&m.normalMapType===Aa,packedNormalMap:ie&&m.normalMapType===Aa&&Im(m.normalMap.format),metalnessMap:De,roughnessMap:Ve,anisotropy:qe,anisotropyMap:Dt,clearcoat:P,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:Ke,diffuseRoughnessMap:$,dispersion:se,retroreflection:re,iridescence:rt,iridescenceMap:Z,iridescenceThicknessMap:it,sheen:de,sheenColorMap:at,sheenRoughnessMap:W,specularMap:Q,specularColorMap:st,specularIntensityMap:xt,transmission:wt,transmissionMap:w,thicknessMap:J,gradientMap:tt,opaque:m.transparent===!1&&m.blending===Ni&&m.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ut,combine:m.combine,mapUv:_t&&g(m.map.channel),aoMapUv:Se&&g(m.aoMap.channel),lightMapUv:oe&&g(m.lightMap.channel),bumpMapUv:ke&&g(m.bumpMap.channel),normalMapUv:ie&&g(m.normalMap.channel),displacementMapUv:Ze&&g(m.displacementMap.channel),emissiveMapUv:xe&&g(m.emissiveMap.channel),metalnessMapUv:De&&g(m.metalnessMap.channel),roughnessMapUv:Ve&&g(m.roughnessMap.channel),anisotropyMapUv:Dt&&g(m.anisotropyMap.channel),clearcoatMapUv:b&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:W&&g(m.sheenRoughnessMap.channel),specularMapUv:Q&&g(m.specularMap.channel),specularColorMapUv:st&&g(m.specularColorMap.channel),specularIntensityMapUv:xt&&g(m.specularIntensityMap.channel),transmissionMapUv:w&&g(m.transmissionMap.channel),thicknessMapUv:J&&g(m.thicknessMap.channel),alphaMapUv:nt&&g(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ie||qe),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(_t||nt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&ie===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:_t&&m.map.isVideoTexture===!0&&zt.getTransfer(m.map.colorSpace)===Qt,decodeVideoTextureEmissive:xe&&m.emissiveMap.isVideoTexture===!0&&zt.getTransfer(m.emissiveMap.colorSpace)===Qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Qe,flipSided:m.side===Ie,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ct&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&m.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function v(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)A.push(D),A.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(d(A,m),h(A,m)),A.push(m.customProgramCacheKey),A.join()}function d(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function h(m,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let A=f[m.type],D;if(A){let R=vn[A];D=Fc.clone(R.uniforms)}else D=m.uniforms;return D}function C(m,A){let D=u.get(A);return D!==void 0?++D.usedTimes:(D=new Cm(i,A,m,s),c.push(D),u.set(A,D)),D}function T(m){if(--m.usedTimes===0){let A=c.indexOf(m);c[A]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function _(m){o.remove(m)}function E(){o.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:M,acquireProgram:C,releaseProgram:T,releaseShaderCache:_,programs:c,dispose:E}}function Pm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,S,v,d,h){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:g,material:S,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:h},i[t]=M):(M.id=f.id,M.object=f,M.geometry=g,M.material=S,M.materialVariant=a(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=d,M.group=h),t++,M}function l(f,g,S,v,d,h,M){M.reversedDepth===!0&&(d=-d);let C=o(f,g,S,v,d,h);S.transmission>0?n.push(C):S.transparent===!0?s.push(C):e.push(C)}function c(f,g,S,v,d,h){let M=o(f,g,S,v,d,h);S.transmission>0?n.unshift(M):S.transparent===!0?s.unshift(M):e.unshift(M)}function u(f,g){e.length>1&&e.sort(f||Dm),n.length>1&&n.sort(g||ih),s.length>1&&s.sort(g||ih)}function p(){for(let f=t,g=i.length;f<g;f++){let S=i[f];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function Bm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Kt};break;case"SpotLight":e={position:new O,direction:new O,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Nm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fm=0;function Lm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function km(i){let t=new Om,e=Nm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Yt,a=new Yt;function o(c){let u=0,p=0,f=0,g=0,S=0,v=0,d=0,h=0,M=0,C=0,T=0,_=0,E=0,m=0,A=0,D=0;c.sort(Lm);for(let B=0,q=c.length;B<q;B++){let I=c[B],L=I.color,K=I.intensity,z=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wn?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=L.r*K,p+=L.g*K,f+=L.b*K;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[S]=j,n.sunShadowMap[S]=V;let ht=G.getViewportCount();for(let St=0;St<ht;St++)n.sunShadowMatrix[v+St]=G.getMatrix(St),n.sunShadowCascade[v+St]=G._cascadeData[St];v+=ht,S++}n.sun[g]=Y,g++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=Y,d++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(L).multiplyScalar(K),Y.distance=z,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[M]=Y;let G=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,G.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[M]=G.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=V,m++}M++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(L).multiplyScalar(K),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=Y,C++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let G=I.shadow,j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[h]=j,n.pointShadowMap[h]=V,n.pointShadowMatrix[h]=I.shadow.matrix,E++}n.point[h]=Y,h++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(K),Y.groundColor.copy(I.groundColor).multiplyScalar(K),n.hemi[T]=Y,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=f;let R=n.hash;(R.sunLength!==g||R.directionalLength!==d||R.pointLength!==h||R.spotLength!==M||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==S||R.numDirectionalShadows!==_||R.numPointShadows!==E||R.numSpotShadows!==m||R.numSpotMaps!==A)&&(n.sun.length=g,n.directional.length=d,n.spot.length=M,n.rectArea.length=C,n.point.length=h,n.hemi.length=T,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+A-D,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=d,R.pointLength=h,R.spotLength=M,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=S,R.numDirectionalShadows=_,R.numPointShadows=E,R.numSpotShadows=m,R.numSpotMaps=A,n.version=Fm++)}function l(c,u){let p=0,f=0,g=0,S=0,v=0,d=0,h=u.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let T=c[M];if(T.isSunLight){let _=n.sun[p];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(h),p++}else if(T.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(h),f++}else if(T.isSpotLight){let _=n.spot[S];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(h),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(h),S++}else if(T.isRectAreaLight){let _=n.rectArea[v];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(h),a.identity(),r.copy(T.matrixWorld),r.premultiply(h),a.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let _=n.point[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(h),g++}else if(T.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(h),d++}}}return{setup:o,setupView:l,state:n}}function rh(i){let t=new km(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rh(i),t.set(s,[o])):r>=a.length?(o=new rh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`,Hm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Gm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ah=new Yt,bs=new O,tl=new O;function zm(i,t,e){let n=new Vn,s=new Lt,r=new Lt,a=new $t,o=new Tr,l=new _r,c={},u=e.maxTextureSize,p={[zn]:Ie,[Ie]:zn,[Qe]:Qe},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:qm,fragmentShader:Km}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let S=new Je;S.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(S,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let h=this.type;this.render=function(E,m,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===ec&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),q=i.state;q.setBlending(ri),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let I=h!==this.type;I&&m.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(K=>K.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,K=E.length;L<K;L++){let z=E[L],V=z.shadow;if(V===void 0){It("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Y=V.getFrameExtents();s.multiply(Y),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Oi){if(z.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ne(s.x,s.y,{format:Wn,type:on,minFilter:Re,magFilter:Re,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new Un(s.x,s.y,Xe),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae}else z.isPointLight?(V.map=new _s(s.x),V.map.depthTexture=new ss(s.x,an)):(V.map=new Ne(s.x,s.y),V.map.depthTexture=new Un(s.x,s.y,an)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=mn,this.type===ms?(V.map.depthTexture.compareFunction=G?Ho:Ko,V.map.depthTexture.minFilter=Re,V.map.depthTexture.magFilter=Re):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,A);let ht=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:A.layers;for(let St=0;St<j;St++){let qt=V.getCamera(St);if(z.isPointLight){let X=V.camera,pt=V.matrix,yt=z.distance||X.far;yt!==X.far&&(X.far=yt,X.updateProjectionMatrix()),bs.setFromMatrixPosition(z.matrixWorld),X.position.copy(bs),tl.copy(X.position),tl.add(Hm[St]),X.up.copy(Gm[St]),X.lookAt(tl),X.updateMatrixWorld(),pt.makeTranslation(-bs.x,-bs.y,-bs.z),ah.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ah,X.coordinateSystem,X.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,St),i.clear();else{St===0&&(i.setRenderTarget(V.map),i.clear());let X=V.getViewport(St);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),q.viewport(a)}n=V.getFrustum(St),T(m,A,qt,z,ht,this.type)}V.isPointLightShadow!==!0&&this.type===Oi&&M(V,A),V.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(D,R,B)};function M(E,m){let A=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ne(s.x,s.y,{format:Wn,type:on}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,A,f,v,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,A,g,v,null)}function C(E,m,A,D){let R=null,B=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)R=B;else if(R=A.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let q=R.uuid,I=m.uuid,L=c[q];L===void 0&&(L={},c[q]=L);let K=L[I];K===void 0&&(K=R.clone(),L[I]=K,m.addEventListener("dispose",_)),R=K}if(R.visible=m.visible,R.wireframe=m.wireframe,D===Oi?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:p[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let q=i.properties.get(R);q.light=A}return R}function T(E,m,A,D,R,B){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Oi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let L=t.update(E),K=E.material;if(Array.isArray(K)){let z=L.groups;for(let V=0,Y=z.length;V<Y;V++){let G=z[V],j=K[G.materialIndex];if(j&&j.visible){let ht=C(E,j,D,B);E.onBeforeShadow(i,E,m,A,L,ht,G),i.renderBufferDirect(A,null,L,ht,E,G),E.onAfterShadow(i,E,m,A,L,ht,G)}}}else if(K.visible){let z=C(E,K,D,B);E.onBeforeShadow(i,E,m,A,L,z,null),i.renderBufferDirect(A,null,L,z,E,null),E.onAfterShadow(i,E,m,A,L,z,null)}}let I=E.children;for(let L=0,K=I.length;L<K;L++)T(I[L],m,A,D,R,B)}function _(E){E.target.removeEventListener("dispose",_);for(let A in c){let D=c[A],R=E.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Jm(i,t){function e(){let w=!1,J=new $t,tt=null,nt=new $t(0,0,0,0);return{setMask:function(ct){tt!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ut,Ct,et,Ot){Ot===!0&&(ct*=et,ut*=et,Ct*=et),J.set(ct,ut,Ct,et),nt.equals(J)===!1&&(i.clearColor(ct,ut,Ct,et),nt.copy(J))},reset:function(){w=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let w=!1,J=!1,tt=null,nt=null,ct=null;return{setReversed:function(ut){if(J!==ut){let Ct=t.get("EXT_clip_control");ut?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),J=ut;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return J},setTest:function(ut){ut?mt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(ut){tt!==ut&&!w&&(i.depthMask(ut),tt=ut)},setFunc:function(ut){if(J&&(ut=Oc[ut]),nt!==ut){switch(ut){case ar:i.depthFunc(i.NEVER);break;case or:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case hr:i.depthFunc(i.GEQUAL);break;case ur:i.depthFunc(i.GREATER);break;case dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ut}},setLocked:function(ut){w=ut},setClear:function(ut){ct!==ut&&(ct=ut,J&&(ut=1-ut),i.clearDepth(ut))},reset:function(){w=!1,tt=null,nt=null,ct=null,J=!1}}}function s(){let w=!1,J=null,tt=null,nt=null,ct=null,ut=null,Ct=null,et=null,Ot=null;return{setTest:function(Et){w||(Et?mt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Et){J!==Et&&!w&&(i.stencilMask(Et),J=Et)},setFunc:function(Et,dt,Nt){(tt!==Et||nt!==dt||ct!==Nt)&&(i.stencilFunc(Et,dt,Nt),tt=Et,nt=dt,ct=Nt)},setOp:function(Et,dt,Nt){(ut!==Et||Ct!==dt||et!==Nt)&&(i.stencilOp(Et,dt,Nt),ut=Et,Ct=dt,et=Nt)},setLocked:function(Et){w=Et},setClear:function(Et){Ot!==Et&&(i.clearStencil(Et),Ot=Et)},reset:function(){w=!1,J=null,tt=null,nt=null,ct=null,ut=null,Ct=null,et=null,Ot=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},f={},g=new WeakMap,S=[],v=null,d=!1,h=null,M=null,C=null,T=null,_=null,E=null,m=null,A=new Kt(0,0,0),D=0,R=!1,B=null,q=null,I=null,L=null,K=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Y>=2);let j=null,ht={},St=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),X=new $t().fromArray(St),pt=new $t().fromArray(qt);function yt(w,J,tt,nt){let ct=new Uint8Array(4),ut=i.createTexture();i.bindTexture(w,ut),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<tt;Ct++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(J+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ut}let Tt={};Tt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(_i),ie(!1),Ze(yo),mt(i.CULL_FACE),oe(ri);function mt(w){u[w]!==!0&&(i.enable(w),u[w]=!0)}function Bt(w){u[w]!==!1&&(i.disable(w),u[w]=!1)}function ce(w,J){return w===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[w]===J?!1:(i.bindFramebuffer(w,J),f[w]=J,!0)}function _t(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),f[w]||null}function Xt(w,J){let tt=S,nt=!1;if(w){tt=g.get(J),tt===void 0&&(tt=[],g.set(J,tt));let ct=w.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ct=ct.length;ut<Ct;ut++)tt[ut]=i.COLOR_ATTACHMENT0+ut;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ne(w){return v!==w?(i.useProgram(w),v=w,!0):!1}let Ht={[ai]:i.FUNC_ADD,[ic]:i.FUNC_SUBTRACT,[sc]:i.FUNC_REVERSE_SUBTRACT};Ht[rc]=i.MIN,Ht[ac]=i.MAX;let Se={[oc]:i.ZERO,[lc]:i.ONE,[cc]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[mc]:i.SRC_ALPHA_SATURATE,[fc]:i.DST_COLOR,[uc]:i.DST_ALPHA,[hc]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[pc]:i.ONE_MINUS_DST_COLOR,[dc]:i.ONE_MINUS_DST_ALPHA,[gc]:i.CONSTANT_COLOR,[Sc]:i.ONE_MINUS_CONSTANT_COLOR,[xc]:i.CONSTANT_ALPHA,[yc]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(w,J,tt,nt,ct,ut,Ct,et,Ot,Et){if(w===ri){d===!0&&(Bt(i.BLEND),d=!1);return}if(d===!1&&(mt(i.BLEND),d=!0),w!==nc){if(w!==h||Et!==R){if((M!==ai||_!==ai)&&(i.blendEquation(i.FUNC_ADD),M=ai,_=ai),Et)switch(w){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ao:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Rt("WebGLState: Invalid blending: ",w);break}else switch(w){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ao:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",w);break}C=null,T=null,E=null,m=null,A.set(0,0,0),D=0,h=w,R=Et}return}ct=ct||J,ut=ut||tt,Ct=Ct||nt,(J!==M||ct!==_)&&(i.blendEquationSeparate(Ht[J],Ht[ct]),M=J,_=ct),(tt!==C||nt!==T||ut!==E||Ct!==m)&&(i.blendFuncSeparate(Se[tt],Se[nt],Se[ut],Se[Ct]),C=tt,T=nt,E=ut,m=Ct),(et.equals(A)===!1||Ot!==D)&&(i.blendColor(et.r,et.g,et.b,Ot),A.copy(et),D=Ot),h=w,R=!1}function ke(w,J){w.side===Qe?Bt(i.CULL_FACE):mt(i.CULL_FACE);let tt=w.side===Ie;J&&(tt=!tt),ie(tt),w.blending===Ni&&w.transparent===!1?oe(ri):oe(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let nt=w.stencilWrite;o.setTest(nt),nt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),De(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(w){B!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),B=w)}function Ze(w){w!==$l?(mt(i.CULL_FACE),w!==q&&(w===yo?i.cullFace(i.BACK):w===tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),q=w}function xe(w){w!==I&&(V&&i.lineWidth(w),I=w)}function De(w,J,tt){w?(mt(i.POLYGON_OFFSET_FILL),(L!==J||K!==tt)&&(L=J,K=tt,a.getReversed()&&(J=-J,tt=-tt),i.polygonOffset(J,tt))):Bt(i.POLYGON_OFFSET_FILL)}function Ve(w){w?mt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function qe(w){w===void 0&&(w=i.TEXTURE0+z-1),j!==w&&(i.activeTexture(w),j=w)}function P(w,J,tt){tt===void 0&&(j===null?tt=i.TEXTURE0+z-1:tt=j);let nt=ht[tt];nt===void 0&&(nt={type:void 0,texture:void 0},ht[tt]=nt),(nt.type!==w||nt.texture!==J)&&(j!==tt&&(i.activeTexture(tt),j=tt),i.bindTexture(w,J||Tt[w]),nt.type=w,nt.texture=J)}function Ke(){let w=ht[j];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(w){Rt("WebGLState:",w)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(w){Rt("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){Rt("WebGLState:",w)}}function de(){try{i.texSubImage3D(...arguments)}catch(w){Rt("WebGLState:",w)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Rt("WebGLState:",w)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Rt("WebGLState:",w)}}function b(){try{i.texStorage2D(...arguments)}catch(w){Rt("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){Rt("WebGLState:",w)}}function N(){try{i.texImage2D(...arguments)}catch(w){Rt("WebGLState:",w)}}function $(){try{i.texImage3D(...arguments)}catch(w){Rt("WebGLState:",w)}}function Z(w){return p[w]!==void 0?p[w]:i.getParameter(w)}function it(w,J){p[w]!==J&&(i.pixelStorei(w,J),p[w]=J)}function at(w){X.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),X.copy(w))}function W(w){pt.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),pt.copy(w))}function Q(w,J){let tt=c.get(J);tt===void 0&&(tt=new WeakMap,c.set(J,tt));let nt=tt.get(w);nt===void 0&&(nt=i.getUniformBlockIndex(J,w.name),i.uniformBlockBinding(J,nt,nt),tt.set(w,nt))}function st(w,J,tt){let ct=c.get(J).get(w);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},j=null,ht={},f={},l={},g=new WeakMap,S=[],v=null,d=!1,h=null,M=null,C=null,T=null,_=null,E=null,m=null,A=new Kt(0,0,0),D=0,R=!1,B=null,q=null,I=null,L=null,K=null,X.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Bt,bindFramebuffer:ce,getBoundFramebuffer:_t,drawBuffers:Xt,useProgram:ne,setBlending:oe,setMaterial:ke,setFlipSided:ie,setCullFace:Ze,setLineWidth:xe,setPolygonOffset:De,setScissorTest:Ve,activeTexture:qe,bindTexture:P,unbindTexture:Ke,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:N,texImage3D:$,pixelStorei:it,getParameter:Z,updateUBOMapping:Q,uniformBlockBinding:st,texStorage2D:b,texStorage3D:x,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:at,viewport:W,reset:xt}}function Wm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap,p=new Set,f,g=new WeakMap,S=new Set,v=new FinalizationRegistry(b=>S.delete(b)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(b,x){return d?new OffscreenCanvas(b,x):Ci("canvas")}function M(b,x,N){let $=1,Z=Dt(b);if((Z.width>N||Z.height>N)&&($=N/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let it=Math.floor($*Z.width),at=Math.floor($*Z.height);f===void 0&&(f=h(it,at));let W=x?h(it,at):f;return W.width=it,W.height=at,W.getContext("2d").drawImage(b,0,0,it,at),It("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+it+"x"+at+")."),W}else return"data"in b&&It("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function C(b){return b.type===Xe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function T(b){i.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,x,N,$,Z,it=!1){if(b!==null){if(i[b]!==void 0)return i[b];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let at;$&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=x;if(x===i.RED&&(N===i.FLOAT&&(W=i.R32F),N===i.HALF_FLOAT&&(W=i.R16F),N===i.UNSIGNED_BYTE&&(W=i.R8),N===i.UNSIGNED_SHORT&&at&&(W=at.R16_EXT),N===i.SHORT&&at&&(W=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.R8UI),N===i.UNSIGNED_SHORT&&(W=i.R16UI),N===i.UNSIGNED_INT&&(W=i.R32UI),N===i.BYTE&&(W=i.R8I),N===i.SHORT&&(W=i.R16I),N===i.INT&&(W=i.R32I)),x===i.RG&&(N===i.FLOAT&&(W=i.RG32F),N===i.HALF_FLOAT&&(W=i.RG16F),N===i.UNSIGNED_BYTE&&(W=i.RG8),N===i.UNSIGNED_SHORT&&at&&(W=at.RG16_EXT),N===i.SHORT&&at&&(W=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RG8UI),N===i.UNSIGNED_SHORT&&(W=i.RG16UI),N===i.UNSIGNED_INT&&(W=i.RG32UI),N===i.BYTE&&(W=i.RG8I),N===i.SHORT&&(W=i.RG16I),N===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGB8UI),N===i.UNSIGNED_SHORT&&(W=i.RGB16UI),N===i.UNSIGNED_INT&&(W=i.RGB32UI),N===i.BYTE&&(W=i.RGB8I),N===i.SHORT&&(W=i.RGB16I),N===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),N===i.UNSIGNED_INT&&(W=i.RGBA32UI),N===i.BYTE&&(W=i.RGBA8I),N===i.SHORT&&(W=i.RGBA16I),N===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&at&&(W=at.RGB16_EXT),N===i.SHORT&&at&&(W=at.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){let Q=it?Qi:zt.getTransfer(Z);N===i.FLOAT&&(W=i.RGBA32F),N===i.HALF_FLOAT&&(W=i.RGBA16F),N===i.UNSIGNED_BYTE&&(W=Q===Qt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&at&&(W=at.RGBA16_EXT),N===i.SHORT&&at&&(W=at.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function m(b,x){let N;return b?x===null||x===an||x===ci?N=i.DEPTH24_STENCIL8:x===Xe?N=i.DEPTH32F_STENCIL8:x===Fi&&(N=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===an||x===ci?N=i.DEPTH_COMPONENT24:x===Xe?N=i.DEPTH_COMPONENT32F:x===Fi&&(N=i.DEPTH_COMPONENT16),N}function A(b,x){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==ae&&b.minFilter!==Re?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function D(b){let x=new WeakRef(b);n.get(b).__ref=x,S.add(x),v.register(b,x,x)}function R(b){let x=n.get(b).__ref;x!==void 0&&(S.delete(x),v.unregister(x))}function B(b){I(b.target)}function q(b){L(b.target)}function I(b){b.removeEventListener("dispose",B),R(b),z(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&p.delete(b)}function L(b){b.removeEventListener("dispose",q),R(b),Y(b)}function K(){for(let b of S){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?L(x):I(x))}S.clear(),p.clear()}function z(b){let x=n.get(b);if(x.__webglInit===void 0)return;let N=b.source,$=g.get(N);if($){let Z=$[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&V(b),Object.keys($).length===0&&g.delete(N)}n.remove(b)}function V(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let N=b.source,$=g.get(N);delete $[x.__cacheKey],a.memory.textures--}function Y(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let N=b.depthTexture;if(N&&N.renderTarget===b&&I(N),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let it=0;it<x.__webglFramebuffer[Z].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[Z][it]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let $=b.textures;for(let Z=0,it=$.length;Z<it;Z++){let at=n.get($[Z]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove($[Z])}n.remove(b)}let G=0;function j(){G=0}function ht(){return G}function St(b){G=b}function qt(){let b=G;return b>=s.maxTextures&&It("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function X(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function pt(b,x){let N=n.get(b);if(b.isVideoTexture&&de(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let $=b.image;if($===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(N,b,x);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function yt(b,x){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){oe(N,b,x);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Tt(b,x){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){oe(N,b,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function mt(b,x){let N=n.get(b);if(b.version>0&&N.__version!==b.version){ke(N,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let Bt={[fr]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},ce={[ae]:i.NEAREST,[kr]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},_t={[_c]:i.NEVER,[Go]:i.ALWAYS,[wc]:i.LESS,[Ko]:i.LEQUAL,[Cc]:i.EQUAL,[Ho]:i.GEQUAL,[Rc]:i.GREATER,[Ic]:i.NOTEQUAL};function Xt(b,x){let N=x.magFilter,$=x.minFilter;if(x.type===Xe&&x.format!==mn&&x.format!==xn&&t.has("OES_texture_float_linear")===!1&&((N!==ae||$!==ae&&$!==kr)&&fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=ae,$=$!==ae&&$!==Re&&x.mipmaps.length>0?kr:ae),i.texParameteri(b,i.TEXTURE_WRAP_S,Bt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Bt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Bt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ce[N]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ce[$]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ae||x.minFilter!==Bo&&x.minFilter!==li||x.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(b,x){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",B),D(x));let $=x.source,Z=g.get($);Z===void 0&&(Z={},g.set($,Z));let it=X(x);if(it!==b.__cacheKey){Z[it]===void 0&&(Z[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Z[it].usedTimes++;let at=Z[b.__cacheKey];at!==void 0&&(Z[b.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),b.__cacheKey=it,b.__webglTexture=Z[it].texture}return N}function Ht(b,x,N){return Math.floor(Math.floor(b/N)/x)}function Se(b,x,N,$){let it=b.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,$,x.data);else{it.sort((xt,w)=>xt.start-w.start);let at=0;for(let xt=1;xt<it.length;xt++){let w=it[at],J=it[xt],tt=w.start+w.count,nt=Ht(J.start,x.width,4),ct=Ht(w.start,x.width,4);J.start<=tt+1&&nt===ct&&Ht(J.start+J.count-1,x.width,4)===nt?w.count=Math.max(w.count,J.start+J.count-w.start):(++at,it[at]=J)}it.length=at+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,w=it.length;xt<w;xt++){let J=it[xt],tt=Math.floor(J.start/4),nt=Math.ceil(J.count/4),ct=tt%x.width,ut=Math.floor(tt/x.width),Ct=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ct,ut,Ct,et,N,$,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(b,x,N){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);let Z=ne(b,x),it=x.source;e.bindTexture($,b.__webglTexture,i.TEXTURE0+N);let at=n.get(it);if(it.version!==at.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=zt.getPrimaries(zt.workingColorSpace),Ot=x.colorSpace===Dn?null:zt.getPrimaries(x.colorSpace),Et=x.colorSpace===Dn||et===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=M(x.image,!1,s.maxTextureSize);Q=wt(x,Q);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),w=E(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Xt($,x);let J,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||Z===!0,ut=it.dataReady,Ct=A(x,Q);if(x.isDepthTexture)w=m(x.format===xn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,w,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,w,Q.width,Q.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,tt[0].width,tt[0].height);for(let et=0,Ot=tt.length;et<Ot;et++)J=tt[et],nt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,st,xt,J.data):e.texImage2D(i.TEXTURE_2D,et,w,J.width,J.height,0,st,xt,J.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,Q.width,Q.height),ut&&Se(x,Q,st,xt)):e.texImage2D(i.TEXTURE_2D,0,w,Q.width,Q.height,0,st,xt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,w,tt[0].width,tt[0].height,Q.depth);for(let et=0,Ot=tt.length;et<Ot;et++)if(J=tt[et],x.format!==ln)if(st!==null)if(nt){if(ut)if(x.layerUpdates.size>0){let Et=jo(J.width,J.height,x.format,x.type);for(let dt of x.layerUpdates){let Nt=J.data.subarray(dt*Et/J.data.BYTES_PER_ELEMENT,(dt+1)*Et/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,dt,J.width,J.height,1,st,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,J.width,J.height,Q.depth,st,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,w,J.width,J.height,Q.depth,0,J.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,J.width,J.height,Q.depth,st,xt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,w,J.width,J.height,Q.depth,0,st,xt,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,tt[0].width,tt[0].height);for(let et=0,Ot=tt.length;et<Ot;et++)J=tt[et],x.format!==ln?st!==null?nt?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,st,J.data):e.compressedTexImage2D(i.TEXTURE_2D,et,w,J.width,J.height,0,J.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,st,xt,J.data):e.texImage2D(i.TEXTURE_2D,et,w,J.width,J.height,0,st,xt,J.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,w,Q.width,Q.height,Q.depth),ut)if(x.layerUpdates.size>0){let et=jo(Q.width,Q.height,x.format,x.type);for(let Ot of x.layerUpdates){let Et=Q.data.subarray(Ot*et/Q.data.BYTES_PER_ELEMENT,(Ot+1)*et/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,Q.width,Q.height,1,st,xt,Et)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,st,xt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Q.width,Q.height,Q.depth,0,st,xt,Q.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ct,w,Q.width,Q.height,Q.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,st,xt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,w,Q.width,Q.height,Q.depth,0,st,xt,Q.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Ct,w,Q.width,Q.height);else{let et=Q.width,Ot=Q.height;for(let Et=0;Et<Ct;Et++)e.texImage2D(i.TEXTURE_2D,Et,w,et,Ot,0,st,xt,null),et>>=1,Ot>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==et){et.appendChild(Q),p.add(x),et.onpaint=Nt=>{let he=Nt.changedElements;for(let je of p)he.includes(je.image)&&(je.needsUpdate=!0)},et.requestPaint();return}let Ot;try{Ot=et.getElementImageDefaultSize(Q)}catch(Nt){if(Nt.name!=="InvalidStateError")throw Nt;et.requestPaint();return}let Et=Math.ceil(Ot.width),dt=Math.ceil(Ot.height);if(Et===0||dt===0)return;(ct||b.__width!==Et||b.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Et,b.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Et,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,w,et.width,et.height)}for(let et=0,Ot=tt.length;et<Ot;et++)J=tt[et],nt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,J):e.texImage2D(i.TEXTURE_2D,et,w,st,xt,J);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Q);e.texStorage2D(i.TEXTURE_2D,Ct,w,et.width,et.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Q)}else e.texImage2D(i.TEXTURE_2D,0,w,st,xt,Q);C(x)&&x.mipmapsAutoUpdate===!0&&T($),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ke(b,x,N){if(x.image.length!==6)return;let $=ne(b,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let it=n.get(Z);if(Z.version!==it.__version||$===!0){e.activeTexture(i.TEXTURE0+N);let at=zt.getPrimaries(zt.workingColorSpace),W=x.colorSpace===Dn?null:zt.getPrimaries(x.colorSpace),Q=x.colorSpace===Dn||at===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let dt=0;dt<6;dt++)!st&&!xt?w[dt]=M(x.image[dt],!0,s.maxCubemapSize):w[dt]=xt?x.image[dt].image:x.image[dt],w[dt]=wt(x,w[dt]);let J=w[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=E(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ut=x.isVideoTexture!==!0,Ct=it.__version===void 0||$===!0,et=Z.dataReady,Ot=A(x,J);Xt(i.TEXTURE_CUBE_MAP,x);let Et;if(x.isDepthTexture){if(ct=m(x.format===xn,x.type),Ct)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,J.width,J.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,J.width,J.height,0,tt,nt,null)}else if(st){ut&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ct,J.width,J.height);for(let dt=0;dt<6;dt++){Et=w[dt].mipmaps;for(let Nt=0;Nt<Et.length;Nt++){let he=Et[Nt];x.format!==ln?tt!==null?ut?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,ct,he.width,he.height,0,he.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(Et=x.mipmaps,ut&&Ct){Et.length>0&&Ot++;let dt=Dt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ct,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(xt){ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,w[dt].width,w[dt].height,tt,nt,w[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,w[dt].width,w[dt].height,0,tt,nt,w[dt].data);for(let Nt=0;Nt<Et.length;Nt++){let je=Et[Nt].image[dt].image;ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,je.width,je.height,tt,nt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,ct,je.width,je.height,0,tt,nt,je.data)}}else{ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,nt,w[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,tt,nt,w[dt]);for(let Nt=0;Nt<Et.length;Nt++){let he=Et[Nt];ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,tt,nt,he.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,ct,tt,nt,he.image[dt])}}}C(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),it.__version=Z.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ie(b,x,N,$,Z,it){let at=r.convert(N.format,N.colorSpace),W=r.convert(N.type),Q=E(N.internalFormat,at,W,N.normalized,N.colorSpace),st=n.get(x),xt=n.get(N);if(xt.__renderTarget=x,!st.__hasExternalTextures){let w=Math.max(1,x.width>>it),J=Math.max(1,x.height>>it);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,it,Q,w,J,x.depth,0,at,W,null):e.texImage2D(Z,it,Q,w,J,0,at,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,xt.__webglTexture,0,re(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(b,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let $=x.depthTexture,Z=$&&$.isDepthTexture?$.type:null,it=m(x.stencilBuffer,Z),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),it,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,b)}else{let $=x.textures;for(let Z=0;Z<$.length;Z++){let it=$[Z],at=r.convert(it.format,it.colorSpace),W=r.convert(it.type),Q=E(it.internalFormat,at,W,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),Q,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(b,x,N){let $=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(x.depthTexture);Z.__renderTarget=x;let it=$?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),$?mt(x.depthTexture,0):pt(x.depthTexture,0);let at=Z.__webglTexture,W=re(x),Q=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,st=x.depthTexture.format===xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===mn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Q,at,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,st,Q,at,0);else if(x.depthTexture.format===xn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Q,at,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,st,Q,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(b){let x=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=$}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)xe(x.__webglFramebuffer[$],b,$);else b.texture.mipmaps.length>0?xe(x.__webglFramebuffer[0],b,0):xe(x.__webglFramebuffer,b,0);else if(N){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),Ze(x.__webglDepthbuffer[$],b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ze(x.__webglDepthbuffer,b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(b,x,N){let $=n.get(b);x!==void 0&&ie($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&De(b)}function qe(b){let x=b.texture,N=n.get(b),$=n.get(x);b.addEventListener("dispose",q),D(b);let Z=b.textures,it=b.isWebGLCubeRenderTarget===!0,at=Z.length>1;if(at||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,a.memory.textures++),it){N.__webglFramebuffer=[];for(let W=0;W<6;W++)if(x.mipmaps.length>0){N.__webglFramebuffer[W]=[];for(let Q=0;Q<x.mipmaps.length;Q++)N.__webglFramebuffer[W][Q]=i.createFramebuffer()}else N.__webglFramebuffer[W]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let W=0;W<x.mipmaps.length;W++)N.__webglFramebuffer[W]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(at)for(let W=0,Q=Z.length;W<Q;W++){let st=n.get(Z[W]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&rt(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let W=0;W<Z.length;W++){let Q=Z[W];N.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[W]);let st=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),w=E(Q.internalFormat,st,xt,Q.normalized,Q.colorSpace,b.isXRRenderTarget===!0),J=re(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,w,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,N.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,x);for(let W=0;W<6;W++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)ie(N.__webglFramebuffer[W][Q],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q);else ie(N.__webglFramebuffer[W],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);C(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let W=0,Q=Z.length;W<Q;W++){let st=Z[W],xt=n.get(st),w=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(w=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,xt.__webglTexture),Xt(w,st),ie(N.__webglFramebuffer,b,st,i.COLOR_ATTACHMENT0+W,w,0),C(st)&&T(w)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(W=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,$.__webglTexture),Xt(W,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)ie(N.__webglFramebuffer[Q],b,x,i.COLOR_ATTACHMENT0,W,Q);else ie(N.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,W,0);C(x)?T(W):x.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&De(b)}function P(b){let x=b.textures;for(let N=0,$=x.length;N<$;N++){let Z=x[N];if(C(Z)&&Z.mipmapsAutoUpdate===!0){let it=_(b),at=n.get(Z).__webglTexture;e.bindTexture(it,at),T(it),e.unbindTexture()}}}let Ke=[];function se(b){if(b.samples>0){if(rt(b)===!1){let x=b.textures,N=b.width,$=b.height,Z=i.COLOR_BUFFER_BIT,it=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(b),W=x.length>1;if(W)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,Z,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+st),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ke.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(b){return Math.min(s.maxSamples,b.samples)}function rt(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(b){let x=a.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function wt(b,x){let N=b.colorSpace,$=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Wi&&N!==Dn&&(zt.getTransfer(N)===Qt?($!==ln||Z!==Pe)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",N)),x}function Dt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=St,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=Ve,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=rt,this.dispose=K}function Qm(i,t){function e(n,s=Dn){let r,a=zt.getTransfer(s);if(n===Pe)return i.UNSIGNED_BYTE;if(n===qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oo)return i.BYTE;if(n===No)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===Vr)return i.INT;if(n===an)return i.UNSIGNED_INT;if(n===Xe)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===ko)return i.ALPHA;if(n===Vo)return i.RGB;if(n===ln)return i.RGBA;if(n===mn)return i.DEPTH_COMPONENT;if(n===xn)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Hr)return i.RED_INTEGER;if(n===Wn)return i.RG;if(n===Gr)return i.RG_INTEGER;if(n===zr)return i.RGBA_INTEGER;if(n===Ss||n===xs||n===ys||n===vs)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ss)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ss)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===Wr||n===Qr||n===Xr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===Zr||n===jr||n===$r||n===ta||n===Ms||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yr||n===Zr)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$r)return r.COMPRESSED_R11_EAC;if(n===ta)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ms)return r.COMPRESSED_RG11_EAC;if(n===ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===Sa||n===xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===va||n===As||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===As)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:Xm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,f=null,g=null,S=null,v=typeof XRWebGLBinding<"u",d=new ll,h={},M=e.getContextAttributes(),C=null,T=null,_=[],E=[],m=new Lt,A=null,D=null,R=new ye;R.viewport=new $t;let B=new ye;B.viewport=new $t;let q=[R,B],I=new Lr,L=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pt=_[X];return pt===void 0&&(pt=new Ui,_[X]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(X){let pt=_[X];return pt===void 0&&(pt=new Ui,_[X]=pt),pt.getGripSpace()},this.getHand=function(X){let pt=_[X];return pt===void 0&&(pt=new Ui,_[X]=pt),pt.getHandSpace()};function z(X){let pt=E.indexOf(X.inputSource);if(pt===-1)return;let yt=_[pt];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let X=0;X<_.length;X++){let pt=E[X];pt!==null&&(E[X]=null,_[X].disconnect(pt))}L=null,K=null,d.reset();for(let X in h)delete h[X];if(t.setRenderTarget(C),g=null,f=null,p=null,s=null,T=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(m.width,m.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Tt=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?xn:mn,Tt=M.stencil?ci:an);let Bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Ne(f.textureWidth,f.textureHeight,{format:ln,type:Pe,depthTexture:new Un(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Ne(g.framebufferWidth,g.framebufferHeight,{format:ln,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(X){for(let pt=0;pt<X.removed.length;pt++){let yt=X.removed[pt],Tt=E.indexOf(yt);Tt>=0&&(E[Tt]=null,_[Tt].disconnect(yt))}for(let pt=0;pt<X.added.length;pt++){let yt=X.added[pt],Tt=E.indexOf(yt);if(Tt===-1){for(let Bt=0;Bt<_.length;Bt++)if(Bt>=E.length){E.push(yt),Tt=Bt;break}else if(E[Bt]===null){E[Bt]=yt,Tt=Bt;break}if(Tt===-1)break}let mt=_[Tt];mt&&mt.connect(yt)}}function G(X,pt){pt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let pt=X.near,yt=X.far;d.texture!==null&&(d.depthNear>0&&(pt=d.depthNear),d.depthFar>0&&(yt=d.depthFar)),I.near=B.near=R.near=pt,I.far=B.far=R.far=yt,(L!==I.near||K!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,K=I.far),I.layers.mask=X.layers.mask|6,R.layers.mask=I.layers.mask&-5,B.layers.mask=I.layers.mask&-3;let Tt=X.parent,mt=I.cameras;G(I,Tt);for(let Bt=0;Bt<mt.length;Bt++)G(mt[Bt],Tt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),j(X,I,Tt)};function j(X,pt,yt){yt===null?X.matrix.copy(pt.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(pt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pt.projectionMatrix),X.projectionMatrixInverse.copy(pt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(X){return h[X]};let ht=null;function St(X,pt){if(u=pt.getViewerPose(c||a),S=pt,u!==null){let yt=u.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let Tt=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,Tt=!0);for(let _t=0;_t<yt.length;_t++){let Xt=yt[_t],ne=null;if(g!==null)ne=g.getViewport(Xt);else{let Se=p.getViewSubImage(f,Xt);ne=Se.viewport,_t===0&&(t.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(T))}let Ht=q[_t];Ht===void 0&&(Ht=new ye,Ht.layers.enable(_t),Ht.viewport=new $t,q[_t]=Ht),Ht.matrix.fromArray(Xt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Xt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ne.x,ne.y,ne.width,ne.height),_t===0&&(I.matrix.copy(Ht.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Tt===!0&&I.cameras.push(Ht)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let _t=p.getDepthInformation(yt[0]);_t&&_t.isValid&&_t.texture&&d.init(_t,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let _t=0;_t<yt.length;_t++){let Xt=yt[_t].camera;if(Xt){let ne=h[Xt];ne||(ne=new rs,h[Xt]=ne);let Ht=p.getCameraImage(Xt);ne.sourceTexture=Ht}}}}for(let yt=0;yt<_.length;yt++){let Tt=E[yt],mt=_[yt];Tt!==null&&mt!==void 0&&mt.update(Tt,pt,c||a)}ht&&ht(X,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),S=null}let qt=new oh;qt.setAnimationLoop(St),this.setAnimationLoop=function(X){ht=X},this.dispose=function(){}}},Zm=new Yt,Sh=new Pt;Sh.set(-1,0,0,0,1,0,0,0,1);function jm(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Xo(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,M,C,T){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),p(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),f(d,h),h.isMeshPhysicalMaterial&&g(d,h,T)):h.isMeshMatcapMaterial?(r(d,h),S(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),v(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?l(d,h,M,C):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===Ie&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===Ie&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let M=t.get(h),C=M.envMap,T=M.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Sh),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,M,C){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*M,d.scale.value=C*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function f(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function g(d,h,M){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ie&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function S(d,h){h.matcap&&(d.matcap.value=h.matcap)}function v(d,h){let M=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $m(i,t,e,n){let s={},r={};function a(M,C){let T=C.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,C){let T=s[M.id];T===void 0&&(S(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",d));let _=C.program;n.updateUBOMapping(M,_);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let C=i.createBuffer(),T=M.__size,_=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],T=M.uniforms,_=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,m=T.length;E<m;E++){let A=T[E];if(Array.isArray(A))for(let D=0,R=A.length;D<R;D++)u(A[D],E,D,_);else u(A,E,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,C,T,_){if(f(M,C,T,_)===!0){let E=M.__offset,m=M.value;if(Array.isArray(m)){let A=0;for(let D=0;D<m.length;D++){let R=m[D],B=v(R,!0);p(R,M.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function p(M,C,T){typeof M=="number"||typeof M=="boolean"?C[T]=M:M.isMatrix3?(C[T]=M.elements[0],C[T+1]=M.elements[1],C[T+2]=M.elements[2],C[T+3]=0,C[T+4]=M.elements[3],C[T+5]=M.elements[4],C[T+6]=M.elements[5],C[T+7]=0,C[T+8]=M.elements[6],C[T+9]=M.elements[7],C[T+10]=M.elements[8],C[T+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-T),T):M.toArray(C,T)}function f(M,C,T,_){let E=M.value,m=C+"_"+T;if(Array.isArray(E)){_[m]===void 0&&(_[m]=[]);let A=_[m],D=!1;for(let R=0;R<E.length;R++)g(E[R],A,R)===!0&&(D=!0);return D}return g(E,_,m)}function g(M,C,T){if(C[T]===void 0)return typeof M=="number"||typeof M=="boolean"?C[T]=M:ArrayBuffer.isView(M)?C[T]=M.slice():C[T]=M.clone(),!0;{let _=C[T];if(typeof M=="number"||typeof M=="boolean"){if(_!==M)return C[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(_.equals(M)===!1)return _.copy(M),!0}}return!1}function S(M){let C=M.uniforms,T=0,_=16;for(let m=0,A=C.length;m<A;m++){let D=Array.isArray(C[m])?C[m]:[C[m]];for(let R=0,B=D.length;R<B;R++){let q=D[R],I=Array.isArray(q.value)?q.value:[q.value],L=Array.isArray(C[m])||Array.isArray(q.value),K=T;for(let V=0,Y=I.length;V<Y;V++){let G=I[V],j=v(G,L),ht=T%_,St=ht%j.boundary,qt=ht+St;T+=St,qt!==0&&_-qt<j.storage&&(T+=_-qt),V===0&&(K=T),T+=j.storage}let z=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new z((T-K)/Float32Array.BYTES_PER_ELEMENT),q.__offset=K}}let E=T%_;return E>0&&(T+=_-E),M.__size=T,M.__cache={},this}function v(M,C){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):It("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function d(M){let C=M.target;C.removeEventListener("dispose",d),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function h(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:h}}var tg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function eg(){return yn===null&&(yn=new Mr(tg,16,16,Wn,on),yn.name="DFG_LUT",yn.minFilter=Re,yn.magFilter=Re,yn.wrapS=dn,yn.wrapT=dn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var Ra=class{constructor(t={}){let{canvas:e=Pc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Pe}=t;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let v=g,d=new Set([zr,Gr,Hr]),h=new Set([Pe,an,Fi,ci,qr,Kr]),M=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,m=[],A=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,q=null,I=null,L=null,K=null;this._outputColorSpace=Ce;let z=0,V=0,Y=null,G=-1,j=null,ht=new $t,St=new $t,qt=null,X=new Kt(0),pt=0,yt=e.width,Tt=e.height,mt=1,Bt=null,ce=null,_t=new $t(0,0,yt,Tt),Xt=new $t(0,0,yt,Tt),ne=!1,Ht=new Vn,Se=new Ar,oe=!1,ke=!1,ie=new Yt,Ze=new O,xe=new $t,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function qe(){return Y===null?mt:1}let P=n;function Ke(y,U){return e.getContext(y,U)}let se,re,rt,de,wt,Dt,b,x,N,$,Z,it,at,W,Q,st,xt,w,J,tt,nt,ct,ut;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",dt,!1),P===null){let U="webgl2";if(P=Ke(U,y),P===null)throw Ke(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(y){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Rt("WebGLRenderer: "+y.message),y}function Ct(){se=new dp(P),se.init(),nt=new Qm(P,se),re=new ep(P,se,t,nt),rt=new Jm(P,se),re.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),I=P.createFramebuffer(),L=P.createFramebuffer(),K=P.createFramebuffer(),de=new mp(P),wt=new Pm,Dt=new Wm(P,se,rt,wt,re,nt,de),b=new up(R),x=new fu(P),ct=new $f(P,x),N=new fp(P,x,de,ct),$=new Sp(P,N,x,ct,de),w=new gp(P,re,Dt),Q=new np(wt),Z=new Um(R,b,se,re,ct,Q),it=new jm(R,wt),at=new Bm,W=new Vm(se),xt=new jf(R,b,rt,$,S,l),st=new zm(R,$,re),ut=new $m(P,de,re,rt),J=new tp(P,se,de),tt=new pp(P,se,de),de.programs=Z.programs,R.capabilities=re,R.extensions=se,R.properties=wt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=de}v!==Pe&&(D=new yp(v,e.width,e.height,o,s,r));let et=new cl(R,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=se.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=se.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(y){y===void 0||y===mt||(mt=y,this.setSize(yt,Tt,!1))},this.getSize=function(y){return y.set(yt,Tt)},this.setSize=function(y,U,H=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=y,Tt=U,e.width=Math.floor(y*mt),e.height=Math.floor(U*mt),H===!0&&(e.style.width=y+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(yt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(y,U,H){yt=y,Tt=U,mt=H,e.width=Math.floor(y*H),e.height=Math.floor(U*H),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(v===Pe){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ht)},this.getViewport=function(y){return y.copy(_t)},this.setViewport=function(y,U,H,F){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,U,H,F),rt.viewport(ht.copy(_t).multiplyScalar(qe()).round())},this.getScissor=function(y){return y.copy(Xt)},this.setScissor=function(y,U,H,F){y.isVector4?Xt.set(y.x,y.y,y.z,y.w):Xt.set(y,U,H,F),rt.scissor(St.copy(Xt).multiplyScalar(qe()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){rt.setScissorTest(ne=y)},this.setOpaqueSort=function(y){Bt=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,H=!0){let F=0;if(y){let k=!1;if(Y!==null){let ot=Y.texture.format;k=d.has(ot)}if(k){let ot=Y.texture.type,vt=h.has(ot),lt=xt.getClearColor(),gt=xt.getClearAlpha(),bt=lt.r,Ut=lt.g,Gt=lt.b;vt?(M[0]=bt,M[1]=Ut,M[2]=Gt,M[3]=gt,P.clearBufferuiv(P.COLOR,0,M)):(C[0]=bt,C[1]=Ut,C[2]=Gt,C[3]=gt,P.clearBufferiv(P.COLOR,0,C))}else F|=P.COLOR_BUFFER_BIT}U&&(F|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),q=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),D!==null&&D.dispose(),xt.dispose(),at.dispose(),W.dispose(),Dt.dispose(),wt.dispose(),b.dispose(),$.dispose(),N.dispose(),ct.dispose(),ut.dispose(),Z.dispose(),et.dispose(),et.removeEventListener("sessionstart",dl),et.removeEventListener("sessionend",fl),Qn.stop()};function Ot(y){y.preventDefault(),Jo("WebGLRenderer: Context Lost."),B=!0}function Et(){Jo("WebGLRenderer: Context Restored."),B=!1;let y=de.autoReset,U=st.enabled,H=st.autoUpdate,F=st.needsUpdate,k=st.type;Ct(),de.autoReset=y,st.enabled=U,st.autoUpdate=H,st.needsUpdate=F,st.type=k}function dt(y){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Nt(y){let U=y.target;U.removeEventListener("dispose",Nt),he(U)}function he(y){je(y),wt.remove(y)}function je(y){let U=wt.get(y).programs;U!==void 0&&(U.forEach(function(H){Z.releaseProgram(H)}),(y.isShaderMaterial||y.isNodeMaterial)&&Z.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,H,F,k,ot){U===null&&(U=De);let vt=k.isMesh&&k.matrixWorld.determinantAffine()<0,lt=Th(y,U,H,F,k);rt.setMaterial(F,vt);let gt=H.index,bt=1;if(F.wireframe===!0){if(gt=N.getWireframeAttribute(H),gt===void 0)return;bt=2}let Ut=H.drawRange,Gt=H.attributes.position,At=Ut.start*bt,kt=(Ut.start+Ut.count)*bt;ot!==null&&(At=Math.max(At,ot.start*bt),kt=Math.min(kt,(ot.start+ot.count)*bt)),gt!==null?(At=Math.max(At,0),kt=Math.min(kt,gt.count)):Gt!=null&&(At=Math.max(At,0),kt=Math.min(kt,Gt.count));let le=kt-At;if(le<0||le===1/0)return;ct.setup(k,F,lt,H,gt);let jt,Zt=J;if(gt!==null&&(jt=x.get(gt),Zt=tt,Zt.setIndex(jt)),k.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*qe()),Zt.setMode(P.LINES)):Zt.setMode(P.TRIANGLES);else if(k.isLine){let ve=F.linewidth;ve===void 0&&(ve=1),rt.setLineWidth(ve*qe()),k.isLineSegments?Zt.setMode(P.LINES):k.isLineLoop?Zt.setMode(P.LINE_LOOP):Zt.setMode(P.LINE_STRIP)}else k.isPoints?Zt.setMode(P.POINTS):k.isSprite&&Zt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Zt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ve=k._multiDrawStarts,Mt=k._multiDrawCounts,we=k._multiDrawCount,Wt=gt?x.get(gt).bytesPerElement:1,Xn=wt.get(F).currentProgram.getUniforms();for(let Me=0;Me<we;Me++)Xn.setValue(P,"_gl_DrawID",Me),Zt.render(ve[Me]/Wt,Mt[Me])}else if(k.isInstancedMesh)Zt.renderInstances(At,le,k.count);else if(H.isInstancedBufferGeometry){let ve=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Mt=Math.min(H.instanceCount,ve);Zt.renderInstances(At,le,Mt)}else Zt.render(At,le)};function ul(y,U,H,F){q!==null&&y.isNodeMaterial&&q.setObject(F,y),oe===!0&&Q.setState(y,H,!1),y.transparent===!0&&y.side===Qe&&y.forceSinglePass===!1?(y.side=Ie,y.needsUpdate=!0,qi(y,U,F),y.side=zn,y.needsUpdate=!0,qi(y,U,F),y.side=Qe):qi(y,U,F)}this.compile=function(y,U,H=null){H===null&&(H=y),q!==null&&q.renderStart(y,U,H),E=W.get(H),E.init(U),A.push(E),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),y!==H&&y.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights(),q!==null&&q.updateLights(E.state.lightsArray),ke=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,ke),oe===!0&&Q.setGlobalState(this.clippingPlanes,U),q!==null&&st.render(E.state.shadowsArray,H,U);let F=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ot=k.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){let lt=ot[vt];ul(lt,H,U,k),F.add(lt)}else ul(ot,H,U,k),F.add(ot)}),E=A.pop(),q!==null&&q.renderEnd(),F},this.compileAsync=function(y,U,H=null){let F=this.compile(y,U,H);return new Promise(k=>{function ot(){if(F.forEach(function(vt){let gt=wt.get(vt).currentProgram;(gt===void 0||gt.isReady())&&F.delete(vt)}),F.size===0){k(y);return}setTimeout(ot,10)}se.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Oa=null;function Eh(y){Oa&&Oa(y)}function dl(){Qn.stop()}function fl(){Qn.start()}let Qn=new oh;Qn.setAnimationLoop(Eh),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(y){Oa=y,et.setAnimationLoop(y),y===null?Qn.stop():Qn.start()},et.addEventListener("sessionstart",dl),et.addEventListener("sessionend",fl),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;q!==null&&q.renderStart(y,U);let H=et.enabled===!0&&et.isPresenting===!0,F=D!==null&&(Y===null||H)&&D.begin(R,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(U),U=et.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,Y),E=W.get(y,A.length),E.init(U),E.state.textureUnits=Dt.getTextureUnits(),A.push(E),ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Se.setFromArrayCamera(U):Ht.setFromProjectionMatrix(ie,Ge,U.reversedDepth),ke=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,ke),_=at.get(y,m.length),_.init(),m.push(_),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let vt=R.xr.getDepthSensingMesh();vt!==null&&Na(vt,U,-1/0,R.sortObjects)}Na(y,U,0,R.sortObjects),_.finish(),q!==null&&q.updateLights(E.state.lightsArray),R.sortObjects===!0&&_.sort(Bt,ce),Ve=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ve&&xt.addToRenderList(_,y),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Q.beginShadows();let k=E.state.shadowsArray;if(st.render(k,y,U),oe===!0&&Q.endShadows(),(F&&D.hasRenderPass())===!1){let vt=_.opaque,lt=_.transmissive;if(E.setupLights(),U.isArrayCamera){let gt=U.cameras;if(lt.length>0)for(let bt=0,Ut=gt.length;bt<Ut;bt++){let Gt=gt[bt];ml(vt,lt,y,Gt)}Ve&&xt.render(y);for(let bt=0,Ut=gt.length;bt<Ut;bt++){let Gt=gt[bt];pl(_,y,Gt,Gt.viewport)}}else lt.length>0&&ml(vt,lt,y,U),Ve&&xt.render(y),pl(_,y,U)}Y!==null&&V===0&&(Dt.updateMultisampleRenderTarget(Y),Dt.updateRenderTargetMipmap(Y)),F&&D.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),ct.resetDefaultState(),G=-1,j=null,A.pop(),A.length>0?(E=A[A.length-1],Dt.setTextureUnits(E.state.textureUnits),oe===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?_=m[m.length-1]:_=null,q!==null&&q.renderEnd()};function Na(y,U,H,F){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let vt=U.isArrayCamera?Se:Ht;if(!y.frustumCulled||y.intersectsFrustum(vt)){F&&xe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ie);let lt=$.update(y),gt=y.material;gt.visible&&_.push(y,lt,gt,H,xe.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let vt=U.isArrayCamera?Se:Ht;if(!y.frustumCulled||y.intersectsFrustum(vt)){let lt=$.update(y),gt=y.material;if(F&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),xe.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),xe.copy(lt.boundingSphere.center)),xe.applyMatrix4(y.matrixWorld).applyMatrix4(ie)),Array.isArray(gt)){let bt=lt.groups;for(let Ut=0,Gt=bt.length;Ut<Gt;Ut++){let At=bt[Ut],kt=gt[At.materialIndex];kt&&kt.visible&&_.push(y,lt,kt,H,xe.z,At,U)}}else gt.visible&&_.push(y,lt,gt,H,xe.z,null,U)}}}let ot=y.children;for(let vt=0,lt=ot.length;vt<lt;vt++)Na(ot[vt],U,H,F)}function pl(y,U,H,F){let{opaque:k,transmissive:ot,transparent:vt}=y;E.setupLightsView(H),oe===!0&&Q.setGlobalState(R.clippingPlanes,H),F&&rt.viewport(ht.copy(F)),k.length>0&&Cs(k,U,H),ot.length>0&&Cs(ot,U,H),vt.length>0&&Cs(vt,U,H),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function ml(y,U,H,F){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let At=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new Ne(1,1,{generateMipmaps:!0,type:At?on:Pe,minFilter:li,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let ot=E.state.transmissionRenderTarget[F.id],vt=F.viewport||ht;ot.setSize(vt.z*R.transmissionResolutionScale,vt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),gt=R.getActiveCubeFace(),bt=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(X),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),Ve&&xt.render(H);let Ut=R.toneMapping;R.toneMapping=Sn;let Gt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),oe===!0&&Q.setGlobalState(R.clippingPlanes,F),Cs(y,H,F),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),se.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let kt=0,le=U.length;kt<le;kt++){let jt=U[kt],{object:Zt,geometry:ve,material:Mt,group:we}=jt;if(Mt.side===Qe&&Zt.layers.test(F.layers)){let Wt=Mt.side;Mt.side=Ie,Mt.needsUpdate=!0,gl(Zt,H,F,ve,Mt,we),Mt.side=Wt,Mt.needsUpdate=!0,At=!0}}At===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,gt,bt),R.setClearColor(X,pt),Gt!==void 0&&(F.viewport=Gt),R.toneMapping=Ut}function Cs(y,U,H){let F=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ot=y.length;k<ot;k++){let vt=y[k],{object:lt,geometry:gt,group:bt}=vt,Ut=vt.material;Ut.allowOverride===!0&&F!==null&&(Ut=F),lt.layers.test(H.layers)&&gl(lt,U,H,gt,Ut,bt)}}function gl(y,U,H,F,k,ot){q!==null&&k.isNodeMaterial&&q.setObject(y,k),y.onBeforeRender(R,U,H,F,k,ot),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(R,U,H,F,y,ot),k.transparent===!0&&k.side===Qe&&k.forceSinglePass===!1?(k.side=Ie,k.needsUpdate=!0,R.renderBufferDirect(H,U,F,k,y,ot),k.side=zn,k.needsUpdate=!0,R.renderBufferDirect(H,U,F,k,y,ot),k.side=Qe):R.renderBufferDirect(H,U,F,k,y,ot),y.onAfterRender(R,U,H,F,k,ot)}function Sl(y){let U=0;for(let H of y)H.texture!==null&&U++;return U}function qi(y,U,H){U.isScene!==!0&&(U=De);let F=wt.get(y),k=E.state.lights,ot=E.state.shadowsArray,vt=k.state.version,lt=Z.getParameters(y,k.state,ot,U,H,E.state.lightProbeGridArray),gt=Z.getProgramCacheKey(lt),bt=F.programs;F.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,F.fog=U.fog;let Ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;F.envMap=b.get(y.envMap||F.environment,Ut),F.envMapRotation=F.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,bt===void 0&&(y.addEventListener("dispose",Nt),bt=new Map,F.programs=bt,F.programVariants=new Map);let Gt=bt.get(gt);if(Gt!==void 0){if(F.currentProgram===Gt&&F.lightsStateVersion===vt)return yl(y,lt),Gt}else lt.uniforms=Z.getUniforms(y),q!==null&&y.isNodeMaterial&&q.build(y,H,lt),y.onBeforeCompile(lt,R),Gt=Z.acquireProgram(lt,gt),bt.set(gt,Gt),F.uniforms=lt.uniforms;let At=F.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=Q.uniform),yl(y,lt),F.needsLights=wh(y),F.lightsStateVersion=vt,F.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.sunLights.value=k.state.sun,At.sunLightShadows.value=k.state.sunShadow,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.sunShadowMatrix.value=k.state.sunShadowMatrix,At.sunShadowCascade.value=k.state.sunShadowCascade,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=Sl(E.state.lightProbeGridArray),F.currentProgram=Gt,F.uniformsList=null,Gt}function bh(y,U,H,F,k){let ot=wt.get(y),vt=ot.currentProgram.id+","+F+","+k,lt=ot.programVariants.get(vt);return lt===void 0?(lt=qi(y,U,H),ot.programVariants.set(vt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=k),lt}function xl(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=Li.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function yl(y,U){let H=wt.get(y);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Th(y,U,H,F,k){U.isScene!==!0&&(U=De),Dt.resetTextureUnits();let ot=U.fog,vt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?U.environment:null,lt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:zt.workingColorSpace,gt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,bt=b.get(F.envMap||vt,gt),Ut=F.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Gt=!!H.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),At=!!H.morphAttributes.position,kt=!!H.morphAttributes.normal,le=!!H.morphAttributes.color,jt=Sn;F.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(jt=R.toneMapping);let Zt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ve=Zt!==void 0?Zt.length:0,Mt=wt.get(F),we=E.state.lights;if(oe===!0&&(ke===!0||y!==j)){let te=y===j&&F.id===G;Q.setState(F,y,te)}let Wt=!1,Xn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==we.state.version||k.isBatchedMesh&&Mt.batching===!1||!k.isBatchedMesh&&Mt.batching===!0||k.isBatchedMesh&&Mt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Mt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Mt.instancing===!1||!k.isInstancedMesh&&Mt.instancing===!0||k.isSkinnedMesh&&Mt.skinning===!1||!k.isSkinnedMesh&&Mt.skinning===!0||k.isInstancedMesh&&Mt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Mt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Mt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Mt.instancingMorph===!1&&k.morphTexture!==null||Mt.envMap!==bt||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Q.numPlanes||Mt.numIntersection!==Q.numIntersection)||Mt.vertexAlphas!==Ut||Mt.vertexTangents!==Gt||Mt.morphTargets!==At||Mt.morphNormals!==kt||Mt.morphColors!==le||Mt.morphTargetsCount!==ve||Mt.numLightProbeGrids!==Sl(E.state.lightProbeGridArray)?Wt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==jt)&&(Xn=!0):(Wt=!0,Mt.__version=F.version);let Me=Mt.currentProgram;(Wt===!0||Xn===!0)&&(Me=Xn===!0?bh(F,U,k,lt,jt):qi(F,U,k),q&&F.isNodeMaterial&&q.onUpdateProgram(F,Me,Mt));let Rs=!1,Bn=!1,Yn=!1,Jt=Me.getUniforms(),ge=Mt.uniforms;if(rt.useProgram(Me.program)&&(Rs=!0,Bn=!0,Yn=!0),F.id!==G&&(G=F.id,Bn=!0),Rs||j!==y){rt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Jt.setValue(P,"projectionMatrix",y.projectionMatrix),Jt.setValue(P,"viewMatrix",y.matrixWorldInverse);let fe=Jt.map.cameraPosition;fe!==void 0&&fe.setValue(P,Ze.setFromMatrixPosition(y.matrixWorld)),re.logarithmicDepthBuffer&&Jt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Jt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Bn=!0,Yn=!0)}if(Mt.needsLights&&(we.state.sunShadowMap.length>0&&Jt.setValue(P,"sunShadowMap",we.state.sunShadowMap,Dt),we.state.directionalShadowMap.length>0&&Jt.setValue(P,"directionalShadowMap",we.state.directionalShadowMap,Dt),we.state.spotShadowMap.length>0&&Jt.setValue(P,"spotShadowMap",we.state.spotShadowMap,Dt),we.state.pointShadowMap.length>0&&Jt.setValue(P,"pointShadowMap",we.state.pointShadowMap,Dt)),k.isSkinnedMesh){Jt.setOptional(P,k,"bindMatrix"),Jt.setOptional(P,k,"bindMatrixInverse");let te=k.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),Jt.setValue(P,"boneTexture",te.boneTexture,Dt))}k.isBatchedMesh&&(Jt.setOptional(P,k,"batchingTexture"),Jt.setValue(P,"batchingTexture",k._matricesTexture,Dt),Jt.setOptional(P,k,"batchingIdTexture"),Jt.setValue(P,"batchingIdTexture",k._indirectTexture,Dt),Jt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Jt.setValue(P,"batchingColorTexture",k._colorsTexture,Dt));let $e=H.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&w.update(k,H,Me),(Bn||Mt.receiveShadow!==k.receiveShadow)&&(Mt.receiveShadow=k.receiveShadow,Jt.setValue(P,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&U.environment!==null&&(ge.envMapIntensity.value=U.environmentIntensity),ge.dfgLUT!==void 0&&(ge.dfgLUT.value=eg()),Bn){if(Jt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&_h(ge,Yn),ot&&F.fog===!0&&it.refreshFogUniforms(ge,ot),it.refreshMaterialUniforms(ge,F,mt,Tt,E.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let te=T,fe=0;for(let cn of E.state.lightProbeGridArray)cn.texture!==null&&(te.textures[fe]=cn.texture,te.min[fe]=cn.boundingBox.min,te.max[fe]=cn.boundingBox.max,te.resolution[fe]=cn.resolution,te.intensity[fe]=cn.intensity,fe++);for(let cn in te)te[cn].length=fe;ge.probesSH.value=te.textures,ge.probesMin.value=te.min,ge.probesMax.value=te.max,ge.probesResolution.value=te.resolution,ge.probesIntensity.value=te.intensity}Li.upload(P,xl(Mt),ge,Dt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Li.upload(P,xl(Mt),ge,Dt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Jt.setValue(P,"center",k.center),Jt.setValue(P,"modelViewMatrix",k.modelViewMatrix),Jt.setValue(P,"normalMatrix",k.normalMatrix),Jt.setValue(P,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){let te=F.uniformsGroups;for(let fe=0,cn=te.length;fe<cn;fe++){let Ml=te[fe];ut.update(Ml,Me),ut.bind(Ml,Me)}}return Me}function _h(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function wh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,U,H){let F=wt.get(y);F.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),wt.get(y.texture).__webglTexture=U,wt.get(y.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:H,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let H=wt.get(y);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,H=0){Y=y,z=U,V=H;let F=null,k=!1,ot=!1;if(y){let lt=wt.get(y);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),ht.copy(y.viewport),St.copy(y.scissor),qt=y.scissorTest,rt.viewport(ht),rt.scissor(St),rt.setScissorTest(qt),G=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(y);else if(lt.__hasExternalTextures)Dt.rebindTextures(y,wt.get(y.texture).__webglTexture,wt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ut=y.depthTexture;if(lt.__boundDepthTexture!==Ut){if(Ut!==null&&wt.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(y)}}let gt=y.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ot=!0);let bt=wt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(bt[U])?F=bt[U][H]:F=bt[U],k=!0):y.samples>0&&Dt.useMultisampledRTT(y)===!1?F=wt.get(y).__webglMultisampledFramebuffer:Array.isArray(bt)?F=bt[H]:F=bt,ht.copy(y.viewport),St.copy(y.scissor),qt=y.scissorTest}else ht.copy(_t).multiplyScalar(mt).round(),St.copy(Xt).multiplyScalar(mt).round(),qt=ne;if(H!==0&&(F=I),rt.bindFramebuffer(P.FRAMEBUFFER,F)&&rt.drawBuffers(y,F),rt.viewport(ht),rt.scissor(St),rt.setScissorTest(qt),k){let lt=wt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,lt.__webglTexture,H)}else if(ot){let lt=U;for(let gt=0;gt<y.textures.length;gt++){let bt=wt.get(y.textures[gt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+gt,bt.__webglTexture,H,lt)}}else if(y!==null&&H!==0){let lt=wt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,H)}G=-1};function vl(y){let U=wt.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=re.textureFormatReadable(y.format),U.__typeReadable=re.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,H,F,k,ot,vt,lt=0){if(!(y&&y.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&vt!==void 0&&(gt=gt[vt]),Array.isArray(gt)&&(gt=gt[0]),gt){let bt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,gt);try{let Ut=y.textures[lt],Gt=Ut.format,At=Ut.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let kt=vl(Ut);if(kt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-F&&H>=0&&H<=y.height-k&&P.readPixels(U,H,F,k,nt.convert(Gt),nt.convert(At),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(y,U,H,F,k,ot,vt,lt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&vt!==void 0&&(gt=gt[vt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(U>=0&&U<=y.width-F&&H>=0&&H<=y.height-k){let bt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,gt);let Ut=y.textures[lt],Gt=Ut.format,At=Ut.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let kt=vl(Ut);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(U,H,F,k,nt.convert(Gt),nt.convert(At),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,bt);let jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bc(P,jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(le),P.deleteSync(jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,H=0){let F=Math.pow(2,-H),k=Math.floor(y.image.width*F),ot=Math.floor(y.image.height*F),vt=U!==null?U.x:0,lt=U!==null?U.y:0;Dt.setTexture2D(y,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,vt,lt,k,ot),rt.unbindTexture()},this.copyTextureToTexture=function(y,U,H=null,F=null,k=0,ot=0){let vt,lt,gt,bt,Ut,Gt,At,kt,le,jt=y.isCompressedTexture?y.mipmaps[ot]:y.image;if(H!==null)vt=H.max.x-H.min.x,lt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,bt=H.min.x,Ut=H.min.y,Gt=H.isBox3?H.min.z:0;else{let Jt=Math.pow(2,-k);vt=Math.floor(y.width*Jt),lt=Math.floor(y.height*Jt),y.isDataArrayTexture?gt=jt.depth:y.isData3DTexture?gt=Math.floor(jt.depth*Jt):gt=1,bt=0,Ut=0,Gt=0}F!==null?(At=F.x,kt=F.y,le=F.z):(At=0,kt=0,le=0);let Zt=nt.convert(U.format),ve=nt.convert(U.type),Mt;U.isData3DTexture?(Dt.setTexture3D(U,0),Mt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Dt.setTexture2DArray(U,0),Mt=P.TEXTURE_2D_ARRAY):(Dt.setTexture2D(U,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let we=rt.getParameter(P.UNPACK_ROW_LENGTH),Wt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),Xn=rt.getParameter(P.UNPACK_SKIP_PIXELS),Me=rt.getParameter(P.UNPACK_SKIP_ROWS),Rs=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,jt.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jt.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,bt),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Ut),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt);let Bn=y.isDataArrayTexture||y.isData3DTexture,Yn=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let Jt=wt.get(y),ge=wt.get(U),$e=wt.get(Jt.__renderTarget),te=wt.get(ge.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let fe=0;fe<gt;fe++)Bn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(y).__webglTexture,k,Gt+fe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,ot,le+fe)),P.blitFramebuffer(bt,Ut,bt+vt,Ut+lt,At,kt,At+vt,kt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||wt.has(y)){let Jt=wt.get(y),ge=wt.get(U);rt.bindFramebuffer(P.READ_FRAMEBUFFER,L),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,K);for(let $e=0;$e<gt;$e++)Bn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,k,Gt+$e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,k),Yn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.__webglTexture,ot,le+$e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,ot),k!==0?P.blitFramebuffer(bt,Ut,bt+vt,Ut+lt,At,kt,At+vt,kt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):Yn?P.copyTexSubImage3D(Mt,ot,At,kt,le+$e,bt,Ut,vt,lt):P.copyTexSubImage2D(Mt,ot,At,kt,bt,Ut,vt,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Yn?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Mt,ot,At,kt,le,vt,lt,gt,Zt,ve,jt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,At,kt,le,jt.width,jt.height,gt,Zt,jt.data):P.texSubImage3D(Mt,ot,At,kt,le,vt,lt,gt,Zt,ve,jt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,At,kt,vt,lt,Zt,ve,jt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,At,kt,jt.width,jt.height,Zt,jt.data):P.texSubImage2D(P.TEXTURE_2D,ot,At,kt,vt,lt,Zt,ve,jt);rt.pixelStorei(P.UNPACK_ROW_LENGTH,we),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Wt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Xn),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Me),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Rs),ot===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(y){wt.get(y).__webglFramebuffer===void 0&&Dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Dt.setTextureCube(y,0):y.isData3DTexture?Dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Dt.setTexture2DArray(y,0):Dt.setTexture2D(y,0),rt.unbindTexture()},this.resetState=function(){z=0,V=0,Y=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=zt._getUnpackColorSpace()}};var xh=new O,ig=new ze,yh=new O,Pa=class extends Te{constructor(t=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this}};var Mn=new Yt,sg=new Yt,Da=class{constructor(t={}){let e=this,n,s,r,a,o={camera:{style:""},objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l;let c=document.createElement("div");c.style.transformOrigin="0 0",c.style.pointerEvents="none",l.appendChild(c);let u=document.createElement("div");u.style.transformStyle="preserve-3d",c.appendChild(u),this.getSize=function(){return{width:n,height:s}},this.render=function(d,h){let M=h.projectionMatrix.elements[5]*a;h.view&&h.view.enabled?(c.style.transform=`translate( ${-h.view.offsetX*(n/h.view.width)}px, ${-h.view.offsetY*(s/h.view.height)}px )`,c.style.transform+=`scale( ${h.view.fullWidth/h.view.width}, ${h.view.fullHeight/h.view.height} )`):c.style.transform="",d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),h.parent===null&&h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld();let C,T;h.isOrthographicCamera&&(C=-(h.right+h.left)/2,T=(h.top+h.bottom)/2);let _=h.view&&h.view.enabled?h.view.height/h.view.fullHeight:1,E=h.isOrthographicCamera?`scale( ${_} )scale(`+M+")translate("+p(C)+"px,"+p(T)+"px)"+f(h.matrixWorldInverse):`scale( ${_} )translateZ(`+M+"px)"+f(h.matrixWorldInverse),A=(h.isPerspectiveCamera?"perspective("+M+"px) ":"")+E+"translate("+r+"px,"+a+"px)";o.camera.style!==A&&(u.style.transform=A,o.camera.style=A),v(d,d,h,E)},this.setSize=function(d,h){n=d,s=h,r=n/2,a=s/2,l.style.width=d+"px",l.style.height=h+"px",c.style.width=d+"px",c.style.height=h+"px",u.style.width=d+"px",u.style.height=h+"px"};function p(d){return Math.abs(d)<1e-10?0:d}function f(d){let h=d.elements;return"matrix3d("+p(h[0])+","+p(-h[1])+","+p(h[2])+","+p(h[3])+","+p(h[4])+","+p(-h[5])+","+p(h[6])+","+p(h[7])+","+p(h[8])+","+p(-h[9])+","+p(h[10])+","+p(h[11])+","+p(h[12])+","+p(-h[13])+","+p(h[14])+","+p(h[15])+")"}function g(d){let h=d.elements;return"translate(-50%,-50%)"+("matrix3d("+p(h[0])+","+p(h[1])+","+p(h[2])+","+p(h[3])+","+p(-h[4])+","+p(-h[5])+","+p(-h[6])+","+p(-h[7])+","+p(h[8])+","+p(h[9])+","+p(h[10])+","+p(h[11])+","+p(h[12])+","+p(h[13])+","+p(h[14])+","+p(h[15])+")")}function S(d){d.isCSS3DObject&&(d.element.style.display="none");for(let h=0,M=d.children.length;h<M;h++)S(d.children[h])}function v(d,h,M,C){if(d.visible===!1){S(d);return}if(d.isCSS3DObject){let T=d.layers.test(M.layers)===!0,_=d.element;if(_.style.display=T===!0?"":"none",T===!0){d.onBeforeRender(e,h,M);let E;d.isCSS3DSprite?(Mn.copy(M.matrixWorldInverse),Mn.transpose(),d.rotation2D!==0&&Mn.multiply(sg.makeRotationZ(d.rotation2D)),d.matrixWorld.decompose(xh,ig,yh),Mn.setPosition(xh),Mn.scale(yh),Mn.elements[3]=0,Mn.elements[7]=0,Mn.elements[11]=0,Mn.elements[15]=1,E=g(Mn)):E=g(d.matrixWorld);let m=o.objects.get(d);if(m===void 0||m.style!==E){_.style.transform=E;let A={style:E};o.objects.set(d,A)}_.parentNode!==u&&u.appendChild(_),d.onAfterRender(e,h,M)}}for(let T=0,_=d.children.length;T<_;T++)v(d.children[T],h,M,C)}}};var ws=new O;function Ye(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ws.copy(t),ws[n]=0,ws.normalize();let c=.5*a/(a+o),u=1-ws.angleTo(i)/l;return Math.sign(ws[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ba=class i extends qn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,u=new O(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,g=this.attributes.uv.array,S=p.length/6,v=new O,d=.5/a;for(let h=0,M=0;h<p.length;h+=3,M+=2)switch(l.fromArray(p,h),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),p[h+0]=u.x*Math.sign(l.x)+c.x*r,p[h+1]=u.y*Math.sign(l.y)+c.y*r,p[h+2]=u.z*Math.sign(l.z)+c.z*r,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/S)){case 0:v.set(1,0,0),g[M+0]=Ye(v,c,"z","y",r,n),g[M+1]=1-Ye(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),g[M+0]=1-Ye(v,c,"z","y",r,n),g[M+1]=1-Ye(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),g[M+0]=1-Ye(v,c,"x","z",r,t),g[M+1]=Ye(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),g[M+0]=1-Ye(v,c,"x","z",r,t),g[M+1]=1-Ye(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),g[M+0]=1-Ye(v,c,"x","y",r,t),g[M+1]=1-Ye(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),g[M+0]=Ye(v,c,"x","y",r,t),g[M+1]=1-Ye(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var vh="data:image/jpeg;base64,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";function Mh(i,t,e,{films:n,poster:s,open:r,isPaused:a}){let o=document.querySelector("#reel"),l=o.querySelector(".stage"),c=new t,u=new i.Scene,p=new i.PerspectiveCamera(42,1,1,1e4);l.append(c.domElement);let f=o.querySelector(".reel-title"),g=o.querySelector(".reel-index"),S=new Map,v=0,d=0,h,M,C,T,_,E=0,m=0,A=I=>(I%n.length+n.length)%n.length;function D(){_=l.clientWidth;let I=l.clientHeight;!_||!I||(p.aspect=_/I,p.updateProjectionMatrix(),c.setSize(_,I),C=320/(Math.tan(21*Math.PI/180)*Math.min(.76,_/I*.87)*2),T=_<620?275:294)}function R(I){v=Math.round(I);let L=n[A(v)];f.textContent=L.title,g.textContent=String(A(v)+1).padStart(2,"0")+" / "+n.length}function B(){if(!o.open||(h=requestAnimationFrame(B),document.hidden))return;let I=a();M||(d+=(v-d)*(I?1:.14)),m+=((I?0:E)-m)*.09;let L=Math.round(d);for(let[K,z]of S)Math.abs(K-L)>5&&(u.remove(z),S.delete(K));for(let K=L-5;K<=L+5;K++){let z=S.get(K);if(!z){let j=n[A(K)],ht=document.createElement("div");ht.className="reel-card",ht.dataset.index=K;let St=new Image;St.draggable=!1,St.alt=j.title,St.src=s(j),ht.append(St),z=new e(ht),u.add(z),S.set(K,z)}let V=K-d,Y=Math.abs(V),G=V*.31;z.position.set(Math.sin(G)*T/.31,-10*Math.min(4,Y),-840*(1-Math.cos(G))-Math.min(1,Y)*82),z.rotation.set(0,-G*.85-Math.tanh(V)*.26,-V*.022),z.element.style.filter="brightness("+Math.max(.15,1-Y*.23).toFixed(2)+")",z.element.style.opacity=Math.min(1,Math.max(0,3.8-Y)),z.element.style.pointerEvents=Y>3.5?"none":"auto",z.element.style.zIndex=Math.round(100-Y*10)}p.position.set(m*76,22,C),p.lookAt(0,0,0),c.render(u,p)}function q(){let I=n[A(v)];o.close(),r(I,n)}return l.onpointerdown=I=>{I.button===0&&(M={x:I.clientX,from:d,index:I.target.closest(".reel-card")?.dataset.index},l.setPointerCapture(I.pointerId))},l.onpointermove=I=>{E=I.clientX/innerWidth-.5,M&&(d=M.from+(M.x-I.clientX)/Math.min(_*.52,315))},l.onpointerup=I=>{if(!M)return;let{x:L,index:K}=M;M=null,Math.abs(L-I.clientX)>6?R(d):K!==void 0&&(Number(K)===v?q():R(Number(K)))},l.onpointercancel=()=>{M=null,R(d)},o.onkeydown=I=>{I.key==="ArrowRight"||I.key==="ArrowLeft"?(I.stopPropagation(),I.preventDefault(),R(v+(I.key==="ArrowLeft"?-1:1))):I.key==="Enter"&&I.target===l&&q()},o.querySelector("[data-prev]").onclick=()=>R(v-1),o.querySelector("[data-next]").onclick=()=>R(v+1),o.querySelector("[data-exit]").onclick=()=>o.close(),f.onclick=q,o.onclose=()=>{cancelAnimationFrame(h),M=null,u.clear(),S.clear()},new ResizeObserver(D).observe(l),()=>{o.showModal(),l.focus(),D(),R(v),B()}}function Ah(i){let t={alpha:!0,antialias:!0,powerPreference:"low-power"},e=i.getContext("webgl2",t);if(!e)return;let n=new Ra({canvas:i,context:e,...t});return n.setClearColor(0,0),n}function rg(i){let t=Ah(i);if(!t)return;let e=new ni,n=new ye(42,1,.1,24);n.position.z=2.61;let s=new cs().load(vh,()=>{s.needsUpdate=!0,g()});s.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy());let r={atlas:{value:s},shift:{value:0},clock:{value:0},flash:{value:0}},a=new We({uniforms:r,side:Qe,vertexShader:`
    varying vec2 coord;
    varying vec3 pos;
    varying vec3 flowNormal;
    void main(){
      coord=uv;
      flowNormal=normalMatrix*normal;
      vec4 point=modelViewMatrix*vec4(position,1.);
      pos=point.xyz;
      gl_Position=projectionMatrix*point;
    }`,fragmentShader:`
    varying vec2 coord;
    varying vec3 pos;
    varying vec3 flowNormal;
    uniform sampler2D atlas;
    uniform float shift,clock,flash;
    float box(vec2 uv,vec2 size,float r){
     vec2 q=abs(uv)-size+r;
     return length(max(q,0.))+min(max(q.x,q.y),0.)-r;
    }
    void main(){
      float f=coord.x+shift;
      float v=coord.y;
      float row=abs(v-.5);
      vec2 uv=vec2(fract(f),v);
      float index=mod(floor(f),12.);
      vec2 cell=vec2(mod(index,4.),2.-floor(index/4.));
      vec2 picture=clamp((uv-.5)/vec2(.958,.706)+.5,.008,.992);
      vec3 rgb=texture2D(atlas,(cell+picture)/vec2(4.,3.)).rgb;
      float gray=dot(rgb,vec3(.22,.7,.08));
      float image=1.-smoothstep(-.004,.003,box(uv-.5,vec2(.483,.356),.016));
      float hole=box(vec2((fract(f*6.)-.5)*.167,row-.429),vec2(.047,.031),.008);
      if(hole<0.)discard;
      vec3 N=normalize(flowNormal)*(gl_FrontFacing?1.:-1.);
      vec3 V=normalize(-pos),R=reflect(-V,N);
      float fres=pow(1.-abs(dot(V,N)),2.);
      float stripe=sin(5.*R.x+2.6*R.z+R.y+clock*.49);
      float soft=pow(max(0.,stripe),5.);
      float hot=pow(max(0.,stripe),100.);
      float rim=smoothstep(.479,.497,row);
      vec3 acid=vec3(.79,1.,.18);
      vec3 base=vec3(.04,.053,.044)+gray*image*vec3(.65,.68,.59);
      float glint=exp(-abs(fract(coord.x*.039-clock*.07)-.5)*34.);
      vec3 col=base*(.86+soft*.4)+acid*(fres*.38+soft*.22+rim*.98);
      col+=vec3(.81,.96,.78)*(hot*.25+glint*(.16+flash*.45)+fres*.19);
      col+=acid*(1.-smoothstep(.0,.009,hole))*.44;
      col+=acid*.3*(1.-smoothstep(.0,.004,abs(row-.376)));
      gl_FragColor=vec4(col,1.);
    }`}),o=new Fe(new Je,a);e.add(o);let l=240;function c(){let C=i.clientWidth,T=i.clientHeight,_=C/T;t.setPixelRatio(Math.min(1.55,devicePixelRatio,1750/C)),t.setSize(C,T,!1),n.aspect=_,n.updateProjectionMatrix();let E=C<=720,m=new as((E?[[-1.6,.59,-.3],[-.65,.76,0],[.27,.61,.1],[.85,.29,.12],[.2,-.12,-.55],[-.84,-.32,-.06],[-.42,-.75,.15],[1.5,-.52,-.1]]:[[-1.45,-.04,-.23],[-1.02,-.52,.11],[-.55,-.84,.06],[-.24,-.58,.22],[-.14,.28,-.04],[.18,.78,.08],[.69,.75,.19],[1.2,.19,-.12],[1.5,.24,-.7]]).map(([B,q,I])=>new O(B*_,q,I))),A=E?.155:.235,D=new si(1,1,l,1),R=m.getLength()/(A*.79);for(let B=0;B<=l;B++){let q=B/l,I=m.getPointAt(q),L=m.getTangentAt(q),K=new O(-L.y,L.x,0).normalize();K.applyAxisAngle(L,Math.cos(q*11.6+.32)*1.14+.26);for(let z=0;z<2;z++){let V=B+z*(l+1),Y=I.clone().addScaledVector(K,A*(.5-z));D.attributes.position.setXYZ(V,Y.x,Y.y,Y.z),D.attributes.uv.setXY(V,q*R,1-z)}}D.computeVertexNormals(),o.geometry.dispose(),o.geometry=D,g()}let u=new Je,p=[];for(let C=0;C<380;C++)p.push(Math.random()*6-3,Math.random()*2.9-1.45,Math.random()*1.6-1);u.setAttribute("position",new Ue(p,3));let f=new es(u,new Pi({color:15138711,size:.006,transparent:!0,opacity:.5,depthWrite:!1}));e.add(f);function g(){t.render(e,n)}let S=0,v=0,d=0,h=0,M=0;return c(),new ResizeObserver(c).observe(i),i.classList.add("cinema"),i.addEventListener("webglcontextlost",()=>i.classList.remove("cinema")),i.addEventListener("webglcontextrestored",()=>{i.classList.add("cinema"),g()}),(C,T,_,E,m,A,D)=>{let R=(m-M+A)%A;R>A/2&&(R-=A),h+=R,M=m,d+=(h-d)*.115,v+=Math.min(.055,(C-S)*.001),S=C,r.clock.value=v,r.shift.value=v*.27+d+E*2.7-T*.6,r.flash.value=Math.exp(-Math.abs(C*.001-D)*2.7)+Math.abs(h-d),o.rotation.set(.09*Math.sin(v*.39)-_*.27,T*.32+.09*Math.sin(v*.48),T*.084+.036*Math.cos(v*.32)+E*.31),o.position.set(T*.07,-_*.1+E*.26,E*.45),f.rotation.z=v*.022,f.position.set(T*.18,-_*.13,0),g()}}function ag(i){let t=document.createElement("canvas"),e=Ah(t);if(!e)return;let n=new ye(32,1,.1,30),s=new ni;n.position.z=7;let r=document.createElement("canvas");r.width=512,r.height=256;let a=r.getContext("2d");a.fillStyle="#111114",a.fillRect(0,0,512,256);for(let[v,d,h,M,C]of[[0,14,512,19,"#fff"],[0,174,512,25,"#d7f44d"],[62,42,38,172,"white"],[355,25,78,100,"#f8faf6"],[174,36,13,157,"#b3c4ff"],[440,16,6,122,"white"]])a.fillStyle=C,a.fillRect(v,d,h,M);let o=new is(r);o.mapping=oi,o.colorSpace=Ce;let l=new os({color:10265754,envMap:o,metalness:.97,roughness:.19,envMapIntensity:1.55}),c=new Ba(.113,2.1,1.66,3,.055),u=new wn;s.add(u);let p=Array.from({length:34},(v,d)=>{let h=new Fe(c,l);return h.position.x=(d-16.5)*.145,u.add(h),h}),f=new fs(16777215,3);f.position.set(-3,6,5),s.add(f,new ps(16777215,.16)),i.append(t);let g=()=>{let v=i.clientWidth,d=i.clientHeight;!v||!d||(n.aspect=v/d,n.updateProjectionMatrix(),e.setPixelRatio(Math.min(1.7,devicePixelRatio,1080/v)),e.setSize(v,d,!1),u.scale.setScalar(Math.min(.86,n.aspect*.59)))};g(),new ResizeObserver(g).observe(i);let S=(v,d,h)=>{u.rotation.set(v*28e-5,.44+d*.54,.12-h*.24),p.forEach((M,C)=>{let T=C/33;M.rotation.x=T*4.8+.6*Math.sin(T*6+v*.0015)+d*T*3,M.position.y=Math.sin(T*6+v*.001)*.32}),e.render(s,n)};return S(0,0,0),i.classList.add("sculpted"),S}window.Sina3D={filmstrip:rg,sculpture:ag,createReel:i=>Mh({Scene:ni,PerspectiveCamera:ye},Da,Pa,i),revision:"188"};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
