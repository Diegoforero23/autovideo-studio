self.window=self.window||self;self.document={createElement:()=>{const c=new OffscreenCanvas(300,150);c.style={};return c},createElementNS:()=>{const c=new OffscreenCanvas(300,150);c.style={};return c},fonts:{load:async()=>1}};
(()=>{var Vu=0,oc=1,Hu=2;var Gh=1,Pl=2,On=3,si=0,Kt=1,Bn=2,En=0,cs=1,_n=2,lc=3,cc=4,Gu=5,Ri=100,Wu=101,qu=102,Xu=103,Yu=104,Zu=200,$u=201,Ju=202,Ku=203,ko=204,Vo=205,ju=206,Qu=207,ef=208,tf=209,nf=210,sf=211,rf=212,af=213,of=214,lf=0,cf=1,hf=2,Kr=3,uf=4,ff=5,df=6,pf=7,Wh=0,mf=1,gf=2,An=0,Il=1,Ll=2,Dl=3,Ul=4,vf=5,Nl=6,Fl=7;var qh=300,ds=301,ps=302,Ho=303,Go=304,Ua=306,Ys=1e3,Ii=1001,Wo=1002,Gt=1003,_f=1004;var xr=1005;var vn=1006,Qa=1007;var Li=1008;var ri=1009,xf=1010,yf=1011,Xh=1012,Yh=1013,ai=1014,kn=1015,an=1016,Zh=1017,$h=1018,lr=1020,Mf=35902,bf=1021,Sf=1022,wn=1023,Tf=1024,wf=1025,hs=1026,Zs=1027,Jh=1028,Kh=1029,Ef=1030,jh=1031,Qh=1033,eo=33776,to=33777,no=33778,io=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,vc=37808,_c=37809,xc=37810,yc=37811,Mc=37812,bc=37813,Sc=37814,Tc=37815,wc=37816,Ec=37817,Ac=37818,Cc=37819,Rc=37820,Pc=37821,so=36492,Ic=36494,Lc=36495,Af=36283,Dc=36284,Uc=36285,Nc=36286;var jr=2300,Qr=2301,ro=2302,Fc=2400,Oc=2401,zc=2402;var Cf=3200,Ol=3201,eu=0,Rf=1,ii="",kt="srgb",vi="srgb-linear",zl="display-p3",Na="display-p3-linear",ea="linear",ct="srgb",ta="rec709",na="p3";var Bi=7680;var Bc=519,Pf=512,If=513,Lf=514,tu=515,Df=516,Uf=517,Nf=518,Ff=519,qo=35044;var kc="300 es",Vn=2e3,ia=2001,oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ao=Math.PI/180,Xo=180/Math.PI;function Hn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function Of(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function at(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],u=n[7],p=n[2],d=n[5],l=n[8],m=s[0],v=s[3],g=s[6],_=s[1],x=s[4],S=s[7],E=s[2],M=s[5],A=s[8];return r[0]=a*m+o*_+c*E,r[3]=a*v+o*x+c*M,r[6]=a*g+o*S+c*A,r[1]=h*m+f*_+u*E,r[4]=h*v+f*x+u*M,r[7]=h*g+f*S+u*A,r[2]=p*m+d*_+l*E,r[5]=p*v+d*x+l*M,r[8]=p*g+d*S+l*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],u=f*a-o*h,p=o*c-f*r,d=h*r-a*c,l=t*u+n*p+s*d;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/l;return e[0]=u*m,e[1]=(s*h-f*n)*m,e[2]=(o*n-s*a)*m,e[3]=p*m,e[4]=(f*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=d*m,e[7]=(n*c-h*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new Je;function nu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=sa("canvas");return i.style.display="block",i}var Vc={};function iu(i){i in Vc||(Vc[i]=!0,console.warn(i))}var Hc=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yr={[vi]:{transfer:ea,primaries:ta,toReference:i=>i,fromReference:i=>i},[kt]:{transfer:ct,primaries:ta,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Na]:{transfer:ea,primaries:na,toReference:i=>i.applyMatrix3(Gc),fromReference:i=>i.applyMatrix3(Hc)},[zl]:{transfer:ct,primaries:na,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Gc),fromReference:i=>i.applyMatrix3(Hc).convertLinearToSRGB()}},Bf=new Set([vi,Na]),rt={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=yr[e].toReference,s=yr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return yr[i].primaries},getTransfer:function(i){return i===ii?ea:yr[i].transfer}};function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,Yo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=sa("canvas")),ki.width=e.width,ki.height=e.height;let n=ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kf=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vf=0,jt=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=vn,a=Li,o=wn,c=ri,h=i.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Hn(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=qh;jt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],f=c[4],u=c[8],p=c[1],d=c[5],l=c[9],m=c[2],v=c[6],g=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-m)<.01&&Math.abs(l-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+m)<.1&&Math.abs(l+v)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,S=(d+1)/2,E=(g+1)/2,M=(f+p)/4,A=(u+m)/4,U=(l+v)/4;return x>S&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=A/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=U/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=U/r),this.set(n,s,r,t),this}let _=Math.sqrt((v-l)*(v-l)+(u-m)*(u-m)+(p-f)*(p-f));return Math.abs(_)<.001&&(_=1),this.x=(v-l)/_,this.y=(u-m)/_,this.z=(p-f)/_,this.w=Math.acos((h+d+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends oi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $o=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],l=r[a+2],m=r[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=l,e[t+3]=m;return}if(u!==m||c!==p||h!==d||f!==l){let v=1-o,g=c*p+h*d+f*l+u*m,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let E=Math.sqrt(x),M=Math.atan2(E,g*_);v=Math.sin(v*M)/E,o=Math.sin(o*M)/E}let S=o*_;if(c=c*v+p*S,h=h*v+d*S,f=f*v+l*S,u=u*v+m*S,v===1-o){let E=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=E,h*=E,f*=E,u*=E}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a],p=r[a+1],d=r[a+2],l=r[a+3];return e[t]=o*l+f*u+c*d-h*p,e[t+1]=c*l+f*p+h*u-o*d,e[t+2]=h*l+f*d+o*p-c*u,e[t+3]=f*l-o*u-c*p-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),u=o(r/2),p=c(n/2),d=c(s/2),l=c(r/2);switch(a){case"XYZ":this._x=p*f*u+h*d*l,this._y=h*d*u-p*f*l,this._z=h*f*l+p*d*u,this._w=h*f*u-p*d*l;break;case"YXZ":this._x=p*f*u+h*d*l,this._y=h*d*u-p*f*l,this._z=h*f*l-p*d*u,this._w=h*f*u+p*d*l;break;case"ZXY":this._x=p*f*u-h*d*l,this._y=h*d*u+p*f*l,this._z=h*f*l+p*d*u,this._w=h*f*u-p*d*l;break;case"ZYX":this._x=p*f*u-h*d*l,this._y=h*d*u+p*f*l,this._z=h*f*l-p*d*u,this._w=h*f*u+p*d*l;break;case"YZX":this._x=p*f*u+h*d*l,this._y=h*d*u+p*f*l,this._z=h*f*l-p*d*u,this._w=h*f*u-p*d*l;break;case"XZY":this._x=p*f*u-h*d*l,this._y=h*d*u-p*f*l,this._z=h*f*l+p*d*u,this._w=h*f*u+p*d*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],f=t[6],u=t[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,f=t._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,o),u=Math.sin((1-t)*f)/h,p=Math.sin(t*f)/h;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-o*f,this.y=n+c*f+o*h-r*u,this.z=s+c*u+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new F,Wc=new li,Gn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),br.subVectors(this.max,Is),Vi.subVectors(e.a,Is),Hi.subVectors(e.b,Is),Gi.subVectors(e.c,Is),Kn.subVectors(Hi,Vi),jn.subVectors(Gi,Hi),bi.subVectors(Vi,Gi);let t=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-bi.z,bi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,bi.z,0,-bi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-bi.y,bi.x,0];return!fo(t,Vi,Hi,Gi,br)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,Vi,Hi,Gi,br))?!1:(Sr.crossVectors(Kn,jn),t=[Sr.x,Sr.y,Sr.z],fo(t,Vi,Hi,Gi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ln=[new F,new F,new F,new F,new F,new F,new F,new F],pn=new F,Mr=new Gn,Vi=new F,Hi=new F,Gi=new F,Kn=new F,jn=new F,bi=new F,Is=new F,br=new F,Sr=new F,Si=new F;function fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=e.dot(Si),h=t.dot(Si),f=n.dot(Si);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var Hf=new Gn,Ls=new F,po=new F,ci=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(po)),this.expandByPoint(Ls.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new F,mo=new F,Tr=new F,Qn=new F,go=new F,wr=new F,vo=new F,oa=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mo.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(mo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Tr),o=Qn.dot(this.direction),c=-Qn.dot(Tr),h=Qn.lengthSq(),f=Math.abs(1-a*a),u,p,d,l;if(f>0)if(u=a*c-o,p=a*o-c,l=r*f,u>=0)if(p>=-l)if(p<=l){let m=1/f;u*=m,p*=m,d=u*(u+a*p+2*o)+p*(a*u+p+2*c)+h}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+h;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+h;else p<=-l?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+h):p<=l?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+h):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+h);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mo).addScaledVector(Tr,p),d}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),f>=0?(r=(e.min.y-p.y)*f,a=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,a=(e.min.y-p.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,s,r){go.subVectors(t,e),wr.subVectors(n,e),vo.crossVectors(go,wr);let a=this.direction.dot(vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);let c=o*this.direction.dot(wr.crossVectors(Qn,wr));if(c<0)return null;let h=o*this.direction.dot(go.cross(Qn));if(h<0||c+h>a)return null;let f=-o*Qn.dot(vo);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,c,h,f,u,p,d,l,m,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,f,u,p,d,l,m,v)}set(e,t,n,s,r,a,o,c,h,f,u,p,d,l,m,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=f,g[10]=u,g[14]=p,g[3]=d,g[7]=l,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*f,d=a*u,l=o*f,m=o*u;t[0]=c*f,t[4]=-c*u,t[8]=h,t[1]=d+l*h,t[5]=p-m*h,t[9]=-o*c,t[2]=m-p*h,t[6]=l+d*h,t[10]=a*c}else if(e.order==="YXZ"){let p=c*f,d=c*u,l=h*f,m=h*u;t[0]=p+m*o,t[4]=l*o-d,t[8]=a*h,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-l,t[6]=m+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*f,d=c*u,l=h*f,m=h*u;t[0]=p-m*o,t[4]=-a*u,t[8]=l+d*o,t[1]=d+l*o,t[5]=a*f,t[9]=m-p*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*f,d=a*u,l=o*f,m=o*u;t[0]=c*f,t[4]=l*h-d,t[8]=p*h+m,t[1]=c*u,t[5]=m*h+p,t[9]=d*h-l,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,d=a*h,l=o*c,m=o*h;t[0]=c*f,t[4]=m-p*u,t[8]=l*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=d*u+l,t[10]=p-m*u}else if(e.order==="XZY"){let p=a*c,d=a*h,l=o*c,m=o*h;t[0]=c*f,t[4]=-u,t[8]=h*f,t[1]=p*u+m,t[5]=a*f,t[9]=d*u-l,t[2]=l*u-d,t[6]=o*f,t[10]=m*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gf,e,Wf)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),Er.crossVectors(nn,ei),s[0]=ei.x,s[4]=Er.x,s[8]=nn.x,s[1]=ei.y,s[5]=Er.y,s[9]=nn.y,s[2]=ei.z,s[6]=Er.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],u=n[5],p=n[9],d=n[13],l=n[2],m=n[6],v=n[10],g=n[14],_=n[3],x=n[7],S=n[11],E=n[15],M=s[0],A=s[4],U=s[8],T=s[12],y=s[1],B=s[5],Y=s[9],I=s[13],b=s[2],N=s[6],V=s[10],ie=s[14],R=s[3],P=s[7],X=s[11],q=s[15];return r[0]=a*M+o*y+c*b+h*R,r[4]=a*A+o*B+c*N+h*P,r[8]=a*U+o*Y+c*V+h*X,r[12]=a*T+o*I+c*ie+h*q,r[1]=f*M+u*y+p*b+d*R,r[5]=f*A+u*B+p*N+d*P,r[9]=f*U+u*Y+p*V+d*X,r[13]=f*T+u*I+p*ie+d*q,r[2]=l*M+m*y+v*b+g*R,r[6]=l*A+m*B+v*N+g*P,r[10]=l*U+m*Y+v*V+g*X,r[14]=l*T+m*I+v*ie+g*q,r[3]=_*M+x*y+S*b+E*R,r[7]=_*A+x*B+S*N+E*P,r[11]=_*U+x*Y+S*V+E*X,r[15]=_*T+x*I+S*ie+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],f=e[2],u=e[6],p=e[10],d=e[14],l=e[3],m=e[7],v=e[11],g=e[15];return l*(+r*c*u-s*h*u-r*o*p+n*h*p+s*o*d-n*c*d)+m*(+t*c*d-t*h*p+r*a*p-s*a*d+s*h*f-r*c*f)+v*(+t*h*u-t*o*d-r*a*u+n*a*d+r*o*f-n*h*f)+g*(-s*o*f-t*c*u+t*o*p+s*a*u-n*a*p+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],u=e[9],p=e[10],d=e[11],l=e[12],m=e[13],v=e[14],g=e[15],_=u*v*h-m*p*h+m*c*d-o*v*d-u*c*g+o*p*g,x=l*p*h-f*v*h-l*c*d+a*v*d+f*c*g-a*p*g,S=f*m*h-l*u*h+l*o*d-a*m*d-f*o*g+a*u*g,E=l*u*c-f*m*c-l*o*p+a*m*p+f*o*v-a*u*v,M=t*_+n*x+s*S+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(m*p*r-u*v*r-m*s*d+n*v*d+u*s*g-n*p*g)*A,e[2]=(o*v*r-m*c*r+m*s*h-n*v*h-o*s*g+n*c*g)*A,e[3]=(u*c*r-o*p*r-u*s*h+n*p*h+o*s*d-n*c*d)*A,e[4]=x*A,e[5]=(f*v*r-l*p*r+l*s*d-t*v*d-f*s*g+t*p*g)*A,e[6]=(l*c*r-a*v*r-l*s*h+t*v*h+a*s*g-t*c*g)*A,e[7]=(a*p*r-f*c*r+f*s*h-t*p*h-a*s*d+t*c*d)*A,e[8]=S*A,e[9]=(l*u*r-f*m*r-l*n*d+t*m*d+f*n*g-t*u*g)*A,e[10]=(a*m*r-l*o*r+l*n*h-t*m*h-a*n*g+t*o*g)*A,e[11]=(f*o*r-a*u*r-f*n*h+t*u*h+a*n*d-t*o*d)*A,e[12]=E*A,e[13]=(f*m*s-l*u*s+l*n*p-t*m*p-f*n*v+t*u*v)*A,e[14]=(l*o*s-a*m*s-l*n*c+t*m*c+a*n*v-t*o*v)*A,e[15]=(a*u*s-f*o*s+f*n*c-t*u*c-a*n*p+t*o*p)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,f=a+a,u=o+o,p=r*h,d=r*f,l=r*u,m=a*f,v=a*u,g=o*u,_=c*h,x=c*f,S=c*u,E=n.x,M=n.y,A=n.z;return s[0]=(1-(m+g))*E,s[1]=(d+S)*E,s[2]=(l-x)*E,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(p+g))*M,s[6]=(v+_)*M,s[7]=0,s[8]=(l+x)*A,s[9]=(v-_)*A,s[10]=(1-(p+m))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);let h=1/r,f=1/a,u=1/o;return mn.elements[0]*=h,mn.elements[1]*=h,mn.elements[2]*=h,mn.elements[4]*=f,mn.elements[5]*=f,mn.elements[6]*=f,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Vn){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,l;if(o===Vn)d=-(a+r)/(a-r),l=-2*a*r/(a-r);else if(o===ia)d=-a/(a-r),l=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn){let c=this.elements,h=1/(t-e),f=1/(n-s),u=1/(a-r),p=(t+e)*h,d=(n+s)*f,l,m;if(o===Vn)l=(a+r)*u,m=-2*u;else if(o===ia)l=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new F,mn=new ht,Gf=new F(0,0,0),Wf=new F(1,1,1),ei=new F,Er=new F,nn=new F,qc=new ht,Xc=new li,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qf=0,Yc=new F,qi=new li,Un=new ht,Ar=new F,Ds=new F,Xf=new F,Yf=new li,Zc=new F(1,0,0),$c=new F(0,1,0),Jc=new F(0,0,1),Kc={type:"added"},Zf={type:"removed"},Xi={type:"childadded",child:null},_o={type:"childremoved",child:null},Et=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Wn,n=new li,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Je}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(Jc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(Jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ds,Ar,this.up):Un.lookAt(Ar,Ds,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Un),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zf),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Yf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),l=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),l.length>0&&(n.nodes=l)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new F,Nn=new F,xo=new F,Fn=new F,Yi=new F,Zi=new F,jc=new F,yo=new F,Mo=new F,bo=new F,Di=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),Nn.subVectors(n,t),xo.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Nn),c=gn.dot(xo),h=Nn.dot(Nn),f=Nn.dot(xo),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(h*c-o*f)*p,l=(a*f-o*c)*p;return r.set(1-d-l,l,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),Nn.subVectors(e,t),gn.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),gn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),yo.subVectors(e,n);let c=Yi.dot(yo),h=Zi.dot(yo);if(c<=0&&h<=0)return t.copy(n);Mo.subVectors(e,s);let f=Yi.dot(Mo),u=Zi.dot(Mo);if(f>=0&&u<=f)return t.copy(s);let p=c*u-f*h;if(p<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Yi,a);bo.subVectors(e,r);let d=Yi.dot(bo),l=Zi.dot(bo);if(l>=0&&d<=l)return t.copy(r);let m=d*h-c*l;if(m<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Zi,o);let v=f*l-d*u;if(v<=0&&u-f>=0&&d-l>=0)return jc.subVectors(r,s),o=(u-f)/(u-f+(d-l)),t.copy(s).addScaledVector(jc,o);let g=1/(v+m+p);return a=m*g,o=p*g,t.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function So(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Of(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=So(a,r,e+1/3),this.g=So(a,r,e),this.b=So(a,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return rt.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Vt(Bt.r*255,0,255))*65536+Math.round(Vt(Bt.g*255,0,255))*256+Math.round(Vt(Bt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=kt){rt.fromWorkingColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Cr);let n=oo(ti.h,Cr.h,t),s=oo(ti.s,Cr.s,t),r=oo(ti.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new ke;ke.NAMES=su;var $f=0,qn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=cs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Vo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new F,Rr=new ve,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return iu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qo&&(e.usage=this.usage),e}};var ca=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ha=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jf=0,un=new ht,To=new Et,$i=new F,sn=new Gn,Us=new Gn,Lt=new F,xt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nu(e)?ha:ca)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(sn.min,Us.min),sn.expandByPoint(Lt),Lt.addVectors(sn.max,Us.max),sn.expandByPoint(Lt)):(sn.expandByPoint(Us.min),sn.expandByPoint(Us.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Lt.fromBufferAttribute(o,h),c&&($i.fromBufferAttribute(e,h),Lt.add($i)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new F,c[U]=new F;let h=new F,f=new F,u=new F,p=new ve,d=new ve,l=new ve,m=new F,v=new F;function g(U,T,y){h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),p.fromBufferAttribute(r,U),d.fromBufferAttribute(r,T),l.fromBufferAttribute(r,y),f.sub(h),u.sub(h),d.sub(p),l.sub(p);let B=1/(d.x*l.y-l.x*d.y);isFinite(B)&&(m.copy(f).multiplyScalar(l.y).addScaledVector(u,-d.y).multiplyScalar(B),v.copy(u).multiplyScalar(d.x).addScaledVector(f,-l.x).multiplyScalar(B),o[U].add(m),o[T].add(m),o[y].add(m),c[U].add(v),c[T].add(v),c[y].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,T=_.length;U<T;++U){let y=_[U],B=y.start,Y=y.count;for(let I=B,b=B+Y;I<b;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new F,S=new F,E=new F,M=new F;function A(U){E.fromBufferAttribute(s,U),M.copy(E);let T=o[U];x.copy(T),x.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(M,T);let B=S.dot(c[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,B)}for(let U=0,T=_.length;U<T;++U){let y=_[U],B=y.start,Y=y.count;for(let I=B,b=B+Y;I<b;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,h=new F,f=new F,u=new F;if(e)for(let p=0,d=e.count;p<d;p+=3){let l=e.getX(p+0),m=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,l),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,v),o.add(f),c.add(f),h.add(f),n.setXYZ(l,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){let h=o.array,f=o.itemSize,u=o.normalized,p=new h.constructor(c.length*f),d=0,l=0;for(let m=0,v=c.length;m<v;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*f;for(let g=0;g<f;g++)p[l++]=h[d++]}return new Wt(p,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,u=h.length;f<u;f++){let p=h[f],d=e(p,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,p=h.length;u<p;u++){let d=h[u];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let p=0,d=u.length;p<d;p++)f.push(u[p].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new ht,Ti=new oa,Pr=new ci,eh=new F,Ji=new F,Ki=new F,ji=new F,wo=new F,Ir=new F,Lr=new ve,Dr=new ve,Ur=new ve,th=new F,nh=new F,ih=new F,Nr=new F,Fr=new F,Ge=class extends Et{constructor(e=new xt,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],u=r[c];f!==0&&(wo.fromBufferAttribute(u,e),a?Ir.addScaledVector(wo,f):Ir.addScaledVector(wo.sub(t),f))}t.add(Ir)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Pr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Pr,eh)===null||Ti.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(Qc.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let l=0,m=p.length;l<m;l++){let v=p[l],g=a[v.materialIndex],_=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let S=_,E=x;S<E;S+=3){let M=o.getX(S),A=o.getX(S+1),U=o.getX(S+2);s=Or(this,g,e,n,h,f,u,M,A,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=l,g=m;v<g;v+=3){let _=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=Or(this,a,e,n,h,f,u,_,x,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let l=0,m=p.length;l<m;l++){let v=p[l],g=a[v.materialIndex],_=Math.max(v.start,d.start),x=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let S=_,E=x;S<E;S+=3){let M=S,A=S+1,U=S+2;s=Or(this,g,e,n,h,f,u,M,A,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let v=l,g=m;v<g;v+=3){let _=v,x=v+1,S=v+2;s=Or(this,a,e,n,h,f,u,_,x,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Kf(i,e,t,n,s,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===si,o),c===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Fr);return h<t.near||h>t.far?null:{distance:h,point:Fr.clone(),object:i}}function Or(i,e,t,n,s,r,a,o,c,h){i.getVertexPosition(o,Ji),i.getVertexPosition(c,Ki),i.getVertexPosition(h,ji);let f=Kf(i,e,t,n,Ji,Ki,ji,Nr);if(f){s&&(Lr.fromBufferAttribute(s,o),Dr.fromBufferAttribute(s,c),Ur.fromBufferAttribute(s,h),f.uv=Di.getInterpolation(Nr,Ji,Ki,ji,Lr,Dr,Ur,new ve)),r&&(Lr.fromBufferAttribute(r,o),Dr.fromBufferAttribute(r,c),Ur.fromBufferAttribute(r,h),f.uv1=Di.getInterpolation(Nr,Ji,Ki,ji,Lr,Dr,Ur,new ve)),a&&(th.fromBufferAttribute(a,o),nh.fromBufferAttribute(a,c),ih.fromBufferAttribute(a,h),f.normal=Di.getInterpolation(Nr,Ji,Ki,ji,th,nh,ih,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new F,materialIndex:0};Di.getNormal(Ji,Ki,ji,u.normal),f.face=u}return f}var ot=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],u=[],p=0,d=0;l("z","y","x",-1,-1,n,t,e,a,r,0),l("z","y","x",1,-1,n,t,-e,a,r,1),l("x","z","y",1,1,e,n,t,s,a,2),l("x","z","y",1,-1,e,n,-t,s,a,3),l("x","y","z",1,-1,e,t,n,s,r,4),l("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(u,2));function l(m,v,g,_,x,S,E,M,A,U,T){let y=S/A,B=E/U,Y=S/2,I=E/2,b=M/2,N=A+1,V=U+1,ie=0,R=0,P=new F;for(let X=0;X<V;X++){let q=X*B-I;for(let k=0;k<N;k++){let W=k*y-Y;P[m]=W*_,P[v]=q*x,P[g]=b,h.push(P.x,P.y,P.z),P[m]=0,P[v]=0,P[g]=M>0?1:-1,f.push(P.x,P.y,P.z),u.push(k/A),u.push(1-X/U),ie+=1}}for(let X=0;X<U;X++)for(let q=0;q<A;q++){let k=p+q+N*X,W=p+q+N*(X+1),D=p+(q+1)+N*(X+1),O=p+(q+1)+N*X;c.push(k,W,O),c.push(W,D,O),R+=6}o.addGroup(d,R,T),d+=R,p+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function jf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Cn={clone:ms,merge:Zt},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=jf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ua=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new F,sh=new ve,rh=new ve,Ht=class extends ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,es=1,Jo=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Qi,es,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Qi,es,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Qi,es,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Qi,es,e,t);o.layers=this.layers,this.add(o);let c=new Ht(Qi,es,e,t);c.layers=this.layers,this.add(c);let h=new Ht(Qi,es,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,p,d),e.xr.enabled=l,n.texture.needsPMREMUpdate=!0}},fa=class extends jt{constructor(e,t,n,s,r,a,o,c,h,f){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:En});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=vn),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Eo=new F,td=new F,nd=new Je,zn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eo.subVectors(n,t).cross(td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nd.getNormalMatrix(e),s=this.coplanarPoint(Eo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new ci,zr=new F,$s=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],d=s[8],l=s[9],m=s[10],v=s[11],g=s[12],_=s[13],x=s[14],S=s[15];if(n[0].setComponents(c-r,p-h,v-d,S-g).normalize(),n[1].setComponents(c+r,p+h,v+d,S+g).normalize(),n[2].setComponents(c+a,p+f,v+l,S+_).normalize(),n[3].setComponents(c-a,p-f,v-l,S-_).normalize(),n[4].setComponents(c-o,p-u,v-m,S-x).normalize(),t===Vn)n[5].setComponents(c+o,p+u,v+m,S+x).normalize();else if(t===ia)n[5].setComponents(o,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function au(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function id(i){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c._updateRange,p=c.updateRanges;if(i.bindBuffer(h,o),u.count===-1&&p.length===0&&i.bufferSubData(h,0,f),p.length!==0){for(let d=0,l=p.length;d<l;d++){let m=p[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}u.count!==-1&&(i.bufferSubData(h,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count),u.count=-1),c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var ft=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,u=e/o,p=t/c,d=[],l=[],m=[],v=[];for(let g=0;g<f;g++){let _=g*p-a;for(let x=0;x<h;x++){let S=x*u-r;l.push(S,-_,0),m.push(0,0,1),v.push(x/o),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let x=_+h*g,S=_+h*(g+1),E=_+1+h*(g+1),M=_+1+h*g;d.push(x,S,M),d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ad=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,xp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
	#endif
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Fm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:hd,aomap_pars_fragment:ud,batching_pars_vertex:fd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:vd,bumpmap_pars_fragment:_d,clipping_planes_fragment:xd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:bd,color_fragment:Sd,color_pars_fragment:Td,color_pars_vertex:wd,color_vertex:Ed,common:Ad,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Pd,displacementmap_vertex:Id,emissivemap_fragment:Ld,emissivemap_pars_fragment:Dd,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:zd,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Jd,envmap_vertex:kd,fog_vertex:Vd,fog_pars_vertex:Hd,fog_fragment:Gd,fog_pars_fragment:Wd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Xd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Zd,lights_pars_begin:$d,lights_toon_fragment:Kd,lights_toon_pars_fragment:jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:vp,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:yp,normal_fragment_begin:Mp,normal_fragment_maps:bp,normal_pars_fragment:Sp,normal_pars_vertex:Tp,normal_vertex:wp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Pp,opaque_fragment:Ip,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Up,dithering_fragment:Np,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:kp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Hp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:qp,skinnormal_vertex:Xp,specularmap_fragment:Yp,specularmap_pars_fragment:Zp,tonemapping_fragment:$p,tonemapping_pars_fragment:Jp,transmission_fragment:Kp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:em,uv_vertex:tm,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:fm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:vm,meshbasic_frag:_m,meshlambert_vert:xm,meshlambert_frag:ym,meshmatcap_vert:Mm,meshmatcap_frag:bm,meshnormal_vert:Sm,meshnormal_frag:Tm,meshphong_vert:wm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Cm,meshtoon_vert:Rm,meshtoon_frag:Pm,points_vert:Im,points_frag:Lm,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Nm,sprite_frag:Fm},we={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Sn={basic:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Zt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Zt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Zt([we.points,we.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Zt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Zt([we.common,we.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Zt([we.sprite,we.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Zt([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Zt([we.lights,we.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Sn.physical={uniforms:Zt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Br={r:0,b:0,g:0},Ei=new Wn,Om=new ht;function zm(i,e,t,n,s,r,a){let o=new ke(0),c=r===!0?0:1,h,f,u=null,p=0,d=null;function l(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function m(_){let x=!1,S=l(_);S===null?g(o,c):S&&S.isColor&&(g(S,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil)}function v(_,x){let S=l(x);S&&(S.isCubeTexture||S.mapping===Ua)?(f===void 0&&(f=new Ge(new ot(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:ms(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ei.copy(x.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Ei)),f.material.toneMapped=rt.getTransfer(S.colorSpace)!==ct,(u!==S||p!==S.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=S,p=S.version,d=i.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ge(new ft(2,2),new nt({name:"BackgroundMaterial",uniforms:ms(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=rt.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,p=S.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function g(_,x){_.getRGB(Br,ru(i)),n.buffers.color.setClear(Br.r,Br.g,Br.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(o,c)},render:m,addToRenderList:v}}function Bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(y,B,Y,I,b){let N=!1,V=u(I,Y,B);r!==V&&(r=V,h(r.object)),N=d(y,I,Y,b),N&&l(y,I,Y,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,S(y,B,Y,I),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function u(y,B,Y){let I=Y.wireframe===!0,b=n[y.id];b===void 0&&(b={},n[y.id]=b);let N=b[B.id];N===void 0&&(N={},b[B.id]=N);let V=N[I];return V===void 0&&(V=p(c()),N[I]=V),V}function p(y){let B=[],Y=[],I=[];for(let b=0;b<t;b++)B[b]=0,Y[b]=0,I[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:I,object:y,attributes:{},index:null}}function d(y,B,Y,I){let b=r.attributes,N=B.attributes,V=0,ie=Y.getAttributes();for(let R in ie)if(ie[R].location>=0){let X=b[R],q=N[R];if(q===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),X===void 0||X.attribute!==q||q&&X.data!==q.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function l(y,B,Y,I){let b={},N=B.attributes,V=0,ie=Y.getAttributes();for(let R in ie)if(ie[R].location>=0){let X=N[R];X===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));let q={};q.attribute=X,X&&X.data&&(q.data=X.data),b[R]=q,V++}r.attributes=b,r.attributesNum=V,r.index=I}function m(){let y=r.newAttributes;for(let B=0,Y=y.length;B<Y;B++)y[B]=0}function v(y){g(y,0)}function g(y,B){let Y=r.newAttributes,I=r.enabledAttributes,b=r.attributeDivisors;Y[y]=1,I[y]===0&&(i.enableVertexAttribArray(y),I[y]=1),b[y]!==B&&(i.vertexAttribDivisor(y,B),b[y]=B)}function _(){let y=r.newAttributes,B=r.enabledAttributes;for(let Y=0,I=B.length;Y<I;Y++)B[Y]!==y[Y]&&(i.disableVertexAttribArray(Y),B[Y]=0)}function x(y,B,Y,I,b,N,V){V===!0?i.vertexAttribIPointer(y,B,Y,b,N):i.vertexAttribPointer(y,B,Y,I,b,N)}function S(y,B,Y,I){m();let b=I.attributes,N=Y.getAttributes(),V=B.defaultAttributeValues;for(let ie in N){let R=N[ie];if(R.location>=0){let P=b[ie];if(P===void 0&&(ie==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),ie==="instanceColor"&&y.instanceColor&&(P=y.instanceColor)),P!==void 0){let X=P.normalized,q=P.itemSize,k=e.get(P);if(k===void 0)continue;let W=k.buffer,D=k.type,O=k.bytesPerElement,K=D===i.INT||D===i.UNSIGNED_INT||P.gpuType===Yh;if(P.isInterleavedBufferAttribute){let $=P.data,oe=$.stride,me=P.offset;if($.isInstancedInterleavedBuffer){for(let z=0;z<R.locationSize;z++)g(R.location+z,$.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let z=0;z<R.locationSize;z++)v(R.location+z);i.bindBuffer(i.ARRAY_BUFFER,W);for(let z=0;z<R.locationSize;z++)x(R.location+z,q/R.locationSize,D,X,oe*O,(me+q/R.locationSize*z)*O,K)}else{if(P.isInstancedBufferAttribute){for(let $=0;$<R.locationSize;$++)g(R.location+$,P.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let $=0;$<R.locationSize;$++)v(R.location+$);i.bindBuffer(i.ARRAY_BUFFER,W);for(let $=0;$<R.locationSize;$++)x(R.location+$,q/R.locationSize,D,X,q*O,q/R.locationSize*$*O,K)}}else if(V!==void 0){let X=V[ie];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(R.location,X);break;case 3:i.vertexAttrib3fv(R.location,X);break;case 4:i.vertexAttrib4fv(R.location,X);break;default:i.vertexAttrib1fv(R.location,X)}}}}_()}function E(){U();for(let y in n){let B=n[y];for(let Y in B){let I=B[Y];for(let b in I)f(I[b].object),delete I[b];delete B[Y]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let B=n[y.id];for(let Y in B){let I=B[Y];for(let b in I)f(I[b].object),delete I[b];delete B[Y]}delete n[y.id]}function A(y){for(let B in n){let Y=n[B];if(Y[y.id]===void 0)continue;let I=Y[y.id];for(let b in I)f(I[b].object),delete I[b];delete Y[y.id]}}function U(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:v,disableUnusedAttributes:_}}function km(i,e,t){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),t.update(f,n,1)}function a(h,f,u){u!==0&&(i.drawArraysInstanced(n,h,f,u),t.update(f,n,u))}function o(h,f,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u;d++)this.render(h[d],f[d]);else{p.multiDrawArraysWEBGL(n,h,0,f,0,u);let d=0;for(let l=0;l<u;l++)d+=f[l];t.update(d,n,1)}}function c(h,f,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<h.length;l++)a(h[l],f[l],p[l]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,p,0,u);let l=0;for(let m=0;m<u;m++)l+=f[m];for(let m=0;m<p.length;m++)t.update(l,n,p[m])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Vm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==wn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let A=M===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ri&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==kn&&!A)}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),l=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:l,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:S,maxSamples:E}}function Hm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zn,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=f(u,p,0)},this.setState=function(u,p,d){let l=u.clippingPlanes,m=u.clipIntersection,v=u.clipShadows,g=i.get(u);if(!s||l===null||l.length===0||r&&!v)r?f(null):h();else{let _=r?0:n,x=_*4,S=g.clippingState||null;c.value=S,S=f(l,p,x,d);for(let E=0;E!==x;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,p,d,l){let m=u!==null?u.length:0,v=null;if(m!==0){if(v=c.value,l!==!0||v===null){let g=d+m*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<g)&&(v=new Float32Array(g));for(let x=0,S=d;x!==m;++x,S+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(v,S),v[S+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}}function Gm(i){let e=new WeakMap;function t(a,o){return o===Ho?a.mapping=ds:o===Go&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ho||o===Go)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ko(c.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var gs=class extends ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},os=4,ah=[.125,.215,.35,.446,.526,.582],Pi=20,Ao=new gs,oh=new ke,Co=null,Ro=0,Po=0,Io=!1,Ci=(1+Math.sqrt(5))/2,ts=1/Ci,lh=[new F(-Ci,ts,0),new F(Ci,ts,0),new F(-ts,0,Ci),new F(ts,0,Ci),new F(0,Ci,-ts),new F(0,Ci,ts),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Co,Ro,Po),this._renderer.xr.enabled=Io,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:an,format:wn,colorSpace:vi,depthBuffer:!1},s=ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(r)),this._blurMaterial=qm(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,n,s){let o=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(oh),f.toneMapping=An,f.autoClear=!1;let d=new ut({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),l=new Ge(new ot,d),m=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,m=!0):(d.color.copy(oh),m=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(o.up.set(0,c[g],0),o.lookAt(h[g],0,0)):_===1?(o.up.set(0,0,c[g]),o.lookAt(0,h[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,h[g]));let x=this._cubeSize;kr(s,_*x,g>2?x:0,x,x),f.setRenderTarget(s),m&&f.render(l,o),f.render(e,o)}l.geometry.dispose(),l.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ds||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;kr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ao)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lh[(s-r-1)%lh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Ge(this._lodPlanes[s],h),p=h.uniforms,d=this._sizeLods[n]-1,l=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),m=r/l,v=isFinite(r)?1+Math.floor(f*m):Pi;v>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Pi}`);let g=[],_=0;for(let A=0;A<Pi;++A){let U=A/m,T=Math.exp(-U*U/2);g.push(T),A===0?_+=T:A<v&&(_+=2*T)}for(let A=0;A<g.length;A++)g[A]=g[A]/_;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=l,p.mipInt.value=x-n;let S=this._sizeLods[s],E=3*S*(s>x-os?s-x+os:0),M=4*(this._cubeSize-S);kr(t,E,M,3*S,2*S),c.setRenderTarget(t),c.render(u,Ao)}};function Wm(i){let e=[],t=[],n=[],s=i,r=i-os+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-os?c=ah[a-i+os-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),f=-h,u=1+h,p=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,l=6,m=3,v=2,g=1,_=new Float32Array(m*l*d),x=new Float32Array(v*l*d),S=new Float32Array(g*l*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,U=M>2?0:-1,T=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];_.set(T,m*l*M),x.set(p,v*l*M);let y=[M,M,M,M,M,M];S.set(y,g*l*M)}let E=new xt;E.setAttribute("position",new Wt(_,m)),E.setAttribute("uv",new Wt(x,v)),E.setAttribute("faceIndex",new Wt(S,g)),e.push(E),s>os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ch(i,e,t){let n=new Dt(i,e,t);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qm(i,e,t){let n=new Float32Array(Pi),s=new F(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function hh(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function uh(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function Xm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===Ho||c===Go,f=c===ds||c===ps;if(h||f){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new da(i)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new da(i)),u=h?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,e,t,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let l in p.attributes)e.remove(p.attributes[l]);for(let l in p.morphAttributes){let m=p.morphAttributes[l];for(let v=0,g=m.length;v<g;v++)e.remove(m[v])}p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let l in p)e.update(p[l],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let l in d){let m=d[l];for(let v=0,g=m.length;v<g;v++)e.update(m[v],i.ARRAY_BUFFER)}}function h(u){let p=[],d=u.index,l=u.attributes.position,m=0;if(d!==null){let _=d.array;m=d.version;for(let x=0,S=_.length;x<S;x+=3){let E=_[x+0],M=_[x+1],A=_[x+2];p.push(E,M,M,A,A,E)}}else if(l!==void 0){let _=l.array;m=l.version;for(let x=0,S=_.length/3-1;x<S;x+=3){let E=x+0,M=x+1,A=x+2;p.push(E,M,M,A,A,E)}}else return;let v=new(nu(p)?ha:ca)(p,1);v.version=m;let g=r.get(u);g&&e.remove(g),r.set(u,v)}function f(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function $m(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function h(p,d,l){l!==0&&(i.drawElementsInstanced(n,d,r,p*a,l),t.update(d,n,l))}function f(p,d,l){if(l===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l;v++)this.render(p[v]/a,d[v]);else{m.multiDrawElementsWEBGL(n,d,0,r,p,0,l);let v=0;for(let g=0;g<l;g++)v+=d[g];t.update(v,n,1)}}function u(p,d,l,m){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<p.length;g++)h(p[g]/a,d[g],m[g]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,m,0,l);let g=0;for(let _=0;_<l;_++)g+=d[_];for(let _=0;_<m.length;_++)t.update(g,n,m[_])}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,p=n.get(o);if(p===void 0||p.count!==u){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,l=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;d===!0&&(x=1),l===!0&&(x=2),m===!0&&(x=3);let S=o.attributes.position.count*x,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*E*4*u),A=new aa(M,S,E,u);A.type=kn,A.needsUpdate=!0;let U=x*4;for(let y=0;y<u;y++){let B=v[y],Y=g[y],I=_[y],b=S*E*4*y;for(let N=0;N<B.count;N++){let V=N*U;d===!0&&(s.fromBufferAttribute(B,N),M[b+V+0]=s.x,M[b+V+1]=s.y,M[b+V+2]=s.z,M[b+V+3]=0),l===!0&&(s.fromBufferAttribute(Y,N),M[b+V+4]=s.x,M[b+V+5]=s.y,M[b+V+6]=s.z,M[b+V+7]=0),m===!0&&(s.fromBufferAttribute(I,N),M[b+V+8]=s.x,M[b+V+9]=s.y,M[b+V+10]=s.z,M[b+V+11]=I.itemSize===4?s.w:1)}}p={count:u,texture:A,size:new ve(S,E)},n.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<h.length;m++)d+=h[m];let l=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",l),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function jm(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var vs=class extends jt{constructor(e,t,n,s,r,a,o,c,h,f){if(f=f!==void 0?f:hs,f!==hs&&f!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===hs&&(n=ai),n===void 0&&f===Zs&&(n=lr),super(null,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Gt,this.minFilter=c!==void 0?c:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ou=new jt,lu=new vs(1,1);lu.compareFunction=tu;var cu=new aa,hu=new $o,uu=new fa,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function i0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Ct(t,n)}}function s0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Ct(t,n)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Ct(t,n)}}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function h0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function p0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?lu:ou;t.setTexture2D(e||r,s)}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hu,s)}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||uu,s)}function v0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cu,s)}function _0(i){switch(i){case 5126:return Qm;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return f0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}function x0(i,e){i.uniform1fv(this.addr,e)}function y0(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function M0(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function b0(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function S0(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T0(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w0(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E0(i,e){i.uniform1iv(this.addr,e)}function A0(i,e){i.uniform2iv(this.addr,e)}function C0(i,e){i.uniform3iv(this.addr,e)}function R0(i,e){i.uniform4iv(this.addr,e)}function P0(i,e){i.uniform1uiv(this.addr,e)}function I0(i,e){i.uniform2uiv(this.addr,e)}function L0(i,e){i.uniform3uiv(this.addr,e)}function D0(i,e){i.uniform4uiv(this.addr,e)}function U0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ou,r[a])}function N0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hu,r[a])}function F0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||uu,r[a])}function O0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cu,r[a])}function z0(i){switch(i){case 5126:return x0;case 35664:return y0;case 35665:return M0;case 35666:return b0;case 35674:return S0;case 35675:return T0;case 35676:return w0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}var jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}},Qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lo=/(\w+)(\])?(\[|\.)?/g;function vh(i,e){i.seq.push(e),i.map[e.id]=e}function B0(i,e,t){let n=i.name,s=n.length;for(Lo.lastIndex=0;;){let r=Lo.exec(n),a=Lo.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){vh(t,h===void 0?new jo(o,i,e):new Qo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new el(o),vh(t,u)),t=u}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);B0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _h(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k0=37297,V0=0;function H0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function G0(i){let e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(i),n;switch(e===t?n="":e===na&&t===ta?n="LinearDisplayP3ToLinearSRGB":e===ta&&t===na&&(n="LinearSRGBToLinearDisplayP3"),i){case vi:case Na:return[n,"LinearTransferOETF"];case kt:case zl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function xh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+H0(i.getShaderSource(e),a)}else return s}function W0(i,e){let t=G0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function q0(i,e){let t;switch(e){case Il:t="Linear";break;case Ll:t="Reinhard";break;case Dl:t="OptimizedCineon";break;case Ul:t="ACESFilmic";break;case Nl:t="AgX";break;case Fl:t="Neutral";break;case vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function X0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Y0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hs(i){return i!==""}function yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace($0,K0)}var J0=new Map;function K0(i,e){let t=$e[e];if(t===void 0){let n=J0.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tl(t)}var j0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(j0,Q0)}function Q0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function eg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function tg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ng(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ps&&(e="ENVMAP_MODE_REFRACTION"),e}function ig(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function sg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=eg(t),h=tg(t),f=ng(t),u=ig(t),p=sg(t),d=X0(t),l=Y0(r),m=s.createProgram(),v,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Hs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Hs).join(`
`),g.length>0&&(g+=`
`)):(v=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),g=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?$e.tonemapping_pars_fragment:"",t.toneMapping!==An?q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=tl(a),a=yh(a,t),a=Mh(a,t),o=tl(o),o=yh(o,t),o=Mh(o,t),a=bh(a),o=bh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+v+a,S=_+g+o,E=_h(s,s.VERTEX_SHADER,x),M=_h(s,s.FRAGMENT_SHADER,S);s.attachShader(m,E),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(B){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(E).trim(),b=s.getShaderInfoLog(M).trim(),N=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,M);else{let ie=xh(s,E,"vertex"),R=xh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Y+`
`+ie+`
`+R)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(I===""||b==="")&&(V=!1);V&&(B.diagnostics={runnable:N,programLog:Y,vertexShader:{log:I,prefix:v},fragmentShader:{log:b,prefix:g}})}s.deleteShader(E),s.deleteShader(M),U=new fs(s,m),T=Z0(s,m)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,k0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=M,this}var ag=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new il(e),t.set(e,n)),n}},il=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function og(i,e,t,n,s,r,a){let o=new la,c=new nl,h=new Set,f=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(T){return h.add(T),T===0?"uv":`uv${T}`}function v(T,y,B,Y,I){let b=Y.fog,N=I.geometry,V=T.isMeshStandardMaterial?Y.environment:null,ie=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),R=ie&&ie.mapping===Ua?ie.image.height:null,P=l[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=X!==void 0?X.length:0,k=0;N.morphAttributes.position!==void 0&&(k=1),N.morphAttributes.normal!==void 0&&(k=2),N.morphAttributes.color!==void 0&&(k=3);let W,D,O,K;if(P){let Ke=Sn[P];W=Ke.vertexShader,D=Ke.fragmentShader}else W=T.vertexShader,D=T.fragmentShader,c.update(T),O=c.getVertexShaderID(T),K=c.getFragmentShaderID(T);let $=i.getRenderTarget(),oe=I.isInstancedMesh===!0,me=I.isBatchedMesh===!0,z=!!T.map,Se=!!T.matcap,Me=!!ie,xe=!!T.aoMap,ye=!!T.lightMap,Re=!!T.bumpMap,Ue=!!T.normalMap,Ne=!!T.displacementMap,be=!!T.emissiveMap,L=!!T.metalnessMap,w=!!T.roughnessMap,Q=T.anisotropy>0,ue=T.clearcoat>0,le=T.dispersion>0,he=T.iridescence>0,Oe=T.sheen>0,Te=T.transmission>0,_e=Q&&!!T.anisotropyMap,Ee=ue&&!!T.clearcoatMap,ce=ue&&!!T.clearcoatNormalMap,De=ue&&!!T.clearcoatRoughnessMap,G=he&&!!T.iridescenceMap,j=he&&!!T.iridescenceThicknessMap,ne=Oe&&!!T.sheenColorMap,se=Oe&&!!T.sheenRoughnessMap,pe=!!T.specularMap,Ae=!!T.specularColorMap,Ce=!!T.specularIntensityMap,H=Te&&!!T.transmissionMap,fe=Te&&!!T.thicknessMap,re=!!T.gradientMap,J=!!T.alphaMap,de=T.alphaTest>0,Pe=!!T.alphaHash,Ve=!!T.extensions,Qe=An;T.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let lt={shaderID:P,shaderType:T.type,shaderName:T.name,vertexShader:W,fragmentShader:D,defines:T.defines,customVertexShaderID:O,customFragmentShaderID:K,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:me,instancing:oe,instancingColor:oe&&I.instanceColor!==null,instancingMorph:oe&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vi,alphaToCoverage:!!T.alphaToCoverage,map:z,matcap:Se,envMap:Me,envMapMode:Me&&ie.mapping,envMapCubeUVHeight:R,aoMap:xe,lightMap:ye,bumpMap:Re,normalMap:Ue,displacementMap:p&&Ne,emissiveMap:be,normalMapObjectSpace:Ue&&T.normalMapType===Rf,normalMapTangentSpace:Ue&&T.normalMapType===eu,metalnessMap:L,roughnessMap:w,anisotropy:Q,anisotropyMap:_e,clearcoat:ue,clearcoatMap:Ee,clearcoatNormalMap:ce,clearcoatRoughnessMap:De,dispersion:le,iridescence:he,iridescenceMap:G,iridescenceThicknessMap:j,sheen:Oe,sheenColorMap:ne,sheenRoughnessMap:se,specularMap:pe,specularColorMap:Ae,specularIntensityMap:Ce,transmission:Te,transmissionMap:H,thicknessMap:fe,gradientMap:re,opaque:T.transparent===!1&&T.blending===cs&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:Pe,combine:T.combine,mapUv:z&&m(T.map.channel),aoMapUv:xe&&m(T.aoMap.channel),lightMapUv:ye&&m(T.lightMap.channel),bumpMapUv:Re&&m(T.bumpMap.channel),normalMapUv:Ue&&m(T.normalMap.channel),displacementMapUv:Ne&&m(T.displacementMap.channel),emissiveMapUv:be&&m(T.emissiveMap.channel),metalnessMapUv:L&&m(T.metalnessMap.channel),roughnessMapUv:w&&m(T.roughnessMap.channel),anisotropyMapUv:_e&&m(T.anisotropyMap.channel),clearcoatMapUv:Ee&&m(T.clearcoatMap.channel),clearcoatNormalMapUv:ce&&m(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&m(T.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&m(T.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(T.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&m(T.sheenColorMap.channel),sheenRoughnessMapUv:se&&m(T.sheenRoughnessMap.channel),specularMapUv:pe&&m(T.specularMap.channel),specularColorMapUv:Ae&&m(T.specularColorMap.channel),specularIntensityMapUv:Ce&&m(T.specularIntensityMap.channel),transmissionMapUv:H&&m(T.transmissionMap.channel),thicknessMapUv:fe&&m(T.thicknessMap.channel),alphaMapUv:J&&m(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ue||Q),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(z||J),fog:!!b,useFog:T.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:k,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:z&&T.map.isVideoTexture===!0&&rt.getTransfer(T.map.colorSpace)===ct,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Bn,flipSided:T.side===Kt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ve&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Ve&&T.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function g(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let B in T.defines)y.push(B),y.push(T.defines[B]);return T.isRawShaderMaterial===!1&&(_(y,T),x(y,T),y.push(i.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function _(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function x(T,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),T.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.useLegacyLights&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.alphaToCoverage&&o.enable(20),T.push(o.mask)}function S(T){let y=l[T.type],B;if(y){let Y=Sn[y];B=Cn.clone(Y.uniforms)}else B=T.uniforms;return B}function E(T,y){let B;for(let Y=0,I=f.length;Y<I;Y++){let b=f[Y];if(b.cacheKey===y){B=b,++B.usedTimes;break}}return B===void 0&&(B=new rg(i,y,T,r),f.push(B)),B}function M(T){if(--T.usedTimes===0){let y=f.indexOf(T);f[y]=f[f.length-1],f.pop(),T.destroy()}}function A(T){c.remove(T)}function U(){c.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:f,dispose:U}}function lg(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function cg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,d,l,m,v){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:p,material:d,groupOrder:l,renderOrder:u.renderOrder,z:m,group:v},i[e]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=d,g.groupOrder=l,g.renderOrder=u.renderOrder,g.z=m,g.group=v),e++,g}function o(u,p,d,l,m,v){let g=a(u,p,d,l,m,v);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(u,p,d,l,m,v){let g=a(u,p,d,l,m,v);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function h(u,p){t.length>1&&t.sort(u||cg),n.length>1&&n.sort(p||Th),s.length>1&&s.sort(p||Th)}function f(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function hg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wh,i.set(n,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dg=0;function pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mg(i){let e=new ug,t=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);let s=new F,r=new ht,a=new ht;function o(h,f){let u=0,p=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let l=0,m=0,v=0,g=0,_=0,x=0,S=0,E=0,M=0,A=0,U=0;h.sort(pg);let T=f===!0?Math.PI:1;for(let B=0,Y=h.length;B<Y;B++){let I=h[B],b=I.color,N=I.intensity,V=I.distance,ie=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=b.r*N*T,p+=b.g*N*T,d+=b.b*N*T;else if(I.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(I.sh.coefficients[R],N);U++}else if(I.isDirectionalLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity*T),I.castShadow){let P=I.shadow,X=t.get(I);X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize=P.mapSize,n.directionalShadow[l]=X,n.directionalShadowMap[l]=ie,n.directionalShadowMatrix[l]=I.shadow.matrix,x++}n.directional[l]=R,l++}else if(I.isSpotLight){let R=e.get(I);R.position.setFromMatrixPosition(I.matrixWorld),R.color.copy(b).multiplyScalar(N*T),R.distance=V,R.coneCos=Math.cos(I.angle),R.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),R.decay=I.decay,n.spot[v]=R;let P=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,P.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=P.matrix,I.castShadow){let X=t.get(I);X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize=P.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=ie,E++}v++}else if(I.isRectAreaLight){let R=e.get(I);R.color.copy(b).multiplyScalar(N),R.halfWidth.set(I.width*.5,0,0),R.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=R,g++}else if(I.isPointLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity*T),R.distance=I.distance,R.decay=I.decay,I.castShadow){let P=I.shadow,X=t.get(I);X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize=P.mapSize,X.shadowCameraNear=P.camera.near,X.shadowCameraFar=P.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=R,m++}else if(I.isHemisphereLight){let R=e.get(I);R.skyColor.copy(I.color).multiplyScalar(N*T),R.groundColor.copy(I.groundColor).multiplyScalar(N*T),n.hemi[_]=R,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let y=n.hash;(y.directionalLength!==l||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==_||y.numDirectionalShadows!==x||y.numPointShadows!==S||y.numSpotShadows!==E||y.numSpotMaps!==M||y.numLightProbes!==U)&&(n.directional.length=l,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=_,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=E+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=U,y.directionalLength=l,y.pointLength=m,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=_,y.numDirectionalShadows=x,y.numPointShadows=S,y.numSpotShadows=E,y.numSpotMaps=M,y.numLightProbes=U,n.version=dg++)}function c(h,f){let u=0,p=0,d=0,l=0,m=0,v=f.matrixWorldInverse;for(let g=0,_=h.length;g<_;g++){let x=h[g];if(x.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),u++}else if(x.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),d++}else if(x.isRectAreaLight){let S=n.rectArea[l];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(v),a.identity(),r.copy(x.matrixWorld),r.premultiply(v),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),l++}else if(x.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(v),p++}else if(x.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(v),m++}}}return{setup:o,setupView:c,state:n}}function Eh(i){let e=new mg(i),t=[],n=[];function s(f){h.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(f){e.setup(t,f)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function gg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Eh(i),e.set(s,[o])):r>=a.length?(o=new Eh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Js=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`;function xg(i,e,t){let n=new $s,s=new ve,r=new ve,a=new dt,o=new Js({depthPacking:Ol}),c=new sl,h={},f=t.maxTextureSize,u={[si]:Kt,[Kt]:si,[Bn]:Bn},p=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:vg,fragmentShader:_g}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let l=new xt;l.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ge(l,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let g=this.type;this.render=function(M,A,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;let T=i.getRenderTarget(),y=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(En),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let I=g!==On&&this.type===On,b=g===On&&this.type!==On;for(let N=0,V=M.length;N<V;N++){let ie=M[N],R=ie.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let P=R.getFrameExtents();if(s.multiply(P),r.copy(R.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/P.x),s.x=r.x*P.x,R.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/P.y),s.y=r.y*P.y,R.mapSize.y=r.y)),R.map===null||I===!0||b===!0){let q=this.type!==On?{minFilter:Gt,magFilter:Gt}:{};R.map!==null&&R.map.dispose(),R.map=new Dt(s.x,s.y,q),R.map.texture.name=ie.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let X=R.getViewportCount();for(let q=0;q<X;q++){let k=R.getViewport(q);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),Y.viewport(a),R.updateMatrices(ie,q),n=R.getFrustum(),S(A,U,R.camera,ie,this.type)}R.isPointLightShadow!==!0&&this.type===On&&_(R,U),R.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(T,y,B)};function _(M,A){let U=e.update(m);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Dt(s.x,s.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,U,p,m,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,U,d,m,null)}function x(M,A,U,T){let y=null,B=U.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)y=B;else if(y=U.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Y=y.uuid,I=A.uuid,b=h[Y];b===void 0&&(b={},h[Y]=b);let N=b[I];N===void 0&&(N=y.clone(),b[I]=N,A.addEventListener("dispose",E)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,T===On?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Y=i.properties.get(y);Y.light=U}return y}function S(M,A,U,T,y){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===On)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,M.matrixWorld);let I=e.update(M),b=M.material;if(Array.isArray(b)){let N=I.groups;for(let V=0,ie=N.length;V<ie;V++){let R=N[V],P=b[R.materialIndex];if(P&&P.visible){let X=x(M,P,T,y);M.onBeforeShadow(i,M,A,U,I,X,R),i.renderBufferDirect(U,null,I,X,M,R),M.onAfterShadow(i,M,A,U,I,X,R)}}}else if(b.visible){let N=x(M,b,T,y);M.onBeforeShadow(i,M,A,U,I,N,null),i.renderBufferDirect(U,null,I,N,M,null),M.onAfterShadow(i,M,A,U,I,N,null)}}let Y=M.children;for(let I=0,b=Y.length;I<b;I++)S(Y[I],A,U,T,y)}function E(M){M.target.removeEventListener("dispose",E);for(let U in h){let T=h[U],y=M.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}function yg(i){function e(){let H=!1,fe=new dt,re=null,J=new dt(0,0,0,0);return{setMask:function(de){re!==de&&!H&&(i.colorMask(de,de,de,de),re=de)},setLocked:function(de){H=de},setClear:function(de,Pe,Ve,Qe,lt){lt===!0&&(de*=Qe,Pe*=Qe,Ve*=Qe),fe.set(de,Pe,Ve,Qe),J.equals(fe)===!1&&(i.clearColor(de,Pe,Ve,Qe),J.copy(fe))},reset:function(){H=!1,re=null,J.set(-1,0,0,0)}}}function t(){let H=!1,fe=null,re=null,J=null;return{setTest:function(de){de?K(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(de){fe!==de&&!H&&(i.depthMask(de),fe=de)},setFunc:function(de){if(re!==de){switch(de){case lf:i.depthFunc(i.NEVER);break;case cf:i.depthFunc(i.ALWAYS);break;case hf:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case uf:i.depthFunc(i.EQUAL);break;case ff:i.depthFunc(i.GEQUAL);break;case df:i.depthFunc(i.GREATER);break;case pf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=de}},setLocked:function(de){H=de},setClear:function(de){J!==de&&(i.clearDepth(de),J=de)},reset:function(){H=!1,fe=null,re=null,J=null}}}function n(){let H=!1,fe=null,re=null,J=null,de=null,Pe=null,Ve=null,Qe=null,lt=null;return{setTest:function(Ke){H||(Ke?K(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Ke){fe!==Ke&&!H&&(i.stencilMask(Ke),fe=Ke)},setFunc:function(Ke,bn,Xt){(re!==Ke||J!==bn||de!==Xt)&&(i.stencilFunc(Ke,bn,Xt),re=Ke,J=bn,de=Xt)},setOp:function(Ke,bn,Xt){(Pe!==Ke||Ve!==bn||Qe!==Xt)&&(i.stencilOp(Ke,bn,Xt),Pe=Ke,Ve=bn,Qe=Xt)},setLocked:function(Ke){H=Ke},setClear:function(Ke){lt!==Ke&&(i.clearStencil(Ke),lt=Ke)},reset:function(){H=!1,fe=null,re=null,J=null,de=null,Pe=null,Ve=null,Qe=null,lt=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],d=null,l=!1,m=null,v=null,g=null,_=null,x=null,S=null,E=null,M=new ke(0,0,0),A=0,U=!1,T=null,y=null,B=null,Y=null,I=null,b=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(ie)[1]),N=V>=1):ie.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),N=V>=2);let R=null,P={},X=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),k=new dt().fromArray(X),W=new dt().fromArray(q);function D(H,fe,re,J){let de=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(H,Pe),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<re;Ve++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(fe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return Pe}let O={};O[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),K(i.DEPTH_TEST),r.setFunc(Kr),Re(!1),Ue(oc),K(i.CULL_FACE),xe(En);function K(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function $(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function oe(H,fe){return f[H]!==fe?(i.bindFramebuffer(H,fe),f[H]=fe,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function me(H,fe){let re=p,J=!1;if(H){re=u.get(fe),re===void 0&&(re=[],u.set(fe,re));let de=H.textures;if(re.length!==de.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ve=de.length;Pe<Ve;Pe++)re[Pe]=i.COLOR_ATTACHMENT0+Pe;re.length=de.length,J=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,J=!0);J&&i.drawBuffers(re)}function z(H){return d!==H?(i.useProgram(H),d=H,!0):!1}let Se={[Ri]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};Se[Xu]=i.MIN,Se[Yu]=i.MAX;let Me={[Zu]:i.ZERO,[$u]:i.ONE,[Ju]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[tf]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(H,fe,re,J,de,Pe,Ve,Qe,lt,Ke){if(H===En){l===!0&&($(i.BLEND),l=!1);return}if(l===!1&&(K(i.BLEND),l=!0),H!==Gu){if(H!==m||Ke!==U){if((v!==Ri||x!==Ri)&&(i.blendEquation(i.FUNC_ADD),v=Ri,x=Ri),Ke)switch(H){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}g=null,_=null,S=null,E=null,M.set(0,0,0),A=0,m=H,U=Ke}return}de=de||fe,Pe=Pe||re,Ve=Ve||J,(fe!==v||de!==x)&&(i.blendEquationSeparate(Se[fe],Se[de]),v=fe,x=de),(re!==g||J!==_||Pe!==S||Ve!==E)&&(i.blendFuncSeparate(Me[re],Me[J],Me[Pe],Me[Ve]),g=re,_=J,S=Pe,E=Ve),(Qe.equals(M)===!1||lt!==A)&&(i.blendColor(Qe.r,Qe.g,Qe.b,lt),M.copy(Qe),A=lt),m=H,U=!1}function ye(H,fe){H.side===Bn?$(i.CULL_FACE):K(i.CULL_FACE);let re=H.side===Kt;fe&&(re=!re),Re(re),H.blending===cs&&H.transparent===!1?xe(En):xe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);let J=H.stencilWrite;a.setTest(J),J&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(H){T!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),T=H)}function Ue(H){H!==Vu?(K(i.CULL_FACE),H!==y&&(H===oc?i.cullFace(i.BACK):H===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),y=H}function Ne(H){H!==B&&(N&&i.lineWidth(H),B=H)}function be(H,fe,re){H?(K(i.POLYGON_OFFSET_FILL),(Y!==fe||I!==re)&&(i.polygonOffset(fe,re),Y=fe,I=re)):$(i.POLYGON_OFFSET_FILL)}function L(H){H?K(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function w(H){H===void 0&&(H=i.TEXTURE0+b-1),R!==H&&(i.activeTexture(H),R=H)}function Q(H,fe,re){re===void 0&&(R===null?re=i.TEXTURE0+b-1:re=R);let J=P[re];J===void 0&&(J={type:void 0,texture:void 0},P[re]=J),(J.type!==H||J.texture!==fe)&&(R!==re&&(i.activeTexture(re),R=re),i.bindTexture(H,fe||O[H]),J.type=H,J.texture=fe)}function ue(){let H=P[R];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(H){k.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),k.copy(H))}function se(H){W.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),W.copy(H))}function pe(H,fe){let re=c.get(fe);re===void 0&&(re=new WeakMap,c.set(fe,re));let J=re.get(H);J===void 0&&(J=i.getUniformBlockIndex(fe,H.name),re.set(H,J))}function Ae(H,fe){let J=c.get(fe).get(H);o.get(fe)!==J&&(i.uniformBlockBinding(fe,J,H.__bindingPointIndex),o.set(fe,J))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},R=null,P={},f={},u=new WeakMap,p=[],d=null,l=!1,m=null,v=null,g=null,_=null,x=null,S=null,E=null,M=new ke(0,0,0),A=0,U=!1,T=null,y=null,B=null,Y=null,I=null,k.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:K,disable:$,bindFramebuffer:oe,drawBuffers:me,useProgram:z,setBlending:xe,setMaterial:ye,setFlipSided:Re,setCullFace:Ue,setLineWidth:Ne,setPolygonOffset:be,setScissorTest:L,activeTexture:w,bindTexture:Q,unbindTexture:ue,compressedTexImage2D:le,compressedTexImage3D:he,texImage2D:G,texImage3D:j,updateUBOMapping:pe,uniformBlockBinding:Ae,texStorage2D:ce,texStorage3D:De,texSubImage2D:Oe,texSubImage3D:Te,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ee,scissor:ne,viewport:se,reset:Ce}}function Mg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ve,f=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(L,w){return d?new OffscreenCanvas(L,w):sa("canvas")}function m(L,w,Q){let ue=1,le=be(L);if((le.width>Q||le.height>Q)&&(ue=Q/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let he=Math.floor(ue*le.width),Oe=Math.floor(ue*le.height);u===void 0&&(u=l(he,Oe));let Te=w?l(he,Oe):u;return Te.width=he,Te.height=Oe,Te.getContext("2d").drawImage(L,0,0,he,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+he+"x"+Oe+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function v(L){return L.generateMipmaps&&L.minFilter!==Gt&&L.minFilter!==vn}function g(L){i.generateMipmap(L)}function _(L,w,Q,ue,le=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let he=w;if(w===i.RED&&(Q===i.FLOAT&&(he=i.R32F),Q===i.HALF_FLOAT&&(he=i.R16F),Q===i.UNSIGNED_BYTE&&(he=i.R8)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.R8UI),Q===i.UNSIGNED_SHORT&&(he=i.R16UI),Q===i.UNSIGNED_INT&&(he=i.R32UI),Q===i.BYTE&&(he=i.R8I),Q===i.SHORT&&(he=i.R16I),Q===i.INT&&(he=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(he=i.RG32F),Q===i.HALF_FLOAT&&(he=i.RG16F),Q===i.UNSIGNED_BYTE&&(he=i.RG8)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.RG8UI),Q===i.UNSIGNED_SHORT&&(he=i.RG16UI),Q===i.UNSIGNED_INT&&(he=i.RG32UI),Q===i.BYTE&&(he=i.RG8I),Q===i.SHORT&&(he=i.RG16I),Q===i.INT&&(he=i.RG32I)),w===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),w===i.RGBA){let Oe=le?ea:rt.getTransfer(ue);Q===i.FLOAT&&(he=i.RGBA32F),Q===i.HALF_FLOAT&&(he=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(he=Oe===ct?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function x(L,w){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gt&&L.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){let w=L.target;w.removeEventListener("dispose",S),M(w),w.isVideoTexture&&f.delete(w)}function E(L){let w=L.target;w.removeEventListener("dispose",E),U(w)}function M(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Q=L.source,ue=p.get(Q);if(ue){let le=ue[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&A(L),Object.keys(ue).length===0&&p.delete(Q)}n.remove(L)}function A(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let Q=L.source,ue=p.get(Q);delete ue[w.__cacheKey],a.memory.textures--}function U(L){let w=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let le=0;le<w.__webglFramebuffer[ue].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[ue][le]);else i.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ue]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=L.textures;for(let ue=0,le=Q.length;ue<le;ue++){let he=n.get(Q[ue]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[ue])}n.remove(L)}let T=0;function y(){T=0}function B(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function Y(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function I(L,w){let Q=n.get(L);if(L.isVideoTexture&&Ue(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){let ue=L.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Q,L,w);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function b(L,w){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){k(Q,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function N(L,w){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){k(Q,L,w);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function V(L,w){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){W(Q,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let ie={[Ys]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},R={[Gt]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},P={[Pf]:i.NEVER,[Ff]:i.ALWAYS,[If]:i.LESS,[tu]:i.LEQUAL,[Lf]:i.EQUAL,[Nf]:i.GEQUAL,[Df]:i.GREATER,[Uf]:i.NOTEQUAL};function X(L,w){if(w.type===kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===Qa||w.magFilter===xr||w.magFilter===Li||w.minFilter===vn||w.minFilter===Qa||w.minFilter===xr||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ie[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ie[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ie[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,R[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,R[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,P[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==xr&&w.minFilter!==Li||w.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function q(L,w){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));let ue=w.source,le=p.get(ue);le===void 0&&(le={},p.set(ue,le));let he=Y(w);if(he!==L.__cacheKey){le[he]===void 0&&(le[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),le[he].usedTimes++;let Oe=le[L.__cacheKey];Oe!==void 0&&(le[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&A(w)),L.__cacheKey=he,L.__webglTexture=le[he].texture}return Q}function k(L,w,Q){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);let le=q(L,w),he=w.source;t.bindTexture(ue,L.__webglTexture,i.TEXTURE0+Q);let Oe=n.get(he);if(he.version!==Oe.__version||le===!0){t.activeTexture(i.TEXTURE0+Q);let Te=rt.getPrimaries(rt.workingColorSpace),_e=w.colorSpace===ii?null:rt.getPrimaries(w.colorSpace),Ee=w.colorSpace===ii||Te===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ce=m(w.image,!1,s.maxTextureSize);ce=Ne(w,ce);let De=r.convert(w.format,w.colorSpace),G=r.convert(w.type),j=_(w.internalFormat,De,G,w.colorSpace,w.isVideoTexture);X(ue,w);let ne,se=w.mipmaps,pe=w.isVideoTexture!==!0,Ae=Oe.__version===void 0||le===!0,Ce=he.dataReady,H=x(w,ce);if(w.isDepthTexture)j=i.DEPTH_COMPONENT16,w.type===kn?j=i.DEPTH_COMPONENT32F:w.type===ai?j=i.DEPTH_COMPONENT24:w.type===lr&&(j=i.DEPTH24_STENCIL8),Ae&&(pe?t.texStorage2D(i.TEXTURE_2D,1,j,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,j,ce.width,ce.height,0,De,G,null));else if(w.isDataTexture)if(se.length>0){pe&&Ae&&t.texStorage2D(i.TEXTURE_2D,H,j,se[0].width,se[0].height);for(let fe=0,re=se.length;fe<re;fe++)ne=se[fe],pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,De,G,ne.data):t.texImage2D(i.TEXTURE_2D,fe,j,ne.width,ne.height,0,De,G,ne.data);w.generateMipmaps=!1}else pe?(Ae&&t.texStorage2D(i.TEXTURE_2D,H,j,ce.width,ce.height),Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,De,G,ce.data)):t.texImage2D(i.TEXTURE_2D,0,j,ce.width,ce.height,0,De,G,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,j,se[0].width,se[0].height,ce.depth);for(let fe=0,re=se.length;fe<re;fe++)ne=se[fe],w.format!==wn?De!==null?pe?Ce&&t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,ce.depth,De,ne.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,j,ne.width,ne.height,ce.depth,0,ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,ce.depth,De,G,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,j,ne.width,ne.height,ce.depth,0,De,G,ne.data)}else{pe&&Ae&&t.texStorage2D(i.TEXTURE_2D,H,j,se[0].width,se[0].height);for(let fe=0,re=se.length;fe<re;fe++)ne=se[fe],w.format!==wn?De!==null?pe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,De,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,j,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,De,G,ne.data):t.texImage2D(i.TEXTURE_2D,fe,j,ne.width,ne.height,0,De,G,ne.data)}else if(w.isDataArrayTexture)pe?(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,j,ce.width,ce.height,ce.depth),Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,De,G,ce.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,ce.width,ce.height,ce.depth,0,De,G,ce.data);else if(w.isData3DTexture)pe?(Ae&&t.texStorage3D(i.TEXTURE_3D,H,j,ce.width,ce.height,ce.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,De,G,ce.data)):t.texImage3D(i.TEXTURE_3D,0,j,ce.width,ce.height,ce.depth,0,De,G,ce.data);else if(w.isFramebufferTexture){if(Ae)if(pe)t.texStorage2D(i.TEXTURE_2D,H,j,ce.width,ce.height);else{let fe=ce.width,re=ce.height;for(let J=0;J<H;J++)t.texImage2D(i.TEXTURE_2D,J,j,fe,re,0,De,G,null),fe>>=1,re>>=1}}else if(se.length>0){if(pe&&Ae){let fe=be(se[0]);t.texStorage2D(i.TEXTURE_2D,H,j,fe.width,fe.height)}for(let fe=0,re=se.length;fe<re;fe++)ne=se[fe],pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,De,G,ne):t.texImage2D(i.TEXTURE_2D,fe,j,De,G,ne);w.generateMipmaps=!1}else if(pe){if(Ae){let fe=be(ce);t.texStorage2D(i.TEXTURE_2D,H,j,fe.width,fe.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,G,ce)}else t.texImage2D(i.TEXTURE_2D,0,j,De,G,ce);v(w)&&g(ue),Oe.__version=he.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function W(L,w,Q){if(w.image.length!==6)return;let ue=q(L,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let he=n.get(le);if(le.version!==he.__version||ue===!0){t.activeTexture(i.TEXTURE0+Q);let Oe=rt.getPrimaries(rt.workingColorSpace),Te=w.colorSpace===ii?null:rt.getPrimaries(w.colorSpace),_e=w.colorSpace===ii||Oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,De=[];for(let re=0;re<6;re++)!Ee&&!ce?De[re]=m(w.image[re],!0,s.maxCubemapSize):De[re]=ce?w.image[re].image:w.image[re],De[re]=Ne(w,De[re]);let G=De[0],j=r.convert(w.format,w.colorSpace),ne=r.convert(w.type),se=_(w.internalFormat,j,ne,w.colorSpace),pe=w.isVideoTexture!==!0,Ae=he.__version===void 0||ue===!0,Ce=le.dataReady,H=x(w,G);X(i.TEXTURE_CUBE_MAP,w);let fe;if(Ee){pe&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,H,se,G.width,G.height);for(let re=0;re<6;re++){fe=De[re].mipmaps;for(let J=0;J<fe.length;J++){let de=fe[J];w.format!==wn?j!==null?pe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,0,0,de.width,de.height,j,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,se,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,0,0,de.width,de.height,j,ne,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,se,de.width,de.height,0,j,ne,de.data)}}}else{if(fe=w.mipmaps,pe&&Ae){fe.length>0&&H++;let re=be(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,H,se,re.width,re.height)}for(let re=0;re<6;re++)if(ce){pe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,De[re].width,De[re].height,j,ne,De[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,se,De[re].width,De[re].height,0,j,ne,De[re].data);for(let J=0;J<fe.length;J++){let Pe=fe[J].image[re].image;pe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,0,0,Pe.width,Pe.height,j,ne,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,se,Pe.width,Pe.height,0,j,ne,Pe.data)}}else{pe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,j,ne,De[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,se,j,ne,De[re]);for(let J=0;J<fe.length;J++){let de=fe[J];pe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,0,0,j,ne,de.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,se,j,ne,de.image[re])}}}v(w)&&g(i.TEXTURE_CUBE_MAP),he.__version=le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function D(L,w,Q,ue,le,he){let Oe=r.convert(Q.format,Q.colorSpace),Te=r.convert(Q.type),_e=_(Q.internalFormat,Oe,Te,Q.colorSpace);if(!n.get(w).__hasExternalTextures){let ce=Math.max(1,w.width>>he),De=Math.max(1,w.height>>he);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,he,_e,ce,De,w.depth,0,Oe,Te,null):t.texImage2D(le,he,_e,ce,De,0,Oe,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,le,n.get(Q).__webglTexture,0,ye(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,le,n.get(Q).__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(L,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let ue=i.DEPTH_COMPONENT24;if(Q||Re(w)){let le=w.depthTexture;le&&le.isDepthTexture&&(le.type===kn?ue=i.DEPTH_COMPONENT32F:le.type===ai&&(ue=i.DEPTH_COMPONENT24));let he=ye(w);Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ue,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ue,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ue,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){let ue=ye(w);Q&&Re(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,i.DEPTH24_STENCIL8,w.width,w.height):Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,L)}else{let ue=w.textures;for(let le=0;le<ue.length;le++){let he=ue[le],Oe=r.convert(he.format,he.colorSpace),Te=r.convert(he.type),_e=_(he.internalFormat,Oe,Te,he.colorSpace),Ee=ye(w);Q&&Re(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,_e,w.width,w.height):Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),I(w.depthTexture,0);let ue=n.get(w.depthTexture).__webglTexture,le=ye(w);if(w.depthTexture.format===hs)Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(w.depthTexture.format===Zs)Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function $(L){let w=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");K(w.__webglFramebuffer,L)}else if(Q){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]=i.createRenderbuffer(),O(w.__webglDepthbuffer[ue],L,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),O(w.__webglDepthbuffer,L,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,w,Q){let ue=n.get(L);w!==void 0&&D(ue.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&$(L)}function me(L){let w=L.texture,Q=n.get(L),ue=n.get(w);L.addEventListener("dispose",E);let le=L.textures,he=L.isWebGLCubeRenderTarget===!0,Oe=le.length>1;if(Oe||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,a.memory.textures++),he){Q.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[Te]=[];for(let _e=0;_e<w.mipmaps.length;_e++)Q.__webglFramebuffer[Te][_e]=i.createFramebuffer()}else Q.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Te=0;Te<w.mipmaps.length;Te++)Q.__webglFramebuffer[Te]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Te=0,_e=le.length;Te<_e;Te++){let Ee=n.get(le[Te]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Re(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Te=0;Te<le.length;Te++){let _e=le[Te];Q.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Te]);let Ee=r.convert(_e.format,_e.colorSpace),ce=r.convert(_e.type),De=_(_e.internalFormat,Ee,ce,_e.colorSpace,L.isXRRenderTarget===!0),G=ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,De,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),O(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),X(i.TEXTURE_CUBE_MAP,w);for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)D(Q.__webglFramebuffer[Te][_e],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,_e);else D(Q.__webglFramebuffer[Te],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);v(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Te=0,_e=le.length;Te<_e;Te++){let Ee=le[Te],ce=n.get(Ee);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),X(i.TEXTURE_2D,Ee),D(Q.__webglFramebuffer,L,Ee,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),v(Ee)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ue.__webglTexture),X(Te,w),w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)D(Q.__webglFramebuffer[_e],L,w,i.COLOR_ATTACHMENT0,Te,_e);else D(Q.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Te,0);v(w)&&g(Te),t.unbindTexture()}L.depthBuffer&&$(L)}function z(L){let w=L.textures;for(let Q=0,ue=w.length;Q<ue;Q++){let le=w[Q];if(v(le)){let he=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Oe=n.get(le).__webglTexture;t.bindTexture(he,Oe),g(he),t.unbindTexture()}}}let Se=[],Me=[];function xe(L){if(L.samples>0){if(Re(L)===!1){let w=L.textures,Q=L.width,ue=L.height,le=i.COLOR_BUFFER_BIT,he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(L),Te=w.length>1;if(Te)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[_e]);let Ee=n.get(w[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,Q,ue,0,0,Q,ue,le,i.NEAREST),c===!0&&(Se.length=0,Me.length=0,Se.push(i.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Se.push(he),Me.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[_e]);let Ee=n.get(w[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(L){return Math.min(s.maxSamples,L.samples)}function Re(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(L){let w=a.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function Ne(L,w){let Q=L.colorSpace,ue=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==vi&&Q!==ii&&(rt.getTransfer(Q)===ct?(ue!==wn||le!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=y,this.setTexture2D=I,this.setTexture2DArray=b,this.setTexture3D=N,this.setTextureCube=V,this.rebindTextures=oe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=D,this.useMultisampledRTT=Re}function bg(i,e){function t(n,s=ii){let r,a=rt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.BYTE;if(n===yf)return i.SHORT;if(n===Xh)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===bf)return i.ALPHA;if(n===Sf)return i.RGB;if(n===wn)return i.RGBA;if(n===Tf)return i.LUMINANCE;if(n===wf)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===Kh)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===jh)return i.RG_INTEGER;if(n===Qh)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===fc||n===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===_c||n===xc||n===yc||n===Mc||n===bc||n===Sc||n===Tc||n===wc||n===Ec||n===Ac||n===Cc||n===Rc||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===Ic||n===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Af||n===Dc||n===Uc||n===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_t=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,n),g=this._getHandJoint(h,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=f.position.distanceTo(u.position),d=.02,l=.005;h.inputState.pinching&&p>d+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=d-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new nt({vertexShader:Tg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ge(new ft(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},ol=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,u=null,p=null,d=null,l=null,m=new al,v=t.getContextAttributes(),g=null,_=null,x=[],S=[],E=new ve,M=null,A=new Ht;A.layers.enable(1),A.viewport=new dt;let U=new Ht;U.layers.enable(2),U.viewport=new dt;let T=[A,U],y=new rl;y.layers.enable(1),y.layers.enable(2);let B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let O=x[D];return O===void 0&&(O=new Gs,x[D]=O),O.getTargetRaySpace()},this.getControllerGrip=function(D){let O=x[D];return O===void 0&&(O=new Gs,x[D]=O),O.getGripSpace()},this.getHand=function(D){let O=x[D];return O===void 0&&(O=new Gs,x[D]=O),O.getHandSpace()};function I(D){let O=S.indexOf(D.inputSource);if(O===-1)return;let K=x[O];K!==void 0&&(K.update(D.inputSource,D.frame,h||a),K.dispatchEvent({type:D.type,data:D.inputSource}))}function b(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",N);for(let D=0;D<x.length;D++){let O=S[D];O!==null&&(S[D]=null,x[D].disconnect(O))}B=null,Y=null,m.reset(),e.setRenderTarget(g),d=null,p=null,u=null,s=null,_=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(D){h=D},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",b),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let O={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,O),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Dt(d.framebufferWidth,d.framebufferHeight,{format:wn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let O=null,K=null,$=null;v.depth&&($=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=v.stencil?Zs:hs,K=v.stencil?lr:ai);let oe={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(oe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Dt(p.textureWidth,p.textureHeight,{format:wn,type:ri,depthTexture:new vs(p.textureWidth,p.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(D){for(let O=0;O<D.removed.length;O++){let K=D.removed[O],$=S.indexOf(K);$>=0&&(S[$]=null,x[$].disconnect(K))}for(let O=0;O<D.added.length;O++){let K=D.added[O],$=S.indexOf(K);if($===-1){for(let me=0;me<x.length;me++)if(me>=S.length){S.push(K),$=me;break}else if(S[me]===null){S[me]=K,$=me;break}if($===-1)break}let oe=x[$];oe&&oe.connect(K)}}let V=new F,ie=new F;function R(D,O,K){V.setFromMatrixPosition(O.matrixWorld),ie.setFromMatrixPosition(K.matrixWorld);let $=V.distanceTo(ie),oe=O.projectionMatrix.elements,me=K.projectionMatrix.elements,z=oe[14]/(oe[10]-1),Se=oe[14]/(oe[10]+1),Me=(oe[9]+1)/oe[5],xe=(oe[9]-1)/oe[5],ye=(oe[8]-1)/oe[0],Re=(me[8]+1)/me[0],Ue=z*ye,Ne=z*Re,be=$/(-ye+Re),L=be*-ye;O.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(L),D.translateZ(be),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();let w=z+be,Q=Se+be,ue=Ue-L,le=Ne+($-L),he=Me*Se/Q*w,Oe=xe*Se/Q*w;D.projectionMatrix.makePerspective(ue,le,he,Oe,w,Q),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}function P(D,O){O===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(O.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;m.texture!==null&&(D.near=m.depthNear,D.far=m.depthFar),y.near=U.near=A.near=D.near,y.far=U.far=A.far=D.far,(B!==y.near||Y!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),B=y.near,Y=y.far,A.near=B,A.far=Y,U.near=B,U.far=Y,A.updateProjectionMatrix(),U.updateProjectionMatrix(),D.updateProjectionMatrix());let O=D.parent,K=y.cameras;P(y,O);for(let $=0;$<K.length;$++)P(K[$],O);K.length===2?R(y,A,U):y.projectionMatrix.copy(A.projectionMatrix),X(D,y,O)};function X(D,O,K){K===null?D.matrix.copy(O.matrixWorld):(D.matrix.copy(K.matrixWorld),D.matrix.invert(),D.matrix.multiply(O.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(O.projectionMatrix),D.projectionMatrixInverse.copy(O.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Xo*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(D){c=D,p!==null&&(p.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null};let q=null;function k(D,O){if(f=O.getViewerPose(h||a),l=O,f!==null){let K=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let $=!1;K.length!==y.cameras.length&&(y.cameras.length=0,$=!0);for(let me=0;me<K.length;me++){let z=K[me],Se=null;if(d!==null)Se=d.getViewport(z);else{let xe=u.getViewSubImage(p,z);Se=xe.viewport,me===0&&(e.setRenderTargetTextures(_,xe.colorTexture,p.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(_))}let Me=T[me];Me===void 0&&(Me=new Ht,Me.layers.enable(me),Me.viewport=new dt,T[me]=Me),Me.matrix.fromArray(z.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(z.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Se.x,Se.y,Se.width,Se.height),me===0&&(y.matrix.copy(Me.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),$===!0&&y.cameras.push(Me)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let me=u.getDepthInformation(K[0]);me&&me.isValid&&me.texture&&m.init(e,me,s.renderState)}}for(let K=0;K<x.length;K++){let $=S[K],oe=x[K];$!==null&&oe!==void 0&&oe.update($,O,h||a)}m.render(e,y),q&&q(D,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),l=null}let W=new au;W.setAnimationLoop(k),this.setAnimationLoop=function(D){q=D},this.dispose=function(){}}},Ai=new Wn,Eg=new ht;function Ag(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,ru(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,_,x,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),u(v,g)):g.isMeshPhongMaterial?(r(v,g),f(v,g)):g.isMeshStandardMaterial?(r(v,g),p(v,g),g.isMeshPhysicalMaterial&&d(v,g,S)):g.isMeshMatcapMaterial?(r(v,g),l(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),m(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?c(v,g,_,x):g.isSpriteMaterial?h(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Kt&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Kt&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let _=e.get(g),x=_.envMap,S=_.envMapRotation;if(x&&(v.envMap.value=x,Ai.copy(S),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),v.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Ai)),v.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap){v.lightMap.value=g.lightMap;let E=i._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=g.lightMapIntensity*E,t(g.lightMap,v.lightMapTransform)}g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,_,x){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*_,v.scale.value=x*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function f(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function u(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function p(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,_){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function l(v,g){g.matcap&&(v.matcap.value=g.matcap)}function m(v,g){let _=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let S=x.program;n.uniformBlockBinding(_,S)}function h(_,x){let S=s[_.id];S===void 0&&(l(_),S=f(_),s[_.id]=S,_.addEventListener("dispose",v));let E=x.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(p(_),r[_.id]=M)}function f(_){let x=u();_.__bindingPointIndex=x;let S=i.createBuffer(),E=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,S),S}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,A=S.length;M<A;M++){let U=Array.isArray(S[M])?S[M]:[S[M]];for(let T=0,y=U.length;T<y;T++){let B=U[T];if(d(B,M,T,E)===!0){let Y=B.__offset,I=Array.isArray(B.value)?B.value:[B.value],b=0;for(let N=0;N<I.length;N++){let V=I[N],ie=m(V);typeof V=="number"||typeof V=="boolean"?(B.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,Y+b,B.__data)):V.isMatrix3?(B.__data[0]=V.elements[0],B.__data[1]=V.elements[1],B.__data[2]=V.elements[2],B.__data[3]=0,B.__data[4]=V.elements[3],B.__data[5]=V.elements[4],B.__data[6]=V.elements[5],B.__data[7]=0,B.__data[8]=V.elements[6],B.__data[9]=V.elements[7],B.__data[10]=V.elements[8],B.__data[11]=0):(V.toArray(B.__data,b),b+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,S,E){let M=_.value,A=x+"_"+S;if(E[A]===void 0)return typeof M=="number"||typeof M=="boolean"?E[A]=M:E[A]=M.clone(),!0;{let U=E[A];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return E[A]=M,!0}else if(U.equals(M)===!1)return U.copy(M),!0}return!1}function l(_){let x=_.uniforms,S=0,E=16;for(let A=0,U=x.length;A<U;A++){let T=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,B=T.length;y<B;y++){let Y=T[y],I=Array.isArray(Y.value)?Y.value:[Y.value];for(let b=0,N=I.length;b<N;b++){let V=I[b],ie=m(V),R=S%E;R!==0&&E-R<ie.boundary&&(S+=E-R),Y.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=ie.storage}}}let M=S%E;return M>0&&(S+=E-M),_.__size=S,_.__cache={},this}function m(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function v(_){let x=_.target;x.removeEventListener("dispose",v);let S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:h,dispose:g}}var pa=class{constructor(e={}){let{canvas:t=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let d=new Uint32Array(4),l=new Int32Array(4),m=null,v=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this._useLegacyLights=!1,this.toneMapping=An,this.toneMappingExposure=1;let x=this,S=!1,E=0,M=0,A=null,U=-1,T=null,y=new dt,B=new dt,Y=null,I=new ke(0),b=0,N=t.width,V=t.height,ie=1,R=null,P=null,X=new dt(0,0,N,V),q=new dt(0,0,N,V),k=!1,W=new $s,D=!1,O=!1,K=new ht,$=new F,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function me(){return A===null?ie:1}let z=n;function Se(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r164"),t.addEventListener("webglcontextlost",H,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",re,!1),z===null){let Z="webgl2";if(z=Se(Z,C),z===null)throw Se(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Me,xe,ye,Re,Ue,Ne,be,L,w,Q,ue,le,he,Oe,Te,_e,Ee,ce,De,G,j,ne,se,pe;function Ae(){Me=new Ym(z),Me.init(),ne=new bg(z,Me),xe=new Vm(z,Me,e,ne),ye=new yg(z),Re=new Jm(z),Ue=new lg,Ne=new Mg(z,Me,ye,Ue,xe,ne,Re),be=new Gm(x),L=new Xm(x),w=new id(z),se=new Bm(z,w),Q=new Zm(z,w,Re,se),ue=new jm(z,Q,w,Re),De=new Km(z,xe,Ne),_e=new Hm(Ue),le=new og(x,be,L,Me,xe,se,_e),he=new Ag(x,Ue),Oe=new hg,Te=new gg(Me),ce=new zm(x,be,L,ye,ue,p,c),Ee=new xg(x,ue,xe),pe=new Cg(z,Re,xe,ye),G=new km(z,Me,Re),j=new $m(z,Me,Re),Re.programs=le.programs,x.capabilities=xe,x.extensions=Me,x.properties=Ue,x.renderLists=Oe,x.shadowMap=Ee,x.state=ye,x.info=Re}Ae();let Ce=new ol(x,z);this.xr=Ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Me.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Me.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize(N,V,!1))},this.getSize=function(C){return C.set(N,V)},this.setSize=function(C,Z,ae=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,V=Z,t.width=Math.floor(C*ie),t.height=Math.floor(Z*ie),ae===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(N*ie,V*ie).floor()},this.setDrawingBufferSize=function(C,Z,ae){N=C,V=Z,ie=ae,t.width=Math.floor(C*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(X)},this.setViewport=function(C,Z,ae,ee){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,Z,ae,ee),ye.viewport(y.copy(X).multiplyScalar(ie).round())},this.getScissor=function(C){return C.copy(q)},this.setScissor=function(C,Z,ae,ee){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,Z,ae,ee),ye.scissor(B.copy(q).multiplyScalar(ie).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(C){ye.setScissorTest(k=C)},this.setOpaqueSort=function(C){R=C},this.setTransparentSort=function(C){P=C},this.getClearColor=function(C){return C.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(C=!0,Z=!0,ae=!0){let ee=0;if(C){let te=!1;if(A!==null){let Ie=A.texture.format;te=Ie===Qh||Ie===jh||Ie===Kh}if(te){let Ie=A.texture.type,Fe=Ie===ri||Ie===ai||Ie===Xh||Ie===lr||Ie===Zh||Ie===$h,ze=ce.getClearColor(),He=ce.getClearAlpha(),Xe=ze.r,Ze=ze.g,je=ze.b;Fe?(d[0]=Xe,d[1]=Ze,d[2]=je,d[3]=He,z.clearBufferuiv(z.COLOR,0,d)):(l[0]=Xe,l[1]=Ze,l[2]=je,l[3]=He,z.clearBufferiv(z.COLOR,0,l))}else ee|=z.COLOR_BUFFER_BIT}Z&&(ee|=z.DEPTH_BUFFER_BIT),ae&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Oe.dispose(),Te.dispose(),Ue.dispose(),be.dispose(),L.dispose(),ue.dispose(),se.dispose(),pe.dispose(),le.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Ke),Ce.removeEventListener("sessionend",bn),Xt.stop()};function H(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Re.autoReset,Z=Ee.enabled,ae=Ee.autoUpdate,ee=Ee.needsUpdate,te=Ee.type;Ae(),Re.autoReset=C,Ee.enabled=Z,Ee.autoUpdate=ae,Ee.needsUpdate=ee,Ee.type=te}function re(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function J(C){let Z=C.target;Z.removeEventListener("dispose",J),de(Z)}function de(C){Pe(C),Ue.remove(C)}function Pe(C){let Z=Ue.get(C).programs;Z!==void 0&&(Z.forEach(function(ae){le.releaseProgram(ae)}),C.isShaderMaterial&&le.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ae,ee,te,Ie){Z===null&&(Z=oe);let Fe=te.isMesh&&te.matrixWorld.determinant()<0,ze=Ou(C,Z,ae,ee,te);ye.setMaterial(ee,Fe);let He=ae.index,Xe=1;if(ee.wireframe===!0){if(He=Q.getWireframeAttribute(ae),He===void 0)return;Xe=2}let Ze=ae.drawRange,je=ae.attributes.position,Tt=Ze.start*Xe,Ft=(Ze.start+Ze.count)*Xe;Ie!==null&&(Tt=Math.max(Tt,Ie.start*Xe),Ft=Math.min(Ft,(Ie.start+Ie.count)*Xe)),He!==null?(Tt=Math.max(Tt,0),Ft=Math.min(Ft,He.count)):je!=null&&(Tt=Math.max(Tt,0),Ft=Math.min(Ft,je.count));let tn=Ft-Tt;if(tn<0||tn===1/0)return;se.setup(te,ee,ze,ae,He);let In,st=G;if(He!==null&&(In=w.get(He),st=j,st.setIndex(In)),te.isMesh)ee.wireframe===!0?(ye.setLineWidth(ee.wireframeLinewidth*me()),st.setMode(z.LINES)):st.setMode(z.TRIANGLES);else if(te.isLine){let Ye=ee.linewidth;Ye===void 0&&(Ye=1),ye.setLineWidth(Ye*me()),te.isLineSegments?st.setMode(z.LINES):te.isLineLoop?st.setMode(z.LINE_LOOP):st.setMode(z.LINE_STRIP)}else te.isPoints?st.setMode(z.POINTS):te.isSprite&&st.setMode(z.TRIANGLES);if(te.isBatchedMesh)te._multiDrawInstances!==null?st.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances):st.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)st.renderInstances(Tt,tn,te.count);else if(ae.isInstancedBufferGeometry){let Ye=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Rs=Math.min(ae.instanceCount,Ye);st.renderInstances(Tt,tn,Rs)}else st.render(Tt,tn)};function Ve(C,Z,ae){C.transparent===!0&&C.side===Bn&&C.forceSinglePass===!1?(C.side=Kt,C.needsUpdate=!0,_r(C,Z,ae),C.side=si,C.needsUpdate=!0,_r(C,Z,ae),C.side=Bn):_r(C,Z,ae)}this.compile=function(C,Z,ae=null){ae===null&&(ae=C),v=Te.get(ae),v.init(Z),_.push(v),ae.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))}),C!==ae&&C.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))}),v.setupLights(x._useLegacyLights);let ee=new Set;return C.traverse(function(te){let Ie=te.material;if(Ie)if(Array.isArray(Ie))for(let Fe=0;Fe<Ie.length;Fe++){let ze=Ie[Fe];Ve(ze,ae,te),ee.add(ze)}else Ve(Ie,ae,te),ee.add(Ie)}),_.pop(),v=null,ee},this.compileAsync=function(C,Z,ae=null){let ee=this.compile(C,Z,ae);return new Promise(te=>{function Ie(){if(ee.forEach(function(Fe){Ue.get(Fe).currentProgram.isReady()&&ee.delete(Fe)}),ee.size===0){te(C);return}setTimeout(Ie,10)}Me.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Qe=null;function lt(C){Qe&&Qe(C)}function Ke(){Xt.stop()}function bn(){Xt.start()}let Xt=new au;Xt.setAnimationLoop(lt),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(C){Qe=C,Ce.setAnimationLoop(C),C===null?Xt.stop():Xt.start()},Ce.addEventListener("sessionstart",Ke),Ce.addEventListener("sessionend",bn),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Z),Z=Ce.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Z,A),v=Te.get(C,_.length),v.init(Z),_.push(v),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W.setFromProjectionMatrix(K),O=this.localClippingEnabled,D=_e.init(this.clippingPlanes,O),m=Oe.get(C,g.length),m.init(),g.push(m),Ql(C,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(R,P);let ae=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1;ae&&ce.addToRenderList(m,C),this.info.render.frame++,D===!0&&_e.beginShadows();let ee=v.state.shadowsArray;Ee.render(ee,C,Z),D===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Ie=m.transmissive;if(v.setupLights(x._useLegacyLights),Z.isArrayCamera){let Fe=Z.cameras;if(Ie.length>0)for(let ze=0,He=Fe.length;ze<He;ze++){let Xe=Fe[ze];tc(te,Ie,C,Xe)}ae&&ce.render(C);for(let ze=0,He=Fe.length;ze<He;ze++){let Xe=Fe[ze];ec(m,C,Xe,Xe.viewport)}}else Ie.length>0&&tc(te,Ie,C,Z),ae&&ce.render(C),ec(m,C,Z);A!==null&&(Ne.updateMultisampleRenderTarget(A),Ne.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,Z),se.resetDefaultState(),U=-1,T=null,_.pop(),_.length>0?(v=_[_.length-1],D===!0&&_e.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Ql(C,Z,ae,ee){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){ee&&$.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let Fe=ue.update(C),ze=C.material;ze.visible&&m.push(C,Fe,ze,ae,$.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){let Fe=ue.update(C),ze=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$.copy(C.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),$.copy(Fe.boundingSphere.center)),$.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(ze)){let He=Fe.groups;for(let Xe=0,Ze=He.length;Xe<Ze;Xe++){let je=He[Xe],Tt=ze[je.materialIndex];Tt&&Tt.visible&&m.push(C,Fe,Tt,ae,$.z,je)}}else ze.visible&&m.push(C,Fe,ze,ae,$.z,null)}}let Ie=C.children;for(let Fe=0,ze=Ie.length;Fe<ze;Fe++)Ql(Ie[Fe],Z,ae,ee)}function ec(C,Z,ae,ee){let te=C.opaque,Ie=C.transmissive,Fe=C.transparent;v.setupLightsView(ae),D===!0&&_e.setGlobalState(x.clippingPlanes,ae),ee&&ye.viewport(y.copy(ee)),te.length>0&&vr(te,Z,ae),Ie.length>0&&vr(Ie,Z,ae),Fe.length>0&&vr(Fe,Z,ae),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function tc(C,Z,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ee.id]===void 0&&(v.state.transmissionRenderTarget[ee.id]=new Dt(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?an:ri,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1}));let Ie=v.state.transmissionRenderTarget[ee.id],Fe=ee.viewport||y;Ie.setSize(Fe.z,Fe.w);let ze=x.getRenderTarget();x.setRenderTarget(Ie),x.getClearColor(I),b=x.getClearAlpha(),b<1&&x.setClearColor(16777215,.5),x.clear();let He=x.toneMapping;x.toneMapping=An;let Xe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),v.setupLightsView(ee),D===!0&&_e.setGlobalState(x.clippingPlanes,ee),vr(C,ae,ee),Ne.updateMultisampleRenderTarget(Ie),Ne.updateRenderTargetMipmap(Ie),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let je=0,Tt=Z.length;je<Tt;je++){let Ft=Z[je],tn=Ft.object,In=Ft.geometry,st=Ft.material,Ye=Ft.group;if(st.side===Bn&&tn.layers.test(ee.layers)){let Rs=st.side;st.side=Kt,st.needsUpdate=!0,nc(tn,ae,ee,In,st,Ye),st.side=Rs,st.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ne.updateMultisampleRenderTarget(Ie),Ne.updateRenderTargetMipmap(Ie))}x.setRenderTarget(ze),x.setClearColor(I,b),Xe!==void 0&&(ee.viewport=Xe),x.toneMapping=He}function vr(C,Z,ae){let ee=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Ie=C.length;te<Ie;te++){let Fe=C[te],ze=Fe.object,He=Fe.geometry,Xe=ee===null?Fe.material:ee,Ze=Fe.group;ze.layers.test(ae.layers)&&nc(ze,Z,ae,He,Xe,Ze)}}function nc(C,Z,ae,ee,te,Ie){C.onBeforeRender(x,Z,ae,ee,te,Ie),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(x,Z,ae,ee,C,Ie),te.transparent===!0&&te.side===Bn&&te.forceSinglePass===!1?(te.side=Kt,te.needsUpdate=!0,x.renderBufferDirect(ae,Z,ee,te,C,Ie),te.side=si,te.needsUpdate=!0,x.renderBufferDirect(ae,Z,ee,te,C,Ie),te.side=Bn):x.renderBufferDirect(ae,Z,ee,te,C,Ie),C.onAfterRender(x,Z,ae,ee,te,Ie)}function _r(C,Z,ae){Z.isScene!==!0&&(Z=oe);let ee=Ue.get(C),te=v.state.lights,Ie=v.state.shadowsArray,Fe=te.state.version,ze=le.getParameters(C,te.state,Ie,Z,ae),He=le.getProgramCacheKey(ze),Xe=ee.programs;ee.environment=C.isMeshStandardMaterial?Z.environment:null,ee.fog=Z.fog,ee.envMap=(C.isMeshStandardMaterial?L:be).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",J),Xe=new Map,ee.programs=Xe);let Ze=Xe.get(He);if(Ze!==void 0){if(ee.currentProgram===Ze&&ee.lightsStateVersion===Fe)return sc(C,ze),Ze}else ze.uniforms=le.getUniforms(C),C.onBuild(ae,ze,x),C.onBeforeCompile(ze,x),Ze=le.acquireProgram(ze,He),Xe.set(He,Ze),ee.uniforms=ze.uniforms;let je=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(je.clippingPlanes=_e.uniform),sc(C,ze),ee.needsLights=Bu(C),ee.lightsStateVersion=Fe,ee.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.directionalShadowMap.value=te.state.directionalShadowMap,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotShadowMap.value=te.state.spotShadowMap,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMap.value=te.state.pointShadowMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.currentProgram=Ze,ee.uniformsList=null,Ze}function ic(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=fs.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function sc(C,Z){let ae=Ue.get(C);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function Ou(C,Z,ae,ee,te){Z.isScene!==!0&&(Z=oe),Ne.resetTextureUnits();let Ie=Z.fog,Fe=ee.isMeshStandardMaterial?Z.environment:null,ze=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vi,He=(ee.isMeshStandardMaterial?L:be).get(ee.envMap||Fe),Xe=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ze=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),je=!!ae.morphAttributes.position,Tt=!!ae.morphAttributes.normal,Ft=!!ae.morphAttributes.color,tn=An;ee.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tn=x.toneMapping);let In=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,st=In!==void 0?In.length:0,Ye=Ue.get(ee),Rs=v.state.lights;if(D===!0&&(O===!0||C!==T)){let hn=C===T&&ee.id===U;_e.setState(ee,C,hn)}let mt=!1;ee.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Rs.state.version||Ye.outputColorSpace!==ze||te.isBatchedMesh&&Ye.batching===!1||!te.isBatchedMesh&&Ye.batching===!0||te.isInstancedMesh&&Ye.instancing===!1||!te.isInstancedMesh&&Ye.instancing===!0||te.isSkinnedMesh&&Ye.skinning===!1||!te.isSkinnedMesh&&Ye.skinning===!0||te.isInstancedMesh&&Ye.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ye.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ye.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ye.instancingMorph===!1&&te.morphTexture!==null||Ye.envMap!==He||ee.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==_e.numPlanes||Ye.numIntersection!==_e.numIntersection)||Ye.vertexAlphas!==Xe||Ye.vertexTangents!==Ze||Ye.morphTargets!==je||Ye.morphNormals!==Tt||Ye.morphColors!==Ft||Ye.toneMapping!==tn||Ye.morphTargetsCount!==st)&&(mt=!0):(mt=!0,Ye.__version=ee.version);let Mi=Ye.currentProgram;mt===!0&&(Mi=_r(ee,Z,te));let rc=!1,Ps=!1,Ja=!1,Ot=Mi.getUniforms(),Jn=Ye.uniforms;if(ye.useProgram(Mi.program)&&(rc=!0,Ps=!0,Ja=!0),ee.id!==U&&(U=ee.id,Ps=!0),rc||T!==C){Ot.setValue(z,"projectionMatrix",C.projectionMatrix),Ot.setValue(z,"viewMatrix",C.matrixWorldInverse);let hn=Ot.map.cameraPosition;hn!==void 0&&hn.setValue(z,$.setFromMatrixPosition(C.matrixWorld)),xe.logarithmicDepthBuffer&&Ot.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ot.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Ps=!0,Ja=!0)}if(te.isSkinnedMesh){Ot.setOptional(z,te,"bindMatrix"),Ot.setOptional(z,te,"bindMatrixInverse");let hn=te.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ot.setValue(z,"boneTexture",hn.boneTexture,Ne))}te.isBatchedMesh&&(Ot.setOptional(z,te,"batchingTexture"),Ot.setValue(z,"batchingTexture",te._matricesTexture,Ne));let Ka=ae.morphAttributes;if((Ka.position!==void 0||Ka.normal!==void 0||Ka.color!==void 0)&&De.update(te,ae,Mi),(Ps||Ye.receiveShadow!==te.receiveShadow)&&(Ye.receiveShadow=te.receiveShadow,Ot.setValue(z,"receiveShadow",te.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Jn.envMap.value=He,Jn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Z.environment!==null&&(Jn.envMapIntensity.value=Z.environmentIntensity),Ps&&(Ot.setValue(z,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&zu(Jn,Ja),Ie&&ee.fog===!0&&he.refreshFogUniforms(Jn,Ie),he.refreshMaterialUniforms(Jn,ee,ie,V,v.state.transmissionRenderTarget[C.id]),fs.upload(z,ic(Ye),Jn,Ne)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(fs.upload(z,ic(Ye),Jn,Ne),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ot.setValue(z,"center",te.center),Ot.setValue(z,"modelViewMatrix",te.modelViewMatrix),Ot.setValue(z,"normalMatrix",te.normalMatrix),Ot.setValue(z,"modelMatrix",te.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let hn=ee.uniformsGroups;for(let ja=0,ku=hn.length;ja<ku;ja++){let ac=hn[ja];pe.update(ac,Mi),pe.bind(ac,Mi)}}return Mi}function zu(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Bu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,Z,ae){Ue.get(C.texture).__webglTexture=Z,Ue.get(C.depthTexture).__webglTexture=ae;let ee=Ue.get(C);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=ae===void 0,ee.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){let ae=Ue.get(C);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ae=0){A=C,E=Z,M=ae;let ee=!0,te=null,Ie=!1,Fe=!1;if(C){let He=Ue.get(C);He.__useDefaultFramebuffer!==void 0?(ye.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1):He.__webglFramebuffer===void 0?Ne.setupRenderTarget(C):He.__hasExternalTextures&&Ne.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);let Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Fe=!0);let Ze=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[Z])?te=Ze[Z][ae]:te=Ze[Z],Ie=!0):C.samples>0&&Ne.useMultisampledRTT(C)===!1?te=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?te=Ze[ae]:te=Ze,y.copy(C.viewport),B.copy(C.scissor),Y=C.scissorTest}else y.copy(X).multiplyScalar(ie).floor(),B.copy(q).multiplyScalar(ie).floor(),Y=k;if(ye.bindFramebuffer(z.FRAMEBUFFER,te)&&ee&&ye.drawBuffers(C,te),ye.viewport(y),ye.scissor(B),ye.setScissorTest(Y),Ie){let He=Ue.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,He.__webglTexture,ae)}else if(Fe){let He=Ue.get(C.texture),Xe=Z||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.__webglTexture,ae||0,Xe)}U=-1},this.readRenderTargetPixels=function(C,Z,ae,ee,te,Ie,Fe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){ye.bindFramebuffer(z.FRAMEBUFFER,ze);try{let He=C.texture,Xe=He.format,Ze=He.type;if(!xe.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ee&&ae>=0&&ae<=C.height-te&&z.readPixels(Z,ae,ee,te,ne.convert(Xe),ne.convert(Ze),Ie)}finally{let He=A!==null?Ue.get(A).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,He)}}},this.copyFramebufferToTexture=function(C,Z,ae=0){let ee=Math.pow(2,-ae),te=Math.floor(Z.image.width*ee),Ie=Math.floor(Z.image.height*ee);Ne.setTexture2D(Z,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,C.x,C.y,te,Ie),ye.unbindTexture()},this.copyTextureToTexture=function(C,Z,ae,ee=0){let te=Z.image.width,Ie=Z.image.height,Fe=ne.convert(ae.format),ze=ne.convert(ae.type);Ne.setTexture2D(ae,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ae.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,ae.unpackAlignment),Z.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ee,C.x,C.y,te,Ie,Fe,ze,Z.image.data):Z.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ee,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Fe,Z.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,ee,C.x,C.y,Fe,ze,Z.image),ee===0&&ae.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),ye.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,ae,ee,te=0){let Ie=C.max.x-C.min.x,Fe=C.max.y-C.min.y,ze=C.max.z-C.min.z,He=ne.convert(ee.format),Xe=ne.convert(ee.type),Ze;if(ee.isData3DTexture)Ne.setTexture3D(ee,0),Ze=z.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)Ne.setTexture2DArray(ee,0),Ze=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ee.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,ee.unpackAlignment);let je=z.getParameter(z.UNPACK_ROW_LENGTH),Tt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ft=z.getParameter(z.UNPACK_SKIP_PIXELS),tn=z.getParameter(z.UNPACK_SKIP_ROWS),In=z.getParameter(z.UNPACK_SKIP_IMAGES),st=ae.isCompressedTexture?ae.mipmaps[te]:ae.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,st.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,st.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,C.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,C.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,C.min.z),ae.isDataTexture||ae.isData3DTexture?z.texSubImage3D(Ze,te,Z.x,Z.y,Z.z,Ie,Fe,ze,He,Xe,st.data):ee.isCompressedArrayTexture?z.compressedTexSubImage3D(Ze,te,Z.x,Z.y,Z.z,Ie,Fe,ze,He,st.data):z.texSubImage3D(Ze,te,Z.x,Z.y,Z.z,Ie,Fe,ze,He,Xe,st),z.pixelStorei(z.UNPACK_ROW_LENGTH,je),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),z.pixelStorei(z.UNPACK_SKIP_ROWS,tn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,In),te===0&&ee.generateMipmaps&&z.generateMipmap(Ze),ye.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?Ne.setTextureCube(C,0):C.isData3DTexture?Ne.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ne.setTexture2DArray(C,0):Ne.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){E=0,M=0,A=null,ye.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===zl?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===Na?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}};var ma=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ga=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ll=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return iu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new F,va=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xn=class extends qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,Ns=new F,is=new F,ss=new F,rs=new ve,Fs=new ve,fu=new ht,Vr=new F,Os=new F,Hr=new F,Ah=new ve,Do=new ve,Ch=new ve,hi=class extends Et{constructor(e=new Xn){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ll(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new va(n,3,0,!1)),ns.setAttribute("uv",new va(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),fu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Gr(Vr.set(-.5,-.5,0),ss,a,is,s,r),Gr(Os.set(.5,-.5,0),ss,a,is,s,r),Gr(Hr.set(.5,.5,0),ss,a,is,s,r),Ah.set(0,0),Do.set(1,0),Ch.set(1,1);let o=e.ray.intersectTriangle(Vr,Os,Hr,!1,Ns);if(o===null&&(Gr(Os.set(-.5,.5,0),ss,a,is,s,r),Do.set(0,1),o=e.ray.intersectTriangle(Vr,Hr,Os,!1,Ns),o===null))return;let c=e.ray.origin.distanceTo(Ns);c<e.near||c>e.far||t.push({distance:c,point:Ns.clone(),uv:Di.getInterpolation(Ns,Vr,Os,Hr,Ah,Do,Ch,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Gr(i,e,t,n,s,r){rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fs.x=r*rs.x-s*rs.y,Fs.y=s*rs.x+r*rs.y):Fs.copy(rs),i.copy(e),i.x+=Fs.x,i.y+=Fs.y,i.applyMatrix4(fu)}var Ks=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,c,h=Gt,f=Gt,u,p){super(null,a,o,c,h,f,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new ht,Rh=new ht,Wr=[],Ph=new Gn,Rg=new ht,zs=new Ge,Bs=new ci,_a=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Ph.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Bs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),Rh.multiplyMatrices(n,as),zs.matrixWorld=Rh,zs.raycast(e,Wr);for(let a=0,o=Wr.length;a<o;a++){let c=Wr[a];c.instanceId=r,c.object=this,t.push(c)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,Jh,kn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var js=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xa=new F,ya=new F,Ih=new ht,ks=new oa,qr=new ci,Uo=new F,Lh=new F,cl=class extends Et{constructor(e=new xt,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xa.fromBufferAttribute(t,s-1),ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xa.distanceTo(ya);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;Ih.copy(s).invert(),ks.copy(e.ray).applyMatrix4(Ih);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,f=n.index,p=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),l=Math.min(f.count,a.start+a.count);for(let m=d,v=l-1;m<v;m+=h){let g=f.getX(m),_=f.getX(m+1),x=Xr(this,e,ks,c,g,_);x&&t.push(x)}if(this.isLineLoop){let m=f.getX(l-1),v=f.getX(d),g=Xr(this,e,ks,c,m,v);g&&t.push(g)}}else{let d=Math.max(0,a.start),l=Math.min(p.count,a.start+a.count);for(let m=d,v=l-1;m<v;m+=h){let g=Xr(this,e,ks,c,m,m+1);g&&t.push(g)}if(this.isLineLoop){let m=Xr(this,e,ks,c,l-1,d);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(xa.fromBufferAttribute(a,s),ya.fromBufferAttribute(a,r),t.distanceSqToSegment(xa,ya,Uo,Lh)>n)return;Uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uo);if(!(c<e.near||c>e.far))return{distance:c,point:Lh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,object:i}}var Dh=new F,Uh=new F,Ma=class extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dh.fromBufferAttribute(t,s),Uh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dh.distanceTo(Uh);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fi=class extends jt{constructor(e,t,n,s,r,a,o,c,h){super(e,t,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],p=n[s+1]-f,d=(a-f)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ve:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,c=new ht;for(let d=0;d<=e;d++){let l=d/e;s[d]=this.getTangentAt(l,new F)}r[0]=new F,a[0]=new F;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let l=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,l))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let l=1;l<=e;l++)r[l].applyMatrix4(c.makeRotationAxis(s[l],d*l)),a[l].crossVectors(s[l],r[l])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qs=class extends fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=h-this.aY;c=p*f-d*u+this.aX,h=p*u+d*f+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends Qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,u){let p=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;p*=f,d*=f,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Yr=new F,No=new kl,Fo=new kl,Oo=new kl,_s=class extends fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),h=Yr);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,l=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(f),d);m<1e-4&&(m=1),l<1e-4&&(l=m),v<1e-4&&(v=m),No.initNonuniformCatmullRom(h.x,u.x,p.x,f.x,l,m,v),Fo.initNonuniformCatmullRom(h.y,u.y,p.y,f.y,l,m,v),Oo.initNonuniformCatmullRom(h.z,u.z,p.z,f.z,l,m,v)}else this.curveType==="catmullrom"&&(No.initCatmullRom(h.x,u.x,p.x,f.x,this.tension),Fo.initCatmullRom(h.y,u.y,p.y,f.y,this.tension),Oo.initCatmullRom(h.z,u.z,p.z,f.z,this.tension));return n.set(No.calc(c),Fo.calc(c),Oo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Pg(i,e){let t=1-i;return t*t*e}function Ig(i,e){return 2*(1-i)*i*e}function Lg(i,e){return i*i*e}function Ws(i,e,t,n){return Pg(i,e)+Ig(i,t)+Lg(i,n)}function Dg(i,e){let t=1-i;return t*t*t*e}function Ug(i,e){let t=1-i;return 3*t*t*i*e}function Ng(i,e){return 3*(1-i)*i*i*e}function Fg(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Dg(i,e)+Ug(i,t)+Ng(i,n)+Fg(i,s)}var ba=class extends fn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends fn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y),qs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends fn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends fn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends fn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},di=class extends fn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y),Ws(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Nh(o,c.x,h.x,f.x,u.x),Nh(o,c.y,h.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:_s,CubicBezierCurve:ba,CubicBezierCurve3:ul,EllipseCurve:Qs,LineCurve:Sa,LineCurve3:fl,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:di,SplineCurve:wa}),pl=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dl[s.type]().fromJSON(s))}return this}},Ea=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ta(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ba(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let h=new Qs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Aa=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],h=new F,f=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[p]/e+1)/2,f.y=(a[p+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rn=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],p=[],d=[],l=0,m=[],v=n/2,g=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(p,3)),this.setAttribute("uv",new tt(d,2));function _(){let S=new F,E=new F,M=0,A=(t-e)/n;for(let U=0;U<=r;U++){let T=[],y=U/r,B=y*(t-e)+e;for(let Y=0;Y<=s;Y++){let I=Y/s,b=I*c+o,N=Math.sin(b),V=Math.cos(b);E.x=B*N,E.y=-y*n+v,E.z=B*V,u.push(E.x,E.y,E.z),S.set(N,A,V).normalize(),p.push(S.x,S.y,S.z),d.push(I,1-y),T.push(l++)}m.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let y=m[T][U],B=m[T+1][U],Y=m[T+1][U+1],I=m[T][U+1];f.push(y,B,I),f.push(B,Y,I),M+=6}h.addGroup(g,M,0),g+=M}function x(S){let E=l,M=new ve,A=new F,U=0,T=S===!0?e:t,y=S===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,v*y,0),p.push(0,y,0),d.push(.5,.5),l++;let B=l;for(let Y=0;Y<=s;Y++){let b=Y/s*c+o,N=Math.cos(b),V=Math.sin(b);A.x=T*V,A.y=v*y,A.z=T*N,u.push(A.x,A.y,A.z),p.push(0,y,0),M.x=N*.5+.5,M.y=V*.5*y+.5,d.push(M.x,M.y),l++}for(let Y=0;Y<s;Y++){let I=E+Y,b=B+Y;S===!0?f.push(b,b+1,I):f.push(b+1,b,I),U+=3}h.addGroup(g,U,S===!0?1:2),g+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ml=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),f(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new F,S=new F,E=new F;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],S),d(t[M+2],E),c(x,S,E,_)}function c(_,x,S,E){let M=E+1,A=[];for(let U=0;U<=M;U++){A[U]=[];let T=_.clone().lerp(S,U/M),y=x.clone().lerp(S,U/M),B=M-U;for(let Y=0;Y<=B;Y++)Y===0&&U===M?A[U][Y]=T:A[U][Y]=T.clone().lerp(y,Y/B)}for(let U=0;U<M;U++)for(let T=0;T<2*(M-U)-1;T++){let y=Math.floor(T/2);T%2===0?(p(A[U][y+1]),p(A[U+1][y]),p(A[U][y])):(p(A[U][y+1]),p(A[U+1][y+1]),p(A[U+1][y]))}}function h(_){let x=new F;for(let S=0;S<r.length;S+=3)x.x=r[S+0],x.y=r[S+1],x.z=r[S+2],x.normalize().multiplyScalar(_),r[S+0]=x.x,r[S+1]=x.y,r[S+2]=x.z}function f(){let _=new F;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let S=v(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(S,1-E)}l(),u()}function u(){for(let _=0;_<a.length;_+=6){let x=a[_+0],S=a[_+2],E=a[_+4],M=Math.max(x,S,E),A=Math.min(x,S,E);M>.9&&A<.1&&(x<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,x){let S=_*3;x.x=e[S+0],x.y=e[S+1],x.z=e[S+2]}function l(){let _=new F,x=new F,S=new F,E=new F,M=new ve,A=new ve,U=new ve;for(let T=0,y=0;T<r.length;T+=9,y+=6){_.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),M.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),U.set(a[y+4],a[y+5]),E.copy(_).add(x).add(S).divideScalar(3);let B=v(E);m(M,y+0,_,B),m(A,y+2,x,B),m(U,y+4,S,B)}}function m(_,x,S,E){E<0&&_.x===1&&(a[x]=_.x-1),S.x===0&&S.z===0&&(a[x]=E/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Yn=class extends Ea{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ea().fromJSON(s))}return this}},Og={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=du(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,f,u,p,d;if(n&&(r=Hg(i,e,r,t)),i.length>80*t){o=h=i[0],c=f=i[1];for(let l=t;l<s;l+=t)u=i[l],p=i[l+1],u<o&&(o=u),p<c&&(c=p),u>h&&(h=u),p>f&&(f=p);d=Math.max(h-o,f-c),d=d!==0?32767/d:0}return er(r,a,t,o,c,d,0),a}};function du(i,e,t,n,s){let r,a;if(s===Qg(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Fh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Fh(r,i[r],i[r+1],a);return a&&Oa(a,a.next)&&(nr(a),a=a.next),a}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||vt(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yg(i,n,s,r);let o=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?Bg(i,n,s,r):zg(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),nr(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=kg(Ui(i),e,t),er(i,e,t,n,s,r,2)):a===2&&Vg(i,e,t,n,s,r):er(Ui(i),e,t,n,s,r,1);break}}}function zg(i){let e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,h=n.y,f=s<r?s<a?s:a:r<a?r:a,u=o<c?o<h?o:h:c<h?c:h,p=s>r?s>a?s:a:r>a?r:a,d=o>c?o>h?o:h:c>h?c:h,l=n.next;for(;l!==e;){if(l.x>=f&&l.x<=p&&l.y>=u&&l.y<=d&&ls(s,o,r,c,a,h,l.x,l.y)&&vt(l.prev,l,l.next)>=0)return!1;l=l.next}return!0}function Bg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(vt(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,f=s.y,u=r.y,p=a.y,d=o<c?o<h?o:h:c<h?c:h,l=f<u?f<p?f:p:u<p?u:p,m=o>c?o>h?o:h:c>h?c:h,v=f>u?f>p?f:p:u>p?u:p,g=gl(d,l,e,t,n),_=gl(m,v,e,t,n),x=i.prevZ,S=i.nextZ;for(;x&&x.z>=g&&S&&S.z<=_;){if(x.x>=d&&x.x<=m&&x.y>=l&&x.y<=v&&x!==s&&x!==a&&ls(o,f,c,u,h,p,x.x,x.y)&&vt(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=d&&S.x<=m&&S.y>=l&&S.y<=v&&S!==s&&S!==a&&ls(o,f,c,u,h,p,S.x,S.y)&&vt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=m&&x.y>=l&&x.y<=v&&x!==s&&x!==a&&ls(o,f,c,u,h,p,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=m&&S.y>=l&&S.y<=v&&S!==s&&S!==a&&ls(o,f,c,u,h,p,S.x,S.y)&&vt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function kg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Oa(s,r)&&pu(s,n,n.next,r)&&tr(s,r)&&tr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),nr(n),nr(n.next),n=i=r),n=n.next}while(n!==i);return Ui(n)}function Vg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jg(a,o)){let c=mu(a,o);a=Ui(a,a.next),c=Ui(c,c.next),er(a,e,t,n,s,r,0),er(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hg(i,e,t,n){let s=[],r,a,o,c,h;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,h=du(i,o,c,n,!1),h===h.next&&(h.steiner=!0),s.push($g(h));for(s.sort(Gg),r=0;r<s.length;r++)t=Wg(s[r],t);return t}function Gg(i,e){return i.x-e.x}function Wg(i,e){let t=qg(i,e);if(!t)return e;let n=mu(t,i);return Ui(n,n.next),Ui(t,t.next)}function qg(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,h=s.y,f=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ls(a<h?r:n,a,c,h,a<h?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),tr(t,i)&&(u<f||u===f&&(t.x>s.x||t.x===s.x&&Xg(s,t)))&&(s=t,f=u)),t=t.next;while(t!==o);return s}function Xg(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function Yg(i,e,t,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zg(s)}function Zg(i){let e,t,n,s,r,a,o,c,h=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,h*=2}while(a>1);return i}function gl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $g(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ls(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Jg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kg(i,e)&&(tr(i,e)&&tr(e,i)&&jg(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||Oa(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oa(i,e){return i.x===e.x&&i.y===e.y}function pu(i,e,t,n){let s=$r(vt(i,e,t)),r=$r(vt(i,e,n)),a=$r(vt(t,n,i)),o=$r(vt(t,n,e));return!!(s!==r&&a!==o||s===0&&Zr(i,t,e)||r===0&&Zr(i,n,e)||a===0&&Zr(t,i,n)||o===0&&Zr(t,e,n))}function Zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function Kg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function jg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mu(i,e){let t=new vl(i.i,i.x,i.y),n=new vl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fh(i,e,t,n){let s=new vl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Oh(e),zh(n,e);let a=e.length;t.forEach(Oh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,zh(n,t[c]);let o=Og.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ir=class i extends ml{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pi=class i extends xt{constructor(e=new Yn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)h(e);else for(let f=0;f<e.length;f++)h(e[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function h(f){let u=s.length/3,p=f.extractPoints(t),d=p.shape,l=p.holes;Xs.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,g=l.length;v<g;v++){let _=l[v];Xs.isClockWise(_)===!0&&(l[v]=_.reverse())}let m=Xs.triangulateShape(d,l);for(let v=0,g=l.length;v<g;v++){let _=l[v];d=d.concat(_)}for(let v=0,g=d.length;v<g;v++){let _=d[v];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let v=0,g=m.length;v<g;v++){let _=m[v],x=_[0]+u,S=_[1]+u,E=_[2]+u;n.push(x,S,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ev(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function ev(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var mi=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],u=new F,p=new F,d=[],l=[],m=[],v=[];for(let g=0;g<=n;g++){let _=[],x=g/n,S=0;g===0&&a===0?S=.5/t:g===n&&c===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let M=E/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+x*o),l.push(u.x,u.y,u.z),p.copy(u).normalize(),m.push(p.x,p.y,p.z),v.push(M+S,1-x),_.push(h++)}f.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let x=f[g][_+1],S=f[g][_],E=f[g+1][_],M=f[g+1][_+1];(g!==0||a>0)&&d.push(x,S,M),(g!==n-1||c<Math.PI)&&d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gi=class i extends xt{constructor(e=new di(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,h=new ve,f=new F,u=[],p=[],d=[],l=[];m(),this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(p,3)),this.setAttribute("uv",new tt(d,2));function m(){for(let x=0;x<t;x++)v(x);v(r===!1?t:0),_(),g()}function v(x){f=e.getPointAt(x/t,f);let S=a.normals[x],E=a.binormals[x];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,U=Math.sin(A),T=-Math.cos(A);c.x=T*S.x+U*E.x,c.y=T*S.y+U*E.y,c.z=T*S.z+U*E.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=t;x++)for(let S=1;S<=s;S++){let E=(s+1)*(x-1)+(S-1),M=(s+1)*x+(S-1),A=(s+1)*x+S,U=(s+1)*(x-1)+S;l.push(E,M,U),l.push(M,A,U)}}function _(){for(let x=0;x<=t;x++)for(let S=0;S<=s;S++)h.x=x/t,h.y=S/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ca=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends qn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Jr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,o=2*t-n;break;case zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,c=2*n-t;break;case zc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,l=(n-t)/(s-t),m=l*l,v=m*l,g=-p*v+2*p*m-p*l,_=(1+p)*v+(-1.5-2*p)*m+(-.5+p)*l+1,x=(-1-d)*v+(1.5+d)*m+.5*l,S=d*v-d*m;for(let E=0;E!==o;++E)r[E]=g*a[f+E]+_*a[h+E]+x*a[c+E]+S*a[u+E];return r}},xl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=(n-t)/(s-t),u=1-f;for(let p=0;p!==o;++p)r[p]=a[h+p]*u+a[c+p]*f;return r}},yl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&tv(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)c=!0;else{let u=o*n,p=u-n,d=u+n;for(let l=0;l!==n;++l){let m=t[u+l];if(m!==t[p+l]||m!==t[d+l]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Qr;var Ni=class extends xn{};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=jr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends xn{};Ml.prototype.ValueTypeName="color";var bl=class extends xn{};bl.prototype.ValueTypeName="number";var Sl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)li.slerpFlat(r,0,a,h-o,a,h,c);return r}},sr=class extends xn{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.DefaultInterpolation=Qr;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends xn{};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=jr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends xn{};Tl.prototype.ValueTypeName="vector";var wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=h.length;u<p;u+=2){let d=h[u],l=h[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return l}return null}}},nv=new wl,El=class{constructor(e){this.manager=e!==void 0?e:nv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ar=class extends rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zo=new ht,Bh=new F,kh=new F,Pa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vh=new ht,Vs=new F,Bo=new F,Al=class extends Pa{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),Bo.copy(n.position),Bo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bo),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh)}},Ia=class extends rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cl=class extends Pa{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var or=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Hh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Hh(){return(typeof performance>"u"?Date:performance).now()}var Vl="\\[\\]\\.:\\/",iv=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",sv="[^"+Vl.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",Hl),av=/(WCOD+)?/.source.replace("WCOD",sv),ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),cv=new RegExp("^"+rv+av+ov+lv+"$"),hv=["material","materials","bones","map"],Rl=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Rl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="164");var bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var on=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uv=new gs(-1,1,1,-1,0,1),Gl=class extends xt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},fv=new Gl,Rn=class{constructor(e){this._mesh=new Ge(fv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _i=class extends on{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cn.clone(e.uniforms),this.material=new nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Rn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var cr=class extends on{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ba=class extends on{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ka=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _i(bs),this.copyPass.material.blending=En,this.clock=new Da}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}cr!==void 0&&(a instanceof cr?n=!0:a instanceof Ba&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ss=class i extends on{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,a,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Dt(r,a,{type:an});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Dt(r,a,{type:an});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=gu;this.highPassUniforms=Cn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=bs;this.copyUniforms=Cn.clone(f.uniforms),this.blendMaterial=new nt({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:_n,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ke,this.oldClearAlpha=1,this.basic=new ut,this.fsQuad=new Rn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ss.BlurDirectionX=new ve(1,0);Ss.BlurDirectionY=new ve(0,1);var vu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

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

		}`};var Va=class extends on{constructor(){super();let e=vu;this.uniforms=Cn.clone(e.uniforms),this.material=new Ca({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Rn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ha=class extends on{constructor(e,t){super();let n=bs;this.map=e,this.opacity=t!==void 0?t:1,this.uniforms=Cn.clone(n.uniforms),this.material=new nt({uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0}),this.needsSwap=!1,this.fsQuad=new Rn(null)}render(e,t,n){let s=e.autoClear;e.autoClear=!1,this.fsQuad.material=this.material,this.uniforms.opacity.value=this.opacity,this.uniforms.tDiffuse.value=this.map,this.material.transparent=this.opacity<1,e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(),this.fsQuad.render(e),e.autoClear=s}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var{sin:St,cos:dr,PI:Rt,abs:Wa,floor:Xl,max:Yl,min:dv}=Math,ge=i=>{let e=St(i*127.1+3.7)*43758.5453;return e-Xl(e)},Be=(i,e,t)=>i+(e-i)*t,Mt=(i,e=0,t=1)=>Yl(e,dv(t,i)),Qt=i=>(i=Mt(i),i*i*(3-2*i)),it=i=>new ke(i),bt=(i,e,t)=>new F(i,e,t),Zn={dia:{c:["#1a5fd0","#4f9ff0","#c4ebff"],n:["#7fa9d6","#b5d2ef","#eaf4fd","#ffffff"],sol:[.45,.62,.45],lc:"#fff3dc",li:2.05,am:["#cfe4ff","#8fa878",1.5],fog:"#bfe2fb",p:["#2f8f45","#8fdc5a","#d9f58c"],hj:["#1f6b45","#3f9f4c","#8fd45c"],mt:["#7fb0dc","#5f96c4","#4f8a8f"],mar:["#1d6fc0","#7fe0ee"],gr:[1,1,1],so:"#fffbe0",es:0,vi:.25},atardecer:{c:["#2b3f9c","#c0639c","#ffc08a"],n:["#8d5590","#dd7f8c","#ffbf98","#fff0d0"],sol:[-.55,.27,-.78],lc:"#ffc890",li:2.7,am:["#b9a4e8","#9a6a70",1.55],fog:"#f2a892",p:["#4a6e3c","#c9a648","#ffe08a"],hj:["#4a4a52","#9a6a40","#f0a850"],mt:["#b0709a","#8a5590","#63457e"],mar:["#57509c","#ffb98c"],gr:[1.05,.98,.96],so:"#fff2c0",es:0,vi:.4},noche:{c:["#070b2e","#1a2a6a","#4a5fa8"],n:["#141c4a","#26346e","#42559a","#7f93cc"],sol:[.4,.55,-.5],lc:"#d4dcff",li:1.75,am:["#98a4d8","#4a4c78",1.5],fog:"#2f4080",p:["#12304a","#2c6a72","#78b8b0"],hj:["#0f2440","#1e4a5c","#4f8f94"],mt:["#2c3c7c","#212d63","#18214c"],mar:["#0f2058","#8fa8e8"],gr:[.95,1,1.08],so:"#f4f6ff",es:1,vi:.55},amanecer:{c:["#4a86dc","#f0a8b8","#ffe6b0"],n:["#a888bc","#f0a8b0","#ffdcc0","#fffaf0"],sol:[.5,.24,-.8],lc:"#ffdcae",li:2.05,am:["#d4cdf8","#a89080",1.6],fog:"#ffd2b8",p:["#4f9a58","#c4d868","#fff0a0"],hj:["#3f7a5a","#8fb050","#f4d878"],mt:["#c8a0c0","#a07fb0","#7a689c"],mar:["#6a8ccc","#ffdcb4"],gr:[1.03,1,.98],so:"#fffae0",es:0,vi:.3},tormenta:{c:["#1c2438","#46546e","#8494a4"],n:["#262e42","#3c485e","#5a6a80","#8494a6"],sol:[-.3,.7,.5],lc:"#c4d4ec",li:1.5,am:["#8a9cc0","#4a5260",1.5],fog:"#76869a",p:["#254438","#4f7a50","#9ab888"],hj:["#1f3a38","#3a5f4a","#6f9268"],mt:["#5a6880","#465268","#363f54"],mar:["#26384e","#9ab0c0"],gr:[.94,.99,1.05],so:"#c8d4e0",es:0,vi:.55}};Zn.azul={c:["#1030a0","#3a3cc8","#a070d8"],n:["#1a2a80","#3a4ab0","#7a70d0","#e0a0d8"],sol:[-.35,.6,.6],lc:"#cfd6ff",li:1.4,am:["#b4bcff","#6a78c8",1.7],fog:"#6f7ce0",p:["#c8d0f4","#e4e8ff","#ffffff"],hj:["#16306a","#2c5aa0","#cfdcff"],mt:["#5a50c0","#4440a8","#343490"],mar:["#0a5f9e","#5ad0e0"],gr:[1,1,1],so:"#ffffff",es:1,vi:.25};var yn="float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}",pv="uniform float amp;float alt(vec2 p){return amp*(sin(p.x*.11+1.)*.6+sin(p.y*.09)*.7+sin((p.x+p.y)*.05)*.9);}",ln=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new fi(s);return n&&(r.colorSpace=kt),r.anisotropy=8,r},mv=(()=>{let i=new Ks(new Uint8Array([120,120,120,255,205,205,205,255,255,255,255,255]),3,1);return i.minFilter=i.magFilter=Gt,i.needsUpdate=!0,i})(),yt=(i,e)=>new Ra({color:i,gradientMap:mv,...e}),et=(i,e,t,n=0,s=0,r=0,a=1)=>{let o=new Ge(e,t);return o.position.set(n,s,r),o.castShadow=!!a,o.receiveShadow=!0,i.add(o),o};function gv(i,e){let t=new mi(300,48,32),n=bt(...e.sol).normalize(),s=new nt({side:1,depthWrite:!1,uniforms:{a:{value:it(e.c[0])},b:{value:it(e.c[1])},c:{value:it(e.c[2])},d:{value:n},so:{value:it(e.so)},es:{value:e.es}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:yn+"varying vec3 v;uniform vec3 a,b,c,d,so;uniform float es;void main(){vec3 n=normalize(v);float y=max(n.y,0.);vec3 k=mix(c,b,smoothstep(0.,.3,y));k=mix(k,a,smoothstep(.2,.85,y));float s=max(dot(n,d),0.);k+=so*(pow(s,9.)*.22+pow(s,70.)*.35);k=mix(k,so*1.9,smoothstep(.9982,.9987,s));if(es>0.){vec2 q=vec2(atan(n.z,n.x)*40.,n.y*70.);vec2 i=floor(q);float r=h1(i);vec2 f=fract(q)-.5;k+=vec3(.9,.95,1.)*step(.9,r)*smoothstep(.16,.0,length(f))*smoothstep(.05,.3,n.y)*(.4+r);}gl_FragColor=vec4(k,1.);}"}),r=new Ge(t,s);r.renderOrder=-10,i.add(r);let a=(h,f,u,p)=>ln(f,u,d=>{for(let m=0;m<5;m++)for(let v=0;v<p;v++){let g=ge(v*3+h),_=f*(.13+.74*g),x=Math.pow(Yl(0,1-Math.pow(Wa(g-.5)*2,1.8)),.8)*(.65+.35*St(g*13+h)),S=ge(v*3+1+h),E=u*.72*x*S,M=(f*.012+ge(v*3+2+h)**2*f*.055)*(1.15-S*.35);d.globalAlpha=m?.9:1,d.fillStyle=[e.n[0],e.n[1],e.n[2],e.n[3],"#ffffff"][m],m==4&&e.es?d.globalAlpha=.1:m==4&&(d.globalAlpha=.3);let A=n.x>0?1:-1;d.beginPath(),d.arc(_+m*A*f*.0035,u*.84-E-m*M*.15+(m?0:M*.18),M*(1-m*.15),0,7),d.fill()}d.globalAlpha=1,d.globalCompositeOperation="destination-out";let l=d.createLinearGradient(0,u*.66,0,u*.97);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"#000"),d.fillStyle=l,d.fillRect(0,u*.6,f,u)}),o=[a(21,1536,960,620),a(67,1536,900,560),a(133,1280,520,360)],c=new _t;i.add(c);for(let h=0;h<15;h++){let f=h/15*2*Rt+ge(h)*.25,u=h%3,p=(u==2?95:150)*(.75+ge(h+4)*.55),d=new ut({map:o[u],transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),l=new Ge(new ft(p,p*(u==2?.42:.6)),d),m=230-u*12;l.position.set(dr(f)*m,u==2?62+ge(h)*40:26+p*.13,St(f)*m),l.lookAt(0,l.position.y*.8,0),l.renderOrder=-9+u,c.add(l)}return{t:(h,f)=>{r.position.set(f.x,0,f.z),c.position.set(f.x,0,f.z),c.rotation.y=h*.004}}}function hr(i,e,t=0,n=1){let s=new _t;return i.add(s),[0,1,2].forEach(r=>{let a=205-r*22,o=220,c=[],h=[];for(let d=0;d<=o;d++){let l=d/o*2*Rt,m=n*(30-r*8)*(.45+.55*Wa(St(l*3+r*2)*.6+St(l*7+r)*.3+St(l*17+r*5)*.12))+2;c.push(dr(l)*a,-6,St(l)*a,dr(l)*a,m,St(l)*a)}for(let d=0;d<o;d++){let l=d*2;h.push(l,l+1,l+2,l+1,l+3,l+2)}let f=new xt;f.setAttribute("position",new tt(c,3)),f.setIndex(h);let u=new nt({side:2,depthWrite:!1,uniforms:{a:{value:it(e.mt[r])},f:{value:it(e.fog)}},vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 a,f;varying float y;void main(){gl_FragColor=vec4(mix(f,a,smoothstep(-4.,16.,y)*.85),1.);}"}),p=new Ge(f,u);p.position.y=t,p.renderOrder=-5+r,s.add(p)}),r=>s.position.set(r.x,0,r.z)}function Wl(i,e,t,n,s=0,r=130){let a=new ft(r,r,130,130);a.rotateX(-Rt/2);let o=(f,u)=>t*(St(f*.11+1)*.6+St(u*.09)*.7+St((f+u)*.05)*.9),c=a.attributes.position;for(let f=0;f<c.count;f++)c.setY(f,o(c.getX(f),c.getZ(f)));a.computeVertexNormals();let h=yt(n);return h.onBeforeCompile=f=>{f.uniforms.ca={value:s},f.vertexShader=f.vertexShader.replace("void main() {","varying vec3 vW;void main() {vW=position;"),f.fragmentShader=f.fragmentShader.replace("void main() {",yn+"varying vec3 vW;uniform float ca;void main() {").replace("#include <color_fragment>","float n_=ns(vW.xz*.16)*.6+ns(vW.xz*.7)*.25+ns(vW.xz*3.)*.15;diffuseColor.rgb*=.78+.42*smoothstep(.35,.62,n_);if(ca>0.){float d=abs(vW.x-sin(vW.z*.11)*1.2);float k=smoothstep(ca+.45,ca-.25,d+(ns(vW.xz*2.2)-.5)*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.33,.20)*(.8+.4*ns(vW.xz*5.)),k);}")},et(i,a,h,0,0,0,0),o}function fr(i,e,t,n,s={}){let r=s.lado||34,a=s.alto||.42,o=new or,c=[-1,0,1,0,-.8,.35,.8,.35,-.5,.7,.5,.7,0,1],h=[];for(let l=0;l<7;l++)h.push(c[l*2],c[l*2+1],0);o.setAttribute("position",new tt(h,3)),o.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);let f=new Float32Array(n*4);for(let l=0;l<n;l++)f[l*4]=ge(l*1.37)*r,f[l*4+1]=ge(l*2.11+9)*r,f[l*4+2]=ge(l*.77+4),f[l*4+3]=ge(l*3.3+2);o.setAttribute("d",new ui(f,4)),o.instanceCount=n;let u={T:{value:0},c:{value:bt(0,0,0)},L:{value:r},al:{value:a},amp:{value:t},a:{value:it(e.p[0])},b:{value:it(e.p[1])},e:{value:it(e.p[2])},fo:{value:it(e.fog)},ca:{value:s.camino||0},ac:{value:[0,1,2,3].map(()=>bt(999,0,999))},fl:{value:s.flores??.025},mc:{value:s.mascara??-999}},p=new nt({side:2,uniforms:u,vertexShader:yn+pv+"uniform float T,L,al,ca,mc;uniform vec3 c,ac[4];attribute vec4 d;varying float y,r,q,fd;varying vec2 w;void main(){vec2 p=c.xz+mod(d.xy-c.xz,L)-L*.5;w=p;float dc=length(p-c.xz)/(L*.5);float g=ns(p*.35);float s=al*(.45+.75*d.w)*(.65+.7*g)*(1.-smoothstep(.82,1.,dc));if(ca>0.){float k=abs(p.x-sin(p.y*.11)*1.2);s*=smoothstep(ca-.1,ca+.7,k);}if(mc>-900.)s*=smoothstep(mc+.8,mc-.8,p.y);float an=d.z*6.283;vec2 e=vec2(cos(an),sin(an));y=position.y;r=d.z;q=ns(p*.13+4.);float vi=sin(T*2.1+p.x*.55+p.y*.3)*.5+sin(T*4.7+p.x*1.7+d.z*6.)*.18+.45;vec3 o=vec3(p.x+e.x*position.x*.018*(1.+d.w),0.,p.y+e.y*position.x*.018*(1.+d.w));vec2 b=vec2(.75,.25)*vi*.55+vec2(cos(an*3.),sin(an*3.))*.3;for(int i=0;i<4;i++){vec2 f=p-ac[i].xz;float k=1.-smoothstep(.05,.5,length(f));b+=normalize(f+.001)*k*1.5;s*=1.-k*.45;}o.xz+=b*y*y*s;o.y=alt(p)+y*s*(1.-.25*dot(b,b)*y);vec4 v=modelViewMatrix*vec4(o,1.);fd=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:yn+"uniform vec3 a,b,e,fo;uniform float fl;varying float y,r,q,fd;varying vec2 w;void main(){vec3 k=mix(a,b,smoothstep(.05,.85,y));k=mix(k,e,smoothstep(.55,1.,y)*(.25+.75*smoothstep(.45,.6,q)));k*=.86+.28*r;if(r<fl&&y>.62)k=r<fl*.4?vec3(1.,.98,.92):r<fl*.7?vec3(1.,.72,.2):vec3(1.,.45,.62);k=mix(k,fo,smoothstep(14.,60.,fd)*.75);gl_FragColor=vec4(k,1.);}"}),d=new Ge(o,p);return d.frustumCulled=!1,i.add(d),(l,m,v)=>{u.T.value=l,u.c.value.copy(m),v.forEach((g,_)=>_<4&&u.ac.value[_].copy(g))}}var vv=()=>ln(128,128,i=>{i.fillStyle="#fff";for(let e=0;e<22;e++){let t=ge(e)*6.28,n=Math.sqrt(ge(e+7))*44;i.save(),i.translate(64+dr(t)*n,64+St(t)*n),i.rotate(ge(e+3)*6.28),i.beginPath(),i.ellipse(0,0,15,6.5,0,0,7),i.fill(),i.restore()}},!1);function ur(i,e,t,n){let s=[];t.forEach(u=>{for(let p=0;p<u.n;p++){let d=ge(s.length*1.7)*2-1,l=ge(s.length*2.3+1)*6.283,m=Math.sqrt(1-d*d),v=[m*dr(l),d,m*St(l)],g=.72+.3*ge(s.length+5);s.push([u.p[0]+v[0]*u.r*g,u.p[1]+v[1]*u.r*g*.8,u.p[2]+v[2]*u.r*g,...v,u.t||.55])}});let r=new or,a=new ft(1,1);r.index=a.index,r.setAttribute("position",a.attributes.position),r.setAttribute("uv",a.attributes.uv),r.setAttribute("o",new ui(new Float32Array(s.flatMap(u=>[u[0],u[1],u[2],u[6]])),4)),r.setAttribute("nn",new ui(new Float32Array(s.flatMap(u=>[u[3],u[4],u[5]])),3)),r.instanceCount=s.length;let o=n||e.hj,c={T:{value:0},m:{value:vv()},a:{value:it(o[0])},b:{value:it(o[1])},e:{value:it(o[2])},l:{value:bt(...e.sol).normalize()},fo:{value:it(e.fog)}},h=new nt({side:2,uniforms:c,vertexShader:"uniform float T;attribute vec4 o;attribute vec3 nn;varying vec2 v;varying vec3 n;varying float r,fd;void main(){v=uv;n=nn;r=fract(sin(dot(o.xyz,vec3(12.98,78.2,37.7)))*43758.5);float a=r*6.283+sin(T*1.8+o.x+o.y)*.12;vec2 p=position.xy*o.w*(.7+.6*r);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec3 w=o.xyz;w.x+=sin(T*1.5+o.x*.7+o.y*.5)*.05;w.y+=sin(T*2.1+o.z)*.03;vec4 k=modelViewMatrix*vec4(w,1.);k.xyz+=vec3(p,0.);fd=-k.z;gl_Position=projectionMatrix*k;}",fragmentShader:"uniform sampler2D m;uniform vec3 a,b,e,l,fo;varying vec2 v;varying vec3 n;varying float r,fd;void main(){if(texture2D(m,v).r<.5)discard;float d=dot(normalize(n),l)*.5+.5+(r-.5)*.3;vec3 k=mix(a,b,smoothstep(.36,.5,d));k=mix(k,e,smoothstep(.68,.8,d));k*=.92+.16*r;k=mix(k,fo,smoothstep(16.,95.,fd)*.8);gl_FragColor=vec4(k,1.);}"}),f=new Ge(r,h);return f.frustumCulled=!1,i.add(f),u=>c.T.value=u}function Ga(i,e,t,n,s,r,a,o,c=1){let h=new _t;h.position.set(e,t,n),h.rotation.y=r,i.add(h);let f=[bt(0,-.3,0),bt(ge(r)*.4-.2,1.2*s,ge(r+1)*.3),bt(ge(r+2)*.7-.35,2.6*s,ge(r+3)*.5-.2),bt(ge(r+4)*.8-.4,3.6*s,0)],u=new gi(new _s(f),14,.24*s*c,9),p=u.attributes.position;for(let l=0;l<p.count;l++){let m=p.getY(l),v=Mt(1.35-m/(4.2*s),.3,1.7),g=Be(0,f[3].x,Mt(m/(3.6*s)));p.setX(l,g+(p.getX(l)-g)*v),p.setZ(l,p.getZ(l)*v)}u.computeVertexNormals(),et(h,u,o),[[0,4.3,0,1.5],[1.1,3.7,.3,1.15],[-1.1,3.8,-.2,1.2],[.2,3.6,1.1,1.1],[-.1,3.7,-1.1,1.1],[.4,5.2,.1,1.05]].forEach(l=>{let m=bt(l[0]*s,l[1]*s,l[2]*s).applyAxisAngle(bt(0,1,0),r).add(h.position);a.push({p:m.toArray(),r:l[3]*s,n:Xl(95*l[3]),t:.62*s});let v=new Ge(new ir(l[3]*s*.82,1),_v);v.position.copy(m),v.castShadow=!0,i.add(v)})}var _v=new ut({colorWrite:!1,depthWrite:!1});function ql(i,e,t,n=0){let s=new ft(460,300);s.rotateX(-Rt/2);let r={T:{value:0},a:{value:it(e.mar[0])},b:{value:it(e.mar[1])},l:{value:bt(...e.sol).normalize()},so:{value:it(e.so)},fo:{value:it(e.c[2])},z0:{value:t}},a=new nt({uniforms:r,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:yn+"varying vec3 w;uniform float T,z0;uniform vec3 a,b,l,so,fo;void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);vec2 p=w.xz;float k=ns(p*vec2(.35,1.1)+vec2(T*.25,T*.6))*.6+ns(p*vec2(.9,2.6)-vec2(T*.3,-T*.8))*.4;float or=z0-p.y;vec3 c=mix(b,a,smoothstep(0.,26.,or));c=mix(c,a*.8,smoothstep(.45,.5,k)*.35);c=mix(c,b,smoothstep(.62,.66,k)*.5);float g=pow(max(dot(normalize(vec3(v.x,0,v.z)),normalize(vec3(l.x,0,l.z))),0.),22.);c=mix(c,so*1.5,smoothstep(.56,.62,k)*g);c=mix(c,fo,smoothstep(40.,190.,d)*.8);float f=sin(T*.9)*.5+ns(vec2(p.x*.5,T*.15))*1.4;float e=smoothstep(f+.35,f,or)+smoothstep(.16,.0,abs(or-f-1.6-ns(vec2(p.x*.8,T*.2+3.))*.9))*.8+smoothstep(.1,.0,abs(or-f-3.6-ns(vec2(p.x*.6,T*.2+9.))*1.2))*.5;c=mix(c,vec3(1.),clamp(e,0.,1.)*step(.3,ns(p*3.+T*.3)+.25));gl_FragColor=vec4(c,1.);}"}),o=new Ge(s,a);return o.position.set(0,n,t-150),i.add(o),c=>r.T.value=c}var _u=(i,e,t,n,s)=>{let r=new _t;r.position.set(e,t,n),r.scale.setScalar(s),i.add(r);let a=yt("#fbf6ee"),o=yt("#e0443c");for(let h=0;h<5;h++)et(r,new rn(1.15-h*.11-.11,1.15-h*.11,1.5,28),h%2?o:a,0,.75+h*1.5,0);et(r,new rn(.95,.95,.14,28),yt("#3a3550"),0,7.57,0);let c=et(r,new rn(.46,.46,.9,20),new ut({color:it("#fff0b0").multiplyScalar(1.8)}),0,8.1,0);return et(r,new xs(.75,.75,24),o,0,8.95,0),c},xv=(i,e,t,n,s,r)=>{let a=new _t;a.position.set(e,0,t),a.rotation.y=n,i.add(a);let o=4.4,c=s%3==1?5.2:3.3,h=["#1f7a8c","#c8452f","#2f8f4f","#e0a02a","#7a3f98"][s%5],f=yt(["#fff6e6","#fdeccb","#f6f3ee"][s%3]),u=yt(h),p=yt("#5a3826"),d=r.es||r===Zn.atardecer||r===Zn.tormenta,l=new ut({color:d?it("#ffcf70").multiplyScalar(1.5):it("#7fb4d4")});et(a,new ot(o,c,4),f,0,c/2,-2),et(a,new ot(o+.02,.7,4.02),u,0,.35,-2);let m=yt("#c8623a"),v=new rn(.1,.1,1.75,8,1,!0,0,Rt);for(let S=0;S<22;S++){let E=et(a,v,m,-o/2-.1+S*.212,c+.32,-.12);E.rotation.set(Rt/2-.42,Rt/2*0,0),E.rotation.x=Rt/2+.42}et(a,new ot(o+.4,.06,1.7),m,0,c+.25,-.15).rotation.x=.42,et(a,new ot(o+.4,.9,3),m,0,c+.6,-2.4);let g=(S,E,M=.85,A=1.15)=>{et(a,new ot(M+.24,A+.24,.08),p,S,E,.02),et(a,new ot(M,A,.05),l,S,E,.05),et(a,new ot(.06,A,.07),u,S,E,.07),et(a,new ot(M,.06,.07),u,S,E,.07),[-1,1].forEach(U=>et(a,new ot(M*.5,A+.08,.05),u,S+U*(M*.78),E,.08))},_=s%2?-1.2:1.2;et(a,new ot(1.2,2.3,.1),p,_,1.15,.02),et(a,new ot(1,2.15,.1),u,_,1.08,.05),et(a,new mi(.05,10,8),yt("#e8c060"),_+.35,1.05,.12),g(-_*.95,1.75);let x=[];if(c>4){et(a,new ot(o-.2,.12,.95),p,0,2.95,.45);for(let S=0;S<17;S++)et(a,new rn(.028,.028,.75,6),u,-o/2+.25+S*.243,3.38,.88);et(a,new ot(o-.2,.08,.1),u,0,3.78,.88),g(-1.1,4.1),g(1.1,4.1);for(let S=0;S<5;S++)x.push([-1.7+S*.85,3.05,1])}else x.push([-_*.95-.3,1.05,.2],[-_*.95+.3,1.05,.2]);return x.map(S=>bt(...S).applyAxisAngle(bt(0,1,0),n).add(a.position))};function yv(i,e){let t=[],n=E=>({value:it(E)}),s=new Ge(new mi(300,64,40),new nt({side:1,depthWrite:!1,uniforms:{T:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:yn+`varying vec3 v;uniform float T;float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.;a*=.5;}return s;}vec3 L(vec3 c){return pow(c,vec3(2.2));}void main(){vec3 n=normalize(v);float y=n.y;vec3 c=mix(L(vec3(.62,.47,.90)),L(vec3(.30,.31,.84)),smoothstep(.0,.13,y));c=mix(c,L(vec3(.10,.25,.72)),smoothstep(.10,.34,y));c=mix(c,L(vec3(.04,.12,.42)),smoothstep(.3,.75,y));c+=L(vec3(.95,.55,.72))*.35*exp(-y*22.);float a=atan(n.x,-n.z);vec2 st=vec2(a*70.,y*90.);float r=h1(floor(st));c+=step(.965,r)*smoothstep(.2,.0,length(fract(st)-.5))*smoothstep(.16,.4,y)*.8;
 vec2 p=vec2(a*3.2+T*.006,y*17.);p+=(vec2(fb(p*.9),fb(p*.9+7.))-.5)*1.1;for(int k=0;k<2;k++){float q=fb(p*(k==0?vec2(.8,1.):vec2(1.25,1.5))+float(k)*13.);float u=fb(p*(k==0?vec2(.8,1.):vec2(1.25,1.5))+float(k)*13.+vec2(.05,-.16));float m=smoothstep(.50,.525,q)*smoothstep(.02,.07,y);vec3 b=mix(L(vec3(.20,.22,.60)),L(vec3(.08,.17,.50)),smoothstep(.08,.35,y));vec3 e=mix(L(vec3(.86,.50,.72)),L(vec3(.28,.40,.84)),smoothstep(.07,.26,y));b=mix(b,mix(b,e,.85),smoothstep(.02,.055,u-q+.03)*.0+smoothstep(.56,.50,q)*.75);b=mix(b,b*.72,smoothstep(.60,.63,q));c=mix(c,b,m*.93);}
 vec3 l=normalize(vec3(.20,.36,-.9));vec3 X=normalize(cross(l,vec3(0,1,0))),Y=cross(X,l);vec2 m2=vec2(dot(n,X),dot(n,Y))/.030;if(dot(n,l)>0.){float d=smoothstep(1.03,.97,length(m2))*smoothstep(.97,1.03,length(m2-vec2(.30,.22)));c=mix(c,vec3(1.,.97,.92),d);c+=vec3(.25,.3,.5)*exp(-length(m2)*.9)*.4;}gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-10,i.add(s);let r={T:{value:0},modo:{value:0},pz:{value:1e3},rot:{value:0}},a=new ft(300,300,1,1);a.rotateX(-Rt/2);let o=new Ge(a,new nt({uniforms:r,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:yn+`varying vec3 w;uniform float T,pz,rot;uniform int modo;float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(.8,.6,-.6,.8)*p*2.03+11.;a*=.5;}return s;}vec3 L(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}vec2 h2(vec2 p){return vec2(h1(p),h1(p+31.7));}
 float gri(vec2 p,out float id){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y);vec2 r=g+h2(i+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h1(i+g);}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
 float nieve(vec2 p){vec2 q=p*vec2(.16,.42);q+=(vec2(fb(q*1.3),fb(q*1.3+5.))-.5)*.9;return fb(q)+.035*fb(p*2.6);}
 void huella(vec2 p,vec2 c,float an,inout vec3 k){vec2 d=p-c;d=mat2(cos(an),sin(an),-sin(an),cos(an))*d;d+=(ns(p*16.)-.5)*.03;float e=length(d/vec2(.085,.15));float o=length((d-vec2(.0,.03))/vec2(.085,.15));k=mix(k,L(.95,.96,1.),smoothstep(1.55,1.38,e));k=mix(k,L(.56,.63,.93),smoothstep(1.02,.95,e));k=mix(k,L(.22,.46,.82),smoothstep(.98,.9,max(o,e)));}
 void main(){vec2 p=w.xz;float ds=length(w-cameraPosition);vec2 q=p*vec2(.20,.5);q+=(vec2(fb(q*1.1+2.),fb(q*1.1+8.))-.5)*1.3;float a=fb(q);vec3 c=mix(L(.03,.37,.66),L(.05,.50,.74),smoothstep(.40,.415,a));c=mix(c,L(.06,.62,.77),smoothstep(.49,.505,a));c=mix(c,L(.16,.74,.80),smoothstep(.575,.59,a));c*=.95+.1*fb(p*vec2(.8,3.));c=mix(c,c*1.12+.01,smoothstep(.60,.62,fb(p*vec2(.35,2.4)+30.))*.6);
  float id;vec2 cq=p*vec2(.30,.42)+(vec2(fb(p*.5),fb(p*.5+4.))-.5)*.9;float e1=gri(cq,id);float fa=smoothstep(60.,8.,ds);float wd=.006+ds*.0006;c=mix(c,L(.75,.93,1.),smoothstep(wd*1.6,0.,e1)*.72*step(.25,ns(p*.6+3.))*fa);float e2=gri(p*vec2(.85,1.1)+cq,id);c=mix(c,L(.55,.86,.96),smoothstep(wd*1.5,0.,e2)*.42*smoothstep(.5,.62,ns(p*.35+8.))*fa);
  for(int k=0;k<2;k++){float s=k==0?4.2:8.5;vec2 b=p*vec2(s,s*1.25);vec2 i=floor(b);float r=h1(i+float(k)*9.);float cl=smoothstep(.64,.80,ns(p*vec2(.42,.55)+20.+float(k)*3.));vec2 f=fract(b)-.5-(h2(i)-.5)*.5;float R=.10+.26*h1(i+4.);float d=length(f);float on=step(1.-.62*cl,r)*step(.02,cl)*smoothstep(26.,5.,ds);c=mix(c,L(.60,.90,.97),smoothstep(R,R-.05,d)*on*.55);c=mix(c,L(.90,.99,1.),smoothstep(.05,.0,abs(d-R+.03))*on*.8);}
  float n=nieve(p),th=.545-.05*smoothstep(14.,70.,ds);float m=smoothstep(th,th+.006,n);float sb=smoothstep(th,th+.006,nieve(p+vec2(-.05,-.13-ds*.006)));c=mix(c,L(.55,.60,.93),max(sb-m,0.)*fa+max(sb-m,0.)*.6*(1.-fa));vec3 nv=mix(L(.80,.84,.98),L(.90,.92,1.),smoothstep(.5,.56,fb(p*vec2(.9,1.8)+3.)));nv=mix(nv,L(.68,.73,.96),smoothstep(.60,.62,fb(p*vec2(.5,1.9)+50.))*.55);c=mix(c,nv,m);
  if(modo==1){float R=5.2,an=atan(p.y,p.x),s=an*R/.40;for(int k=-1;k<2;k++){float i=floor(s)+float(k);float ac=(i+.5)*.40/R,sd=mod(i,2.)<1.?1.:-1.;vec2 ce=vec2(cos(ac),sin(ac))*(R+sd*.14+sin(ac*3.)*.25);huella(p,ce,ac,c);}}
  else if(modo==0){float s=p.y/.42;for(int k=-1;k<2;k++){float i=floor(s)+float(k);float z=(i+.5)*.42,sd=mod(i,2.)<1.?1.:-1.;vec2 ce=vec2(sin(z*.33)*.34+sin(z*.11)*.5+sd*.13,z);if(ds<60.)huella(p,ce,.0,c);}}
  c=mix(c,L(.36,.58,.92),smoothstep(12.,62.,ds)*.55);c=mix(c,L(.62,.60,.93),smoothstep(48.,75.,ds)*.5);gl_FragColor=vec4(c,1.);}`}));i.add(o);let c=E=>ln(256,420,M=>{M.translate(128,0),M.fillStyle="#1a1c48",M.fillRect(-7,350,14,66);for(let A=0;A<13;A++){let U=14+A*28,T=10+A*8.2;for(let B=0;B<2;B++){M.fillStyle=B?["#1d3f86","#234c98","#1a3a7c"][E%3]:"#0f1f56",M.beginPath(),M.moveTo(0,U-22);let Y=9;for(let I=0;I<=Y;I++){let b=I/Y*2-1,N=b*T*(B?.92:1)*(1+ge(I+A*9+E*50)*.16),V=U+18+(1-b*b)*-4+ge(I*3+A*7+E)*11;M.lineTo(N,V),M.lineTo(N+T*.09,V-9)}M.closePath(),M.fill()}M.fillStyle="#b9ccff";for(let B=0;B<5;B++){let Y=(ge(B+A*5+E*31)-.62)*1.5,I=Y*T*.72,b=U+2+ge(B+A)*12+Wa(Y)*9;M.beginPath(),M.moveTo(I-T*.17,b+7),M.quadraticCurveTo(I,b-7,I+T*.2,b+6),M.quadraticCurveTo(I+T*.05,b+3,I-T*.17,b+7),M.fill()}M.fillStyle="#eef2ff";let y=-T*.3;M.beginPath(),M.moveTo(y-T*.13,U+6),M.quadraticCurveTo(y,U-5,y+T*.16,U+4),M.quadraticCurveTo(y,U+3,y-T*.13,U+6),M.fill()}}),h=[0,1,2].map(E=>new ut({map:c(E),transparent:!0,alphaTest:.3,side:2})),f=(E,M,A,U,T)=>{let y=new Yn;y.moveTo(E,-1);let B=40;for(let I=0;I<=B;I++){let b=I/B,N=Be(E,M,b);y.lineTo(N,(U*Math.pow(St(b*Rt),.5)+ge(I+E)*U*.22)*(.7+.3*St(N*.4)))}y.lineTo(M,-1);let Y=new Ge(new pi(y),new ut({color:T}));Y.position.z=A,i.add(Y)};[[0,"#4a44b4",11,-120],[1,"#3a38a0",8,-112],[2,"#2c2f88",5,-104]].forEach(([E,M,A,U])=>{let T=new Yn;T.moveTo(-170,-1);for(let B=-170;B<=170;B+=3)T.lineTo(B,A*(.55+.45*St(B*.035+E*2.2)+.14*St(B*.13+E))+(B>10?A*.35:0));T.lineTo(170,-1);let y=new Ge(new pi(T),new ut({color:M}));y.position.z=U,i.add(y)});for(let E=0;E<95;E++){let M=E<42,A=-58+ge(E)*(M?66:62),U=M?-74-ge(E+2)*8:-61-ge(E+2)*6,T=(M?7.5:5.2)+ge(E+4)*(M?4:5.2);if(!M&&A>-6&&A<4.5)continue;let y=new Ge(new ft(T*.61,T),M?new ut({map:h[E%3].map,transparent:!0,alphaTest:.3,color:"#5a6ad8"}):h[E%3]);y.position.set(A,T*.5+.35,U),y.renderOrder=M?-2:0,i.add(y)}[[9,3.3],[14,2.4],[17,2.9]].forEach(([E,M],A)=>{let U=new Ge(new ft(M*.61,M),h[A]);U.position.set(E,M*.5+.3,-61),i.add(U)}),f(-75,24,-60.5,1.15,"#23265e"),f(-75,23,-60.2,.95,"#c9d2fb"),f(-70,21,-59.9,.42,"#7f8ce4");for(let E=0;E<60;E++){let M=new Ge(new ir(.3+ge(E)*.5,0),new ut({color:ge(E+2)>.5?"#1e2050":"#2e2f6c"}));M.position.set(-46+ge(E+1)*68,.08,-59.5+ge(E+6)*.8),M.scale.y=.45,i.add(M)}let u=new _t;u.position.set(.6,.6,-61),i.add(u);let p=(E,M,A,U,T=0)=>{let y=new Ge(E,new ut({color:M}));return y.position.set(A,U,T),u.add(y),y},d=(E,M,A)=>new rn(E,M,A,20);p(d(.95,1.35,5.2),"#8f9ae0",0,2.6);let l=p(new ft(.9,5.1),"#c6d0ff",-.55,2.6,1.25);l.rotation.z=-.07,p(d(1.35,1.35,.28),"#2a2450",0,5.35),p(d(1.25,1.25,.08),"#5a3a50",0,5.95);let m=p(d(.72,.72,1.25),"#ffd884",0,6.15);[-.68,-.25,.25,.68].forEach(E=>p(new ot(.07,1.3,.07),"#3a2848",E,6.15,.6)),p(new xs(1.15,1,20),"#4a3050",0,7.3),p(d(.06,.06,.6),"#4a3050",0,7.9),p(new ot(3,1.5,1.6),"#6a74c8",2.3,.75,.3);let v=p(new ot(3.3,.25,2),"#dfe6ff",2.3,1.65,.3);v.rotation.z=-.06;let g=p(new ft(.55,.6),"#ffb850",2.4,.75,1.15),_=ln(128,128,E=>{let M=E.createRadialGradient(64,64,2,64,64,64);M.addColorStop(0,"rgba(255,214,140,1)"),M.addColorStop(.2,"rgba(255,160,110,.55)"),M.addColorStop(1,"rgba(255,110,140,0)"),E.fillStyle=M,E.fillRect(0,0,128,128)}),x=new hi(new Xn({map:_,transparent:!0,depthWrite:!1,blending:_n}));x.position.set(.6,6.8,-58.5),x.scale.setScalar(9),i.add(x);let S=E=>{m.material.color.set("#ffd884").multiplyScalar(.1+1.3*E),g.material.color.set("#ffb850").multiplyScalar(.12+E),x.material.opacity=E};return S(1),{u:r,sk:s,luzF:S}}function xu(i,e,t){if(e=="hielo"){let p=Zn.azul;i.background=it(p.fog);let d=yv(i,p),l=new ar(p.am[0],p.am[1],2);return i.add(l),{H:p,h:()=>0,sol:null,hielo:d,anima(m,v){d.u.T.value=m,d.sk.material.uniforms.T.value=m,d.sk.position.set(v.x,0,v.z)}}}let n=Zn[t]||Zn.dia;i.background=it(n.fog),i.fog=new ma(it(n.fog),18,e=="bosque"?60:170);let s=[],r=gv(i,n),a=new ar(n.am[0],n.am[1],n.am[2]),o=new La(n.lc,n.li);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:70}),o.shadow.bias=-.0012,o.shadow.normalBias=.04,i.add(a,o,o.target);let c=bt(...n.sol).normalize(),h=()=>0,f=yt(n.es?"#3a3550":"#8a6246"),u=()=>{};if(e=="pradera"||e=="faro"){h=Wl(i,n,.9,it(n.p[0]).lerp(it(n.p[1]),.72)),s.push(fr(i,n,.9,62e3,{camino:0})),u=hr(i,n,-4,.8),s.push(ql(i,n,-62,-2.2));let p=[];[[-9,-9,1.25],[11,-16,1.5],[-15,4,1.3],[14,7,1.2],[-7,-26,1.3],[19,-4,1.4],[-21,-14,1.6],[8,22,1.3],[-10,24,1.5]].forEach(([d,l,m],v)=>Ga(i,d,h(d,l),l,m,v*3.1+1,p,f)),s.push(ur(i,n,p)),e=="faro"&&_u(i,5,h(5,-22)-.3,-22,1.5)}else if(e=="arbol"){h=Wl(i,n,.45,it(n.p[0]).lerp(it(n.p[1]),.5)),s.push(fr(i,n,.45,62e3)),u=hr(i,n,-4,.7),s.push(ql(i,n,-52,-2));let p=[];[[0,-10,1.75],[-17,-20,1.3],[17,-6,1.3],[-15,8,1.3],[14,16,1.2],[-20,-4,1.5]].forEach(([d,l,m],v)=>Ga(i,d,h(d,l),l,m,v*3.1+1,p,f,v?1:1.3)),s.push(ur(i,n,p)),_u(i,7,h(7,-25)-.3,-25,1.55)}else if(e=="bosque"){h=Wl(i,n,.35,n.p[0],1.1),s.push(fr(i,n,.35,42e3,{alto:.3,camino:1.25,flores:.012,lado:30})),u=hr(i,n,-4,.6);let p=[];for(let l=0;l<58;l++){let m=l%2?1:-1,v=m*(3.1+ge(l)*15),g=-44+l*1.5+ge(l+2)*2;Ga(i,v,h(v,g),g,1.35+ge(l+4)*.9,l*2.3,p,f,1.25)}for(let l=0;l<40;l++){let m=l%2?1:-1,v=m*(2.5+ge(l+70)*7),g=ge(l+30)*80-42;p.push({p:[v,h(v,g)+.2,g],r:.5+ge(l)*.45,n:36,t:.42})}s.push(ur(i,n,p));let d=new nt({transparent:!0,depthWrite:!1,side:2,blending:_n,uniforms:{c:{value:it(n.lc)},T:{value:0}},vertexShader:"varying vec2 v;varying float r;void main(){v=uv;r=position.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float T;varying vec2 v;void main(){float k=pow(sin(v.x*3.1416),2.)*smoothstep(0.,.35,v.y)*smoothstep(1.,.6,v.y)*.13;gl_FragColor=vec4(c*k,1.);}"});for(let l=0;l<16;l++){let m=new Ge(new ft(.7+ge(l)*1.5,11),d);m.position.set((ge(l+3)-.5)*11,4.4,-40+l*5),m.rotation.z=-.42*Math.sign(c.x||1)*-1,i.add(m)}}else if(e=="playa"){h=(g,_)=>Yl(-.5,0+(_+5)*.035);let p=new ft(200,90,60,60);p.rotateX(-Rt/2);let d=p.attributes.position;for(let g=0;g<d.count;g++){let _=d.getZ(g)+30;d.setY(g,_<-5?(_+5)*.12:(_+5)*.035+(_>14?(_-14)*.05*ge(g):0)),d.setZ(g,_)}p.computeVertexNormals(),et(i,p,yt(n.es?"#5a6494":"#f6dcA6"),0,0,0,0),s.push(ql(i,n,-5,-.03)),u=hr(i,n,-6,.5);let l=[],m=[],v=yt(it(n.hj[1]),{side:2});for(let g=0;g<9;g++){let _=(g-4)*7+ge(g)*4,x=9+ge(g+2)*8,S=h(_,x),E=(ge(g+5)-.5)*2.4,M=5+ge(g)*1.8,A=new _s([bt(_,S-.3,x),bt(_+E*.25,S+M*.4,x-.3),bt(_+E,S+M,x-.9)]);et(i,new gi(A,18,.16,9),f);let U=A.getPoint(1);for(let T=0;T<11;T++){let y=new ft(.72,3,4,12),B=y.attributes.position;for(let I=0;I<B.count;I++){let b=B.getY(I)+1.5,N=B.getX(I)*St(Mt(b/3,.04,.96)*Rt)**.6;B.setXYZ(I,N,.5*St(b*.9)-b*b*.17-Wa(N)*.55,b)}y.computeVertexNormals();let Y=et(i,y,v,U.x,U.y,U.z);Y.rotation.y=T/11*2*Rt+g,m.push([Y,T+g])}}s.push(g=>m.forEach(([_,x])=>_.rotation.x=St(g*1.3+x)*.05))}else if(e=="pueblo"){let p=ln(1024,1024,S=>{S.fillStyle="#6f6560",S.fillRect(0,0,1024,1024);for(let E=0;E<22;E++)for(let M=0;M<16;M++){let A=M*31+E*7,U=56+ge(A)*10;S.fillStyle=`hsl(${22+ge(A)*18},${9+ge(A+1)*9}%,${54+ge(A+2)*18}%)`,S.beginPath(),S.roundRect(M*65+E%2*32-20+ge(A)*4,E*47+2,U,40,15),S.fill(),S.fillStyle="rgba(255,255,255,.14)",S.beginPath(),S.roundRect(M*65+E%2*32-14,E*47+6,U*.6,9,5),S.fill()}});p.wrapS=p.wrapT=Ys,p.repeat.set(2,26);let d=new ft(8.4,110);d.rotateX(-Rt/2),et(i,d,yt(n.es?"#7f8cc8":"#ffffff",{map:p}),0,0,-10,0);let l=new ft(200,200);l.rotateX(-Rt/2),et(i,l,yt(n.p[0]),0,-.05,0,0);let m=[],v=[];for(let S=0;S<22;S++){let E=S%2?1:-1,M=18-Xl(S/2)*4.65;v.push(...xv(i,E*4.25,M,E>0?-Rt/2:Rt/2,S,n)),S%5==2&&Ga(i,E*3.2,0,M-2.3,.62,S,m,f)}et(i,new ot(.5,.14,110),yt("#cfc4b4"),-4,.07,-10),et(i,new ot(.5,.14,110),yt("#cfc4b4"),4,.07,-10),s.push(ur(i,n,m)),s.push(ur(i,n,v.map(S=>({p:S.toArray(),r:.2,n:16,t:.2})),["#a82048","#f0506a","#ffc0cc"]));let g=new _t;g.position.set(0,0,-34),i.add(g);let _=yt("#fff8ec"),x=yt("#c8623a");et(g,new ot(7,8,5),_,0,4,-3),[-2.7,2.7].forEach(S=>{et(g,new ot(2,12,2),_,S,6,0),et(g,new xs(1.55,2.6,4),x,S,13.3,0).rotation.y=Rt/4,et(g,new ot(.9,1.5,.1),yt("#4a3a50"),S,10,1.02)}),et(g,new ot(1.9,3.4,.2),yt("#6a4028"),0,1.7,-.45),et(g,new rn(.75,.75,.1,28),new ut({color:"#ffd27a"}),0,6,-.45).rotation.x=Rt/2;for(let S=0;S<5;S++){let E=12-S*9,M=new di(bt(-4.2,5.1,E),bt(0,3.7,E),bt(4.2,5.1,E));et(i,new gi(M,30,.012,5),yt("#4a3a3a"),0,0,0,0);for(let A=1;A<14;A++){let U=M.getPoint(A/14),T=new Yn([new ve(-.17,0),new ve(.17,0),new ve(0,-.42)]),y=et(i,new pi(T),yt(["#e8443c","#ffc930","#2f7fe0","#3fae5a","#ffffff"][(S+A)%5],{side:2}),U.x,U.y,U.z,0);s.push(B=>y.rotation.x=St(B*3+A+S)*.35)}}u=hr(i,n,-4,1.6)}else throw Error("Lugar desconocido: "+e);return{H:n,h,sol:o,hemi:a,anima(p,d,l){r.t(p,d),u(d),s.forEach(v=>v(p,d,l));let m=l[0]||d;o.target.position.set(Be(m.x,d.x,.25),0,Be(m.z,d.z,.25)),o.position.copy(o.target.position).addScaledVector(c.y<.35?bt(c.x,.42,c.z).normalize():c,34)}}}var{sin:Mv,PI:bv}=Math,yu={a:"aa",á:"aa",e:"ee",é:"ee",i:"ih",í:"ih",y:"ih",o:"oh",ó:"oh",u:"ou",ú:"ou"},Mu=(i,e,t)=>{let n=i.find(c=>c.q==e&&t>=c.t&&t<c.t+c.dur);if(!n)return null;let s=n.txt.toLowerCase().replace(/[^a-záéíóúñü ]/g,""),r=(t-n.t)/n.dur*s.length,a=s[Math.floor(r)],o=Mv(r%1*bv);return yu[a]?[yu[a],.25+.6*o]:null};var{sin:Le,cos:Mn,PI:pt,abs:xi,max:Pn,min:pr,floor:$l}=Math,en=pt/180,Ts=960,qa=3.2,bu={baston:i=>{let e=i*4.6,t=n=>{let s=e+n*pt;return[Le(s)*19+3,Le(s)*19-3-24*Pn(0,Mn(s+.4))]};return{to:13+Le(e*2)*1.2,b:[24-Le(e)*13,40-Le(e)*12,Le(e)*17-8,Le(e)*17+6],p:[...t(0),...t(1)],sa:xi(Le(e))*1.5}},mira_abajo:i=>({to:20+Le(i*1.6)*.8,b:[22,38,-4,10],p:[6,-2,-7,-11],ch:Le(i*1.6)*.5}),pisar:i=>({to:17,b:[26,40,-22,-6],p:[20+Le(pr(i,1.2)/1.2*pt)*16,8-Le(pr(i,1.2)/1.2*pt)*26,-9,-13]}),alumbra:i=>({to:7+Le(i*1.5),b:[80,96,-10,8],p:[12,4,-12,-17],ch:Le(i*1.8)*.6}),quieto:i=>({to:Le(i*1.8)*1.5,b:[6,14,-6,-2],p:[4,2,-4,-6],ch:Le(i*1.8)*.8}),caminar:i=>{let e=i*6.4,t=n=>{let s=e+n*pt;return[Le(s)*28,Le(s)*28-8-30*Pn(0,Mn(s+.4))]};return{to:5,b:[-Le(e)*30,-Le(e)*30+22,Le(e)*30,Le(e)*30+22],p:[...t(0),...t(1)],sa:xi(Le(e))*3}},pasito:i=>{let e=i*7.5,t=n=>{let s=e+n*pt;return[Le(s)*40,Le(s)*40-12-50*Pn(0,Mn(s+.4))]};return{to:-6+Le(e*2)*5,b:[-Le(e)*55,-Le(e)*55+50,Le(e)*55,Le(e)*55+50],p:[...t(0),...t(1)],sa:xi(Le(e))*13,es:1+Le(e*2)*.06}},correr:i=>{let e=i*11,t=n=>{let s=e+n*pt;return[Le(s)*56+12,Le(s)*56+12-16-92*Pn(0,Mn(s+.35))]};return{to:17,b:[-Le(e)*62,-Le(e)*62+88,Le(e)*62,Le(e)*62+88],p:[...t(0),...t(1)],sa:xi(Le(e))*11}},asustado:i=>({to:-9+Le(i*34)*1.2,b:[62,158,38,150],p:[13,-4,-15,-22],ch:Le(i*30)*.8}),hablar:i=>({to:Le(i*2)*2,b:[48+Le(i*5)*16,112+Le(i*6.4)*24,-12,24+Le(i*3)*8],p:[6,2,-6,-8]}),senalar:i=>({to:5,b:[88+Le(i*9)*2,90,-16,6],p:[13,4,-13,-16]}),saludo:i=>({to:-4,b:[112+Le(i*9)*10,142+Le(i*9)*26,-20,30],p:[8,2,-8,-10]}),celebrar:i=>{let e=xi(Le(i*6.5));return{to:0,b:[150+Le(i*13)*12,168,-150-Le(i*13)*12,-168],p:[10+e*24,-e*48,-10-e*18,-e*56-8],sa:e*30}},salto:i=>({to:22,b:[118,140,-70,-30],p:[78,20,-34,-72],sa:0}),rodillas:i=>({to:20,b:[28,40,10,24],p:[24,-92,10,-90],ch:Le(i*5)*1.5}),pelea:i=>{let e=$l(i*3.4)%3,t=Qt(i*3.4%1*3.2);return e==0?{to:16,b:[Be(40,91,t),Be(140,92,t),25,140],p:[34,-4,-28,-44]}:e==1?{to:20,b:[30,140,Be(20,90,t),Be(140,88,t)],p:[38,0,-30,-48]}:{to:-24*t,b:[-20,60,-50,-20],p:[Be(30,100,t),Be(-20,98,t),-6,-14]}}},ws=class{constructor(e,t){this.n=e,this.o=t,this.mats=[],this.pos=new F,this.cab=new F,this.c=document.createElement("canvas"),this.c.width=this.c.height=Ts,this.x=this.c.getContext("2d"),this.tx=new fi(this.c),this.tx.colorSpace=kt,this.tx.anisotropy=4;let n=new ft(qa,qa);n.translate(0,qa/2-.35,0),this.m=new ut({map:this.tx,transparent:!0,alphaTest:.04,side:2});let s=new Ge(n,this.m);s.castShadow=!0,s.customDepthMaterial=new Js({depthPacking:Ol,map:this.tx,alphaTest:.5,side:2}),s.frustumCulled=!1;let r=new _t;r.add(s),this.q=s,this.v={scene:r,update(){},springBoneManager:null},this.alto=t.alto||1.5}viento(){}lugar(e,t,n){if(!e.a)return{x:e.de[0],z:e.de[1],r:(e.giro||0)*en};let s=pr(1,t/(e.llega||n)),r=Be(e.de[1],e.a[1],s);return e.huellas?{x:Le(r*.33)*.34+Le(r*.11)*.5,z:r,r:0}:{x:Be(e.de[0],e.a[0],s),z:r,r:Math.atan2(e.a[0]-e.de[0],e.a[1]-e.de[1])}}pose(e,t,n,s,r,a){let o=this.o.mono=="fino"?t:$l(t*12)/12,c={accion:e.accion||"quieto",cara:e.cara||"normal",mira:e.mira||0,desde:0};(e.cambios||[]).filter(x=>x.t<=t).forEach(x=>{c={...c,...x,ant:x.accion?c.accion:c.ant,desde:x.accion?x.t:c.desde}});let h={to:0,b:[0,0,0,0],p:[0,0,0,0],sa:0,ch:0,es:1},f=e.fase||0,u=x=>({...h,...(bu[x]||bu.quieto)(o+f)}),p=u(c.accion);if(c.ant){let x=Qt((t-c.desde)/.22);if(x<1){let S=u(c.ant),E=(M,A)=>Array.isArray(M)?M.map((U,T)=>Be(U,A[T],x)):Be(M,A,x);for(let M in p)p[M]=E(S[M],p[M])}}let d=this.lugar(e,t,n),l=this.v.scene,m=r("camara",this),v=s(d.x,d.z)+(e.y||0);if(e.brinca){let x=Mt((t-e.brinca[0])/e.brinca[1]);v+=Le(x*pt)*(e.brinca[2]||1.2)}l.position.set(d.x,v,d.z);let g=Math.atan2(m.x-d.x,m.z-d.z);l.rotation.y=g,this.q.rotation.x=this.o.mono=="fino"?-Math.atan2(m.y-v-.7,Math.hypot(m.x-d.x,m.z-d.z))*.55:0;let _=Le(d.r-g);this.dir=e.dir||(xi(_)<.12?this.dir||1:Math.sign(_)),this.lat=e.a?Pn(.5,xi(_)):.75,this.pos.copy(l.position),this.cab.set(d.x,v+this.alto*.86,d.z),this.estado2=c,this.dibuja(p,c,o+f,a)}tinte(e){this.m.color.set(e)}dibuja(e,t,n,s){let r=this.x,a=this.o,o=this.dir,c=Ts/qa/100,h=this.lat;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,Ts,Ts),r.setTransform(c,0,0,c,Ts/2,Ts-.35*c*100),r.scale(o,1),r.lineCap=r.lineJoin="round";let f=a.mono,u=$l(n*6),p=(q,k=1)=>(ge(u*7+q)-.5)*k*(a.tiembla??.5),d=a.tinta||"#15121c",l=a.grosor||5.5,m=(q,k,W,D,O=D,K=0)=>{r.fillStyle=q,r.beginPath(),r.ellipse(k,W,Pn(.1,D),Pn(.1,O),K,0,7),r.fill()},v=(q,k,W)=>{r.strokeStyle=q,r.lineWidth=k,r.beginPath(),r.moveTo(...W[0]),W.length==3&&a.curvo?r.quadraticCurveTo(W[1][0]*1.25-(W[0][0]+W[2][0])*.125,W[1][1]*1.25-(W[0][1]+W[2][1])*.125,...W[2]):W.slice(1).forEach(D=>r.lineTo(...D)),r.stroke()},g=(q,k)=>{r.beginPath(),k(),r.closePath(),r.fillStyle=q,r.fill()},_=this.alto/1.5,x=(a.pierna||25)*_,S=(a.brazo||21)*_,E=(a.torso||38)*_,M=(a.cabeza||27)*_,A=(q,k,W)=>[q[0]+Le(k*en)*W*h,q[1]+Mn(k*en)*W],U=(q,k)=>Mn(q*en)*x+Mn(k*en)*x,T=-Pn(U(e.p[0],e.p[1]),U(e.p[2],e.p[3]))-e.sa*_-l*.5,y=[0,T];r.save(),e.es!=1&&r.scale(1/e.es,e.es);let B=[Le(e.to*en)*E*h,T-Mn(e.to*en)*E+e.ch],Y=[B[0]*.9,T+(B[1]-T)*.88],I=[B[0]+Le(e.to*en*.7)*M*.5*h+(e.ch||0)*.3,B[1]-M*.86],b=(q,k,W,D,O,K,$)=>{let oe=A(q,k,D),me=A(oe,W,D);return oe[0]+=p(k),K!=d&&v(d,O+l*.9,[q,oe,me]),v(K,O,[q,oe,me]),$?.(me,oe),me},N=(q,k=1)=>(W,D)=>{r.save(),r.translate(...W);let O=pr(.9,Pn(-.9,(W[0]-D[0])/x*.9));r.rotate(-O*.8),r.fillStyle=d,r.beginPath(),r.ellipse(4.5*k*_,-1,9.5*k*_,5.6*k*_,0,0,7),r.fill(),q!=d&&m(q,4.3*k*_,-1.2,7.4*k*_,3.7*k*_),r.restore()},V=(q,k)=>W=>{m(d,W[0],W[1],k+l*.42),m(q,W[0],W[1],k)},ie=s?s[1]:0,R=(q,k,W,D={})=>{let O=t.cara,K=W*.2*h,$=(n+ge(this.n.length)*3)%2.9<.1,oe=[(t.mira=="atras"?-1:typeof t.mira=="number"?t.mira:.5)*W*.07,O=="triste"?W*.05:0],me=O=="susto"||O=="miedo"?1.28:O=="rabia"?.82:1,z=W*(D.sep||.31),Se=W*(D.ew||.15),Me=W*(D.eh||.23)*me,xe=k-W*.04;[-1,1].forEach(Ne=>{let be=q+K+Ne*z*(.72+.28*h);if($||O=="feliz"&&!D.siempre){r.strokeStyle=d,r.lineWidth=l*.62,r.beginPath(),O=="feliz"?r.arc(be,xe+W*.05,Se*1.05,pt*1.12,pt*1.88):(r.moveTo(be-Se,xe),r.lineTo(be+Se,xe)),r.stroke();return}if(D.blanco)if(m(d,be,xe,Se*1.55+l*.25,Me*1.3+l*.25),m("#fff",be,xe,Se*1.55,Me*1.3),D.corte)r.fillStyle=d,r.beginPath(),r.ellipse(be+oe[0]*1.4,xe+oe[1]+Me*.15,Se*1,Me*.95,0,0,7),r.fill(),g("#fff",()=>{r.moveTo(be+oe[0]*1.4,xe+Me*.15),r.lineTo(be+oe[0]*1.4+Se*1.5,xe-Me*.75),r.lineTo(be+oe[0]*1.4+Se*1.6,xe-Me*.1)});else{let Q=O=="susto"?.55:1;m(d,be+oe[0]*1.5,xe+oe[1],Se*.72*Q,Me*.66*Q),m("#fff",be+oe[0]*1.5+Se*.22,xe+oe[1]-Me*.2,Se*.24*Q)}else m(D.ojo||d,be+oe[0],xe+oe[1],Se,Me),m("#fff",be+oe[0]+Se*.28,xe+oe[1]-Me*.36,Se*.34);let L={rabia:[.1,-.12],miedo:[-.08,.08],susto:[-.05,.17],triste:[-.09,0],normal:[0,.02],feliz:[0,.12]}[O]||[0,0],w=xe-Me*1.25-W*(.1+L[1]);D.cejas!==0&&(r.strokeStyle=D.ojo||d,r.lineWidth=l*.68,r.beginPath(),r.moveTo(be-Ne*Se*1.25,w+W*L[0]),r.lineTo(be+Ne*Se*1.25,w-W*L[0]),r.stroke())});let ye=q+K*1.2,Re=k+W*.46,Ue=ie>.05?ie:0;if(O=="feliz"&&!Ue)g(d,()=>{r.moveTo(ye-W*.26,Re-W*.08),r.quadraticCurveTo(ye,Re-W*.02,ye+W*.26,Re-W*.08),r.quadraticCurveTo(ye+W*.18,Re+W*.27,ye,Re+W*.27),r.quadraticCurveTo(ye-W*.18,Re+W*.27,ye-W*.26,Re-W*.08)}),m("#f0606c",ye,Re+W*.16,W*.12,W*.07);else if(Ue||O=="susto"||O=="miedo"){let Ne=W*(O=="susto"?.17:.15),be=W*(O=="susto"?.2:.07)+Ue*W*.15;m(d,ye,Re+be*.2,Ne+l*.1,be+l*.1),m("#c4303c",ye,Re+be*.55,Ne*.68,be*.5)}else r.strokeStyle=D.ojo||d,r.lineWidth=l*.68,r.beginPath(),O=="triste"||O=="rabia"?r.arc(ye,Re+W*.17,W*.16,pt*1.18,pt*1.82):r.arc(ye,Re-W*.1,W*.17,pt*.2,pt*.8),r.stroke();D.cachete&&[-1,1].forEach(Ne=>m("rgba(240,90,90,.35)",q+K+Ne*W*.52,k+W*.27,W*.13,W*.08)),(O=="susto"||O=="miedo")&&[[-.85,-.75],[-1.1,-.3]].forEach(([Ne,be],L)=>{let w=(n*2+L*.5)%1;m("#8fd8ff",q+Ne*W-w*10,k+be*W-w*8,W*.07*(1.3-w),W*.1*(1.3-w),.7)})},P=(q,k,W,D,O)=>{let K=[];for(let oe=0;oe<26;oe++)K.push(W+p(oe,1.1));let $=()=>{r.beginPath();for(let oe=0;oe<26;oe++){let me=oe/26*2*pt,z=(oe+1)/26*2*pt,Se=(me+z)/2,Me=K[oe],xe=K[(oe+1)%26],ye=(Me+xe)/2*1;oe||r.moveTo(q+Me*Mn(me),k+Me*Le(me)),r.quadraticCurveTo(q+Mn(Se)*ye*1.0073,k+Le(Se)*ye*1.0073,q+Mn(z)*xe,k+Le(z)*xe)}r.closePath()};$(),r.fillStyle=D,r.fill(),O&&(r.save(),r.clip(),r.fillStyle=O,r.beginPath(),r.arc(q,k,W*1.2,0,7),r.arc(q+W*.24,k-W*.2,W*1.02,0,7,!0),r.fill(),r.restore(),$()),r.strokeStyle=d,r.lineWidth=l,r.stroke()},X=(q,k,W,D)=>{for(let O=0;O<2;O++){r.strokeStyle=O?q:k,r.lineWidth=(O?6.5:7.5)*_,r.beginPath(),r.moveTo(...W);for(let K=1;K<10;K++)r.lineTo(W[0]-K*(D||8)*_,W[1]+Le(n*13-K*.8+O*.7)*K*1.15+K*(O?.2:1.1)*_);r.stroke()}v(q,9*_,[[W[0]-5*_,W[1]],[W[0]+6*_,W[1]+1]])};if(f=="fino"){let q=2.7*_,k="#0c0a10",W=a.bufanda||"#e01824",D=a.morral||"#2f6a74",O=a.morral2||"#22505a",K=(_e,Ee,ce)=>{r.strokeStyle=_e,r.lineWidth=Ee,r.beginPath(),r.moveTo(...ce[0]),r.bezierCurveTo(Be(ce[0][0],ce[1][0],.7),Be(ce[0][1],ce[1][1],.7),Be(ce[1][0],ce[2][0],.3),Be(ce[1][1],ce[2][1],.3),...ce[2]),r.stroke()},$=(_e,Ee)=>{let ce=A(y,_e,x),De=A(ce,Ee,x);K(k,q,[y,ce,De]),r.save(),r.translate(...De),r.rotate(-pr(.8,Pn(-.5,(De[0]-ce[0])/x*.7))),r.fillStyle=k,r.beginPath(),r.ellipse(4.6*_,-1.2*_,7.6*_,4.1*_,-.05,0,7),r.fill(),r.restore()},oe=(_e,Ee)=>{let ce=A(Y,_e,S),De=A(ce,Ee,S);return K(k,q,[Y,ce,De]),De},me=_e=>m(k,_e[0],_e[1],4.9*_,5.2*_),z=oe(e.b[2],e.b[3]);if(me(z),$(e.p[2],e.p[3]),D!="no"){r.save(),r.translate(Y[0]-10.5*_,Y[1]+11*_),r.rotate(e.to*en*.9+Le(n*9.2)*.025);let _e=(Ee,ce,De,G,j,ne)=>{r.beginPath(),r.roundRect(Ee*_,ce*_,De*_,G*_,j*_),r.fillStyle=ne,r.fill(),r.strokeStyle=k,r.lineWidth=1.9*_,r.stroke()};_e(-13,-13,25,34,10,D),_e(-17,2,10,16,5,O),_e(-11,-18,21,11,5.5,O),_e(-7,5,14,12,4,O),r.strokeStyle=k,r.lineWidth=1.4*_,r.beginPath(),r.moveTo(-5*_,-7*_),r.lineTo(-5*_,5*_),r.moveTo(6*_,-7*_),r.lineTo(6*_,5*_),r.stroke(),r.restore()}K(k,q*1.05,[y,[(y[0]+B[0])/2-2*_,(y[1]+B[1])/2],B]),$(e.p[0],e.p[1]),D!="no"&&v(W,3.6*_,[[B[0]-2*_,B[1]+3*_],[Y[0]-7*_,Y[1]+14*_]]);let Se=B[0]+Le(e.to*en*1.5)*M*.95*h+2*_,Me=B[1]-M*.9+xi(e.to)*.1*_;r.fillStyle="#fff",r.beginPath(),r.arc(Se,Me,M,0,7),r.fill(),r.strokeStyle=k,r.lineWidth=2.5*_,r.stroke();let xe=t.cara,ye=t.baja??(e.to>10?.34:.12),Re=Se+M*(.34*(t.frente?0:1)),Ue=Me+M*ye,Ne=typeof t.mira=="number"?t.mira*M*.05:0,be=n%3.3<.1,L=xe=="susto"?1.32:xe=="miedo"?1.12:1,w=M*.235;[-1,1].forEach(_e=>{let Ee=Re+_e*w+Ne;be||xe=="feliz"?(r.strokeStyle=k,r.lineWidth=1.5*_,r.beginPath(),r.arc(Ee,Ue+1.5*_,2.6*_,pt*1.1,pt*1.9),r.stroke()):(m(k,Ee,Ue,2.15*_*L,3.5*_*L),L>1.1&&m("#fff",Ee+.8*_,Ue-1.6*_*L,.9*_,1.1*_));let ce=Ue-(xe=="susto"?11.5:xe=="miedo"?10:xe=="rabia"?7:8.6)*_,De=xe=="rabia"?1.6:xe=="normal"||xe=="feliz"?0:-1.5;r.strokeStyle=k,r.lineWidth=1.35*_,r.beginPath(),r.moveTo(Ee-_e*3*_,ce+De*_),r.quadraticCurveTo(Ee,ce-1.6*_,Ee+_e*3*_,ce-De*_),r.stroke()});let Q=Re+Ne+.5*_,ue=Ue+M*.335;if(s&&s[1]>.05||xe=="susto"){let _e=(xe=="susto"?2.3:1)*_+(s?s[1]:0)*3.2*_;m(k,Q,ue,2.5*_,_e)}else r.strokeStyle=k,r.lineWidth=1.5*_,r.beginPath(),xe=="feliz"?r.arc(Q,ue-2*_,3.4*_,pt*.15,pt*.85):xe=="triste"||xe=="miedo"?r.arc(Q,ue+3*_,3*_,pt*1.2,pt*1.8):(r.moveTo(Q-3*_,ue-.6*_),r.quadraticCurveTo(Q,ue+.8*_,Q+3*_,ue+.3*_)),r.stroke();let le=B[0]+Le(e.to*en)*4*_,he=B[1]-1*_,Oe=Le(n*3.1)*3*_;r.fillStyle=W,r.strokeStyle="#5c0610",r.lineWidth=1.3*_,r.beginPath(),r.moveTo(le-13*_,he-7*_),r.quadraticCurveTo(le+2*_,he+5*_,le+15*_,he-3*_),r.quadraticCurveTo(le+16*_,he+4*_,le+10*_,he+6*_),r.quadraticCurveTo(le-4*_,he+9*_,le-14*_,he+1*_),r.closePath(),r.fill(),r.stroke(),r.beginPath(),r.moveTo(le-9*_,he+2*_),r.quadraticCurveTo(le-17*_,he+10*_+Oe*.5,le-21*_,he+20*_+Oe),r.lineTo(le-12*_,he+22*_+Oe),r.quadraticCurveTo(le-8*_,he+12*_,le-2*_,he+5*_),r.closePath(),r.fillStyle="#c4121e",r.fill(),r.stroke();let Te=oe(e.b[0],e.b[1]);if(a.baston!=0&&t.accion!="asustado"&&t.accion!="correr"){let _e=Le(n*4.6)*(t.accion=="baston"?9:0)*_,Ee=[Te[0]+2*_+_e*.6,-1*_],ce=[Te[0]+(Te[0]-Ee[0])*.45,Te[1]-22*_];r.strokeStyle="#2a140c",r.lineWidth=5.2*_,r.beginPath(),r.moveTo(...ce),r.lineTo(...Ee),r.stroke(),r.strokeStyle="#8a5232",r.lineWidth=3*_,r.beginPath(),r.moveTo(...ce),r.lineTo(...Ee),r.stroke()}me(Te)}else if(f=="palo"){let q=l*1.65;a.bufanda&&X(a.bufanda,a.bufanda2||"#9c1420",[B[0],B[1]+3]),b(Y,e.b[2],e.b[3],S,q,d),b(y,e.p[2],e.p[3],x,q,d,N(d,.75)),v(d,q*1.15,[y,B]),b(y,e.p[0],e.p[1],x,q,d,N(d,.75)),a.halo&&(r.globalCompositeOperation="destination-over",r.shadowColor=a.halo,r.globalCompositeOperation="source-over"),m(d,I[0],I[1],M+l*.3);let k=t.cara,W=I[1]-M*.02,D=k=="rabia"?.3:k=="susto"?-.25:0;[-1,1].forEach(O=>{let K=I[0]+M*.24*h+O*M*.34;g("#fff",()=>{r.ellipse(K,W,M*.17,M*(k=="susto"?.3:.23),0,0,7)}),g(d,()=>{r.rect(K-M*.3,W-M*.62+(D?0:M*.05),M*.6,M*.3)}),k=="rabia"&&g(d,()=>{r.moveTo(K-M*.3,W-M*.4),r.lineTo(K+M*.3,W-M*.4),r.lineTo(K+(O>0?M*.3:-M*.3),W-M*.2),r.lineTo(K+(O>0?-M*.3:M*.3),W+M*.02)})}),a.cinta&&v(a.cinta,5.5*_,[[I[0]-M*.98,I[1]-M*.45],[I[0]+M*.95,I[1]-M*.42]]),b(Y,e.b[0],e.b[1],S,q,d)}else if(f=="frijol"){let q=a.color,k=a.sombra,W=l*1.15;[2,0].forEach($=>b([y[0]+($?-9:9)*_,T-4],e.p[$],e.p[$+1],x*.8,W,d,N(d,.95))),b([Y[0]-E*.72,Y[1]+8*_],e.b[2],e.b[3],S,W,d,V(q,5*_)),r.save(),r.translate(...y),r.rotate(e.to*en*.8);let D=E*2.15,O=E*.78,K=()=>{r.beginPath(),r.moveTo(-O*.9,0),r.bezierCurveTo(-O*1.25,-D*.5,-O*1.05,-D,0,-D),r.bezierCurveTo(O*1.08,-D,O*1.2,-D*.5,O*.9,0),r.quadraticCurveTo(0,D*.13,-O*.9,0),r.closePath()};K(),r.fillStyle=q,r.fill(),r.save(),r.clip(),r.fillStyle=k,r.fillRect(-O*1.3,-D*1.1,O*.62,D*1.4),m("rgba(255,255,255,.5)",O*.45,-D*.86,O*.2,D*.05,.5),r.restore(),K(),r.strokeStyle=d,r.lineWidth=l,r.stroke(),a.hoja&&(v(d,l*.8,[[0,-D],[3,-D-13*_]]),g(d,()=>r.ellipse(13*_,-D-17*_,13*_,7.5*_,-.4+Le(n*9)*.15,0,7)),g("#5fcf5a",()=>r.ellipse(13*_,-D-17*_,10*_,5*_,-.4+Le(n*9)*.15,0,7))),R(0,-D*.63,O*1.05,{blanco:1,cachete:1,cejas:0,siempre:1,sep:.36,ew:.17,eh:.23}),r.restore(),b([Y[0]+E*.72,Y[1]+8*_],e.b[0],e.b[1],S,W,d,V(q,5*_))}else if(f=="manguera"){let q=l*1.25,k=V("#fff",8*_);b(Y,e.b[2],e.b[3],S*1.1,q,d,k),b(y,e.p[2],e.p[3],x,q,d,N("#d8d4cc",1.25)),b(y,e.p[0],e.p[1],x,q,d,N("#d8d4cc",1.25)),r.save(),r.translate(...y),r.rotate(e.to*en),m(d,0,-E*.45,E*.48,E*.62),g("#e8e4da",()=>{r.ellipse(0,-E*.12,E*.47,E*.36,0,0,pt),r.lineTo(-E*.47,-E*.3),r.lineTo(E*.47,-E*.3)}),r.strokeStyle=d,r.lineWidth=l*.8,r.stroke(),[-.2,.2].forEach(W=>m(d,W*E,-E*.12,2.6*_)),r.restore(),P(I[0],I[1],M,"#f4f0e6"),r.save(),r.translate(I[0]-M*.1,I[1]-M*.82),r.rotate(-.14+Le(n*12)*.05),Zl(r,d,-M*.74,-5*_,M*1.5,8*_,4*_),Zl(r,d,-M*.45,-27*_,M*.9,25*_,3*_),Zl(r,"#8a867c",-M*.45,-11*_,M*.9,5*_,0),r.restore(),R(I[0],I[1]+M*.06,M,{blanco:1,corte:1,cejas:0,siempre:1,sep:.27,ew:.17,eh:.3}),b(Y,e.b[0],e.b[1],S*1.1,q,d,k)}else{let q=f=="cuento",k=a.ropa,W=a.ropa2,D=l*1.5,O=a.pantalon||d,K=(q?8.5:7.5)*_;b(Y,e.b[2],e.b[3],S,K,W,V(a.piel||"#fff",4.6*_)),b(y,e.p[2],e.p[3],x,K,O,N(a.zapato||"#fff",.95)),b(y,e.p[0],e.p[1],x,K,O,N(a.zapato||"#fff",.95)),r.save(),r.translate(...y),r.rotate(e.to*en*.9);let $=E*(q?.52:.4),oe=()=>{r.beginPath(),r.moveTo(-$*(q?1.3:1.02),5*_),r.quadraticCurveTo(-$*1.05,-E*.6,-$*.66,-E*.98),r.lineTo($*.66,-E*.98),r.quadraticCurveTo($*1.05,-E*.6,$*(q?1.35:1.02),5*_),r.closePath()};if(oe(),r.fillStyle=k,r.fill(),r.save(),r.clip(),r.fillStyle=W,r.fillRect(-$*1.6,-E*1.1,$*.95,E*1.4),q?[.25,.55].forEach(me=>m(d,$*.35,-E*me,2*_)):(r.fillStyle="rgba(255,255,255,.9)",r.fillRect(-$*1.5,-E*.45,$*3,5*_)),r.restore(),oe(),r.strokeStyle=d,r.lineWidth=l,r.stroke(),r.restore(),q)m(d,I[0]-M*.12,I[1]-M*.02,M*1.2+l*.5,M*1.17+l*.5),m(k,I[0]-M*.12,I[1]-M*.02,M*1.2,M*1.17),g(W,()=>{r.arc(I[0]-M*.12,I[1],M*1.18,pt*.55,pt*1.25),r.quadraticCurveTo(I[0]-M*.6,I[1],I[0]-M*.3,I[1]+M*1.1)}),P(I[0]+M*.14*h,I[1]+M*.07,M*.87,a.piel||"#ffe3cc","rgba(200,90,60,.16)"),g(a.pelo||"#4a2c20",()=>{r.moveTo(I[0]-M*.6,I[1]-M*.25),r.quadraticCurveTo(I[0]-M*.1,I[1]-M*.95,I[0]+M*.85,I[1]-M*.32),r.quadraticCurveTo(I[0]+M*.5,I[1]-M*.42,I[0]+M*.38,I[1]-M*.2),r.quadraticCurveTo(I[0]+M*.2,I[1]-M*.5,I[0]+M*.02,I[1]-M*.22),r.quadraticCurveTo(I[0]-M*.2,I[1]-M*.5,I[0]-M*.6,I[1]-M*.25)}),R(I[0]+M*.1*h,I[1]+M*.12,M*.84,{cachete:1});else{if(P(I[0],I[1],M,a.piel||"#fffdf8","rgba(70,60,120,.13)"),a.pelo){r.fillStyle=a.pelo,r.strokeStyle=d,r.lineWidth=l*.8,r.beginPath();let me=(z,Se)=>[I[0]+z*M,I[1]+Se*M];if(a.coleta){let z=Le(n*11)*.12;r.moveTo(...me(-.75,-.55)),r.quadraticCurveTo(...me(-1.7,-.75+z),...me(-1.95,.15+z*2)),r.quadraticCurveTo(...me(-1.35,.05+z),...me(-.95,-.1)),r.closePath(),r.fill(),r.stroke(),r.beginPath()}r.moveTo(...me(-1.03,.05)),[[-1.12,-.5],[-.82,-.62],[-.86,-1.12],[-.42,-.98],[-.2,-1.36],[.16,-1.04],[.55,-1.26],[.62,-.9],[1.02,-.72],[.94,-.32],[.6,-.56],[.36,-.3],[.1,-.6],[-.25,-.32],[-.5,-.55],[-.72,-.1]].forEach(z=>r.lineTo(...me(...z))),r.closePath(),r.fill(),r.stroke()}R(I[0],I[1]+M*.08,M,{cachete:a.cachete})}b(Y,e.b[0],e.b[1],S,K,k,V(a.piel||"#fff",4.6*_))}r.restore(),this.tx.needsUpdate=!0}};function Zl(i,e,t,n,s,r,a){i.fillStyle=e,i.beginPath(),i.roundRect(t,n,s,r,a),i.fill()}var Su={uniforms:{tDiffuse:{value:null},modo:{value:0},T:{value:0},px:{value:new ve(1/1080,1/1920)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform int modo;uniform float T;uniform vec2 px;varying vec2 v;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1)*.27+n(p*4.3)*.15+n(p*9.)*.08;}vec3 s(vec2 u){return texture2D(tDiffuse,u).rgb;}float l(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 kuw(vec2 u,float r){vec3 mj=vec3(0);float mv=9.;for(int q=0;q<4;q++){vec2 d=vec2(q==0||q==2?-1.:1.,q<2?-1.:1.);vec3 a=vec3(0),b=vec3(0);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 c=s(u+d*vec2(float(i),float(j))*px*r);a+=c;b+=c*c;}a/=16.;b=abs(b/16.-a*a);float w=b.r+b.g+b.b;if(w<mv){mv=w;mj=a;}}return mj;}
float borde(vec2 u,float r){float a=l(s(u+vec2(-r,-r)*px)),b=l(s(u+vec2(r,-r)*px)),c=l(s(u+vec2(-r,r)*px)),d=l(s(u+vec2(r,r)*px));return length(vec2(a-d,b-c));}
void main(){vec2 P=v/px;vec3 c=s(v);if(modo==1){vec2 u=v+(vec2(fb(P*.018),fb(P*.018+9.))-.5)*px*13.;c=kuw(u,2.6);float g=fb(P*.006+3.);c=mix(vec3(l(c)),c,1.12);c=mix(c,vec3(1.,.985,.95),.10+.20*smoothstep(.45,.75,g));c*=1.-.22*smoothstep(.06,.3,borde(u,2.5));c*=.92+.15*fb(P*.33);vec2 b=abs(v-.5)*2.;float m=max(b.x*.93,b.y*.965)+(fb(P*.012)-.5)*.09;c=mix(c,vec3(.985,.965,.92)*(.95+.07*fb(P*.33)),smoothstep(.90,.935,m));}
else if(modo==2){c=vec3(l(c));c=(c-.5)*1.3+.53;c=mix(c,c*c*(3.-2.*c),.4);float f=floor(T*12.);c+=(h(P*.5+f)-.5)*.13;c*=.97+.04*h(vec2(f,3.));float x=h(vec2(f,1.))*1080.;c+=.10*step(abs(P.x-x),.9)*step(.55,h(vec2(f,8.)));c*=1.-1.5*pow(length((v-.5)*vec2(.95,.9)),3.2);c*=vec3(1.03,.985,.89);}
else if(modo==3){c=pow(kuw(v,1.9),vec3(.66))*1.08;float y=l(c);vec3 q=floor(c*5.+.5)/5.;q=mix(vec3(l(q)),q,1.45);mat2 r=mat2(.8,-.6,.6,.8);vec2 g=fract(r*P/11.)-.5;float d=smoothstep(.06,-.06,length(g)-(.62-y*.95)*.62);q=mix(q,q*.56,d*.8);q=mix(q,vec3(.07,.05,.12),smoothstep(.16,.32,borde(v,2.)));c=q*1.06;}
else if(modo==4){vec3 k=kuw(v,1.7);float y=l(k);float ro=smoothstep(.55,.72,(c.r-max(c.g,c.b))/max(c.r,.02))*smoothstep(.2,.35,c.r);mat2 r=mat2(.7071,-.7071,.7071,.7071);vec2 g=fract(r*P/9.)-.5;float t1=smoothstep(.05,-.05,length(g)-(.70-y)*.78);float b=y>.60?1.:mix(1.,.08,t1);b=y<.17?.05:b;b=min(b,1.-smoothstep(.13,.27,borde(v,1.8)));c=mix(vec3(b)*vec3(1.,.99,.965),vec3(.88,.08,.11)*(.55+.6*y*1.6),ro);}
gl_FragColor=vec4(c,1.);}`};var{sin:qe,cos:$t,PI:qt,abs:yi,max:Ut,min:cn,hypot:Es}=Math,Xa=Math.abs,Nt=qt/180,Pt=1400,Sv=3.2,We="#0b0910",Ya=(i,e)=>{let t=parseInt(i.slice(1),16);return"#"+[t>>16,t>>8&255,t&255].map(n=>Math.round(cn(255,n*e+(e>1?18:0))).toString(16).padStart(2,"0")).join("")},Kl=class{constructor(e,t){this.n=e,this.l=t,this.p=null}paso(e,t,n,s,r,a){let o=this.n;if(!this.p||!n){this.p=[];for(let h=0;h<=o;h++)this.p.push([e[0]+qe(t)*h*this.l,e[1]+$t(t)*h*this.l,0,0]);return}let c=cn(n,.05)/2;for(let h=0;h<2;h++){for(let f=1;f<=o;f++){let u=this.p[f],p=f/o;u[2]+=s*p*1.1*c,u[3]+=(430+r*p)*c;let d=e[0]+qe(t)*f*this.l,l=e[1]+$t(t)*f*this.l,m=a*(1-p*.8);u[2]+=(d-u[0])*m*c,u[3]+=(l-u[1])*m*c;let v=Math.exp(-4.2*c);u[2]*=v,u[3]*=v,u[4]=u[0],u[5]=u[1],u[0]+=u[2]*c,u[1]+=u[3]*c}this.p[0][0]=e[0],this.p[0][1]=e[1];for(let f=0;f<4;f++)for(let u=1;u<=o;u++){let p=this.p[u-1],d=this.p[u],l=d[0]-p[0],m=d[1]-p[1],v=Es(l,m)||1,g=(v-this.l)/v;u==1?(d[0]-=l*g,d[1]-=m*g):(d[0]-=l*g*.6,d[1]-=m*g*.6,p[0]+=l*g*.4,p[1]+=m*g*.4)}this.p[0][0]=e[0],this.p[0][1]=e[1];for(let f=1;f<=o;f++){let u=this.p[f];u[2]=(u[0]-u[4])/c,u[3]=(u[1]-u[5])/c}}}},jl=class{constructor(e){this.n=e,this.p=null}paso(e,t,n,s){if(!this.p||!t){this.p=e.map(a=>[...a,0,0]);return}let r=cn(t,.05)/2;for(let a=0;a<2;a++)this.p.forEach((o,c)=>{let h=n*(.75+.35*qe(s*5.2-c*.75)+.2*qe(s*9.1+c*1.7));o[2]+=((e[c][0]-o[0])*120+h)*r,o[3]+=((e[c][1]-o[1])*150-yi(h)*.16)*r;let f=Math.exp(-9*r);o[2]*=f,o[3]*=f,o[0]+=o[2]*r,o[1]+=o[3]*r});for(let a=1;a<this.p.length-1;a++){let o=this.p[a-1],c=this.p[a],h=this.p[a+1];c[0]=Be(c[0],(o[0]+h[0])/2,.06)}}},Jl={normal:{p:.44,al:8,fl:.965,in:4,br:24,ba:1,re:1,ap:.61},cansado:{p:.31,al:3.5,fl:.945,in:15,br:11,ba:1.7,re:.7,ap:.68,cab:9},sigilo:{p:.36,al:17,fl:.86,in:15,br:9,ba:.5,re:.5,ap:.66,manos:1},apurado:{p:.56,al:10,fl:.955,in:10,br:40,ba:.8,re:1.3,ap:.56,codo:38},alegre:{p:.42,al:13,fl:.96,in:-2,br:38,ba:1.5,re:3.4,ap:.56},orgulloso:{p:.48,al:9,fl:.975,in:-6,br:28,ba:1.9,re:1.1,ap:.6},cojo:{p:.32,al:5,fl:.95,in:8,br:14,ba:2.6,re:1.6,ap:.64,cojo:1},correr:{p:.8,al:25,fl:.9,in:17,br:46,ba:.7,re:3.2,ap:.36,codo:82,corre:1}},mr=class extends ws{recorrido(e,t,n){let s=0,r=this.lugar(e,0,n),a=Ut(1,Math.ceil(t*20));for(let o=1;o<=a;o++){let c=this.lugar(e,t*o/a,n);s+=Es(c.x-r.x,c.z-r.z),r=c}return s}anda(e,t,n,s,r){let a=this.d;if(!a.a&&!a.ruta)return null;let o=this.t0,c=this.lugar(a,Ut(0,o-.13),this.dur),h=this.lugar(a,o+.13,this.dur),f=Es(h.x-c.x,h.z-c.z)/(cn(.13,o)+.13),u=Qt(Mt(f/.5)),p=Jl[t.andar||a.andar]&&t.accion!="correr"?Jl[t.andar||a.andar]:Jl[t.accion=="correr"?"correr":"normal"],d=this.cam,l=this.lugar(a,o,this.dur),m=f>.08?Math.atan2(h.x-c.x,h.z-c.z)-Math.atan2(d.x-l.x,d.z-l.z):a.frente?0:.86*(this.sg||1);if(m=Math.atan2(qe(m),$t(m)),f>.08&&Xa(qe(m))>.45&&(this.sg=Math.sign(qe(m))),this.yaw===void 0||!this.dt)this.yaw=m;else{let V=m-this.yaw;V=Math.atan2(qe(V),$t(V)),this.yaw+=V*(1-Math.exp(-9*this.dt))}let v=Xa(qe(this.yaw)),g=$t(this.yaw),_=s,x=p.p*100*_*.98,S=this.recorrido(a,o,this.dur)/(2*p.p*_)+(a.fase||0),E=2*r,M=[0,1].map(V=>{let ie=((S+V*.5)%1+1)%1,R=x*2*p.ap/2,P=p.cojo&&V?1:0,X,q=0,k=0;if(ie<p.ap){let D=ie/p.ap;X=Be(R,-R,D),k=D<.16?-.34*(1-D/.16)*(p.corre?.3:1):D>.62?Qt((D-.62)/.38)*(p.corre?.9:.66):0,q=D>.62?qe(k)*9*s:0}else{let D=(ie-p.ap)/(1-p.ap),O=Qt(D);X=Be(-R,R,O);let K=p.al*(P?.35:1);q=qe(D*qt)*K*s+(1-O)*qe(p.corre?.9:.66)*9*s*(1-D),k=Be(p.corre?1.25:.66,-.34,Qt(D*1.1)),p.corre&&(q+=qe(cn(1,D*1.5)*qt)*9*s)}let W=(V?-3.5:3.5)*s;return{x:Be(W,X,u),y:q*u,g:k*u,i:V,coj:P}}),A=(S%1+1)%1,U=$t(4*qt*(A-(p.corre?.68:.3)))*1.15*p.re*s,T=p.cojo?Ut(0,$t(2*qt*(A-.55)))*3.4*s:0,y=-(E*Be(.985,p.fl,u)+(U-T)*u)-2*s,B=-qe(2*qt*(A+.02))*1.9*p.ba*s*Xa(g)*u,Y=5.8*s,I=(V,ie,R)=>[V*v+R*Xa(g),ie+V*g*.17],b=M.map(V=>{let ie=(V.i?-1:1)*Y*(1-.08*u),R=-2*s-V.y,P=V.x,X=R-y,q=Es(P,X),k=E*.999,W=V.x,D=R;if(q>k){let xe=Math.sqrt(Ut(0,k*k-P*P));D=y+xe,X=xe,q=k}let O=Math.acos(Mt(q/E))*(V.coj?.35:1),K=Math.atan2(P,X),$=qe(K+O)*r,oe=y+$t(K+O)*r,me=B*.9,z=I(0,y,ie*.55+me),Se=I($,oe,ie*.9+me*.5),Me=I(W,D,ie);return{H:z,K:Se,T:Me,g:V.g,f:W,al:V.y,i:V.i}}),N=qe(2*qt*(A+.14));return this.yaw_=this.yaw,{am:u,A:p,hy:y,bal:B,sx:v,cz:g,R:b,os:N,to:p.in,detras:g<-.35,br:p.br,ch:(p.cab||0)*u}}constructor(e,t){super(e,{...t,mono:"fino"}),this.c.width=this.c.height=Pt,this.b=document.createElement("canvas"),this.b.width=this.b.height=Pt,this.bx=this.b.getContext("2d"),this.pelo=[...Array(11)].map((n,s)=>new Kl(8,1)),this.orla=new jl(11),this.mp=[0,0]}lugar(e,t,n){let s=e.ruta,r;if(s){let a=0;for(;a<s.length-2&&t>=s[a+1][0];)a++;let o=s[a],c=s[a+1],h=Mt((t-o[0])/(c[0]-o[0]));r={x:Be(o[1],c[1],h),z:Be(o[2],c[2],h),r:0,v:yi(c[2]-o[2])/(c[0]-o[0])*(h>0&&h<1)}}else r=super.lugar(e,t,n);return e.camino&&(r.x+=qe(r.z*.11)*1.2),r}pose(e,t,n,s,r,a,o){o||(this.yaw=void 0,this.sg=e.dir||1),this.dt=o,this.d=e,this.t0=t,this.dur=n,this.cam=r("camara",this);let c=this.lugar(e,t,n),h=this.lugar(e,t+.05,n);this.vel=Es(h.x-c.x,h.z-c.z)*20,super.pose(e,t,n,s,r,a);let f=e.desvanece;this.m.opacity=f?1-Qt((t-f[0])/f[1])*(f[2]??1):1}dibuja(e,t,n,s){let r=this.dir,a=this.x,o=this.o,c=o.pelo?[o.pelo,Ya(o.pelo,1.9),Ya(o.pelo,1.35)]:["#1a1324","#43396a","#2a2240"],h=o.vestido||"#eef1fb",f=o.cinta?[o.cinta,Ya(o.cinta,.75),Ya(o.cinta,1.3)]:["#9c2238","#7c182c","#c8405a"],u=Pt/Sv/100,p=this.lat,d=o.pro=="chica",l=this.alto/1.5,m=(d?25.5:27)*l,v=25*l,g=21*l,_=(d?33:35)*l,x=this.dt,S=this.d.viento??.6,E=this.anda(e,t,n,l,v),M=E?E.sx:p;E&&(this.d.dir||(r=this.dir=this.sg),e={...e,to:Be(e.to,E.to,E.am),ch:E.am>.3?0:e.ch}),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.globalAlpha=1,a.clearRect(0,0,Pt,Pt),a.setTransform(u,0,0,u,Pt/2,Pt-.35*u*100),a.scale(r,1),a.lineCap=a.lineJoin="round";let A=(G,j,ne,se,pe=se,Ae=0)=>{a.fillStyle=G,a.beginPath(),a.ellipse(j,ne,Ut(.1,se),Ut(.1,pe),Ae,0,7),a.fill()},U=(G,j,ne,se)=>{a.beginPath(),j(),G&&(a.fillStyle=G,a.fill()),ne&&(a.strokeStyle=ne,a.lineWidth=se,a.stroke())},T=(G,j,...ne)=>{a.strokeStyle=G,a.lineWidth=j,a.beginPath(),a.moveTo(...ne[0]),ne.length==3?a.quadraticCurveTo(...ne[1],...ne[2]):ne.slice(1).forEach(se=>a.lineTo(...se)),a.stroke()},y=(G,j,ne)=>[G[0]+qe(j*Nt)*ne*p,G[1]+$t(j*Nt)*ne],B=(G,j)=>$t(G*Nt)*v+$t(j*Nt)*v,Y=E?E.hy:-Ut(B(e.p[0],e.p[1]),B(e.p[2],e.p[3]))-e.sa*l-2*l,I=[E?E.bal:0,Y],b=[I[0]*.55+qe(e.to*Nt)*_*M,Y-$t(e.to*Nt)*_+e.ch+(E?qe(e.to*Nt)*_*E.cz*.12:0)],N=[b[0]*.93,b[1]+4.5*l],V=((t.inclina||0)+(E?E.ch*M+E.bal/l*.8:0))*Nt,ie=E&&E.detras,R=[b[0]+qe(e.to*Nt*1.4)*m*.9*M+1.5*l*M+qe(V)*m*.5,b[1]-m*.9+yi(e.to)*.1*l],P=[...e.b],X=t.accion=="correr",q=t.accion=="caminar"||t.accion=="baston";if(o.farol&&!t.suelta){let G=qe(n*(X?11:4.6));P[0]=X?74+G*9:t.accion=="alumbra"?84:44+G*4,P[1]=X?104+G*6:t.accion=="alumbra"?98:80+G*4}d&&!X&&!q&&t.accion!="senalar"&&t.accion!="asustado"&&(P=[16,64,20,70]);let k=E&&E.am>.25&&E.sx<.55;if(E&&E.am>.25&&!["senalar","asustado","alumbra"].includes(t.accion)){let G=E.os*E.br,j=E.A.codo||14;if(E.A.manos)P[2]=62+G*.4,P[3]=118+G*.4,(!o.farol||t.suelta)&&(P[0]=74-G*.4,P[1]=126-G*.4);else{let ne=[-G,-G+j+Ut(0,-G)*.5],se=[G,G+j+Ut(0,G)*.5];(!o.farol||t.suelta)&&(P[0]=ne[0],P[1]=ne[1]),P[2]=se[0],P[3]=se[1]}}let W=-(S*(190+70*qe(n*1.3)+55*qe(n*3.1))*r*(this.d.sopla||1)+this.vel*62*p),D=()=>{A(We,3.6*l,-1*l,6.3*l,3.1*l),A("#5a1c28",3.6*l,-1.5*l,4.9*l,2*l),T("#f4f6ff",1.1*l,[-.6*l,-4.6*l],[2.6*l,-4.4*l])},O=()=>{U("#2c211c",()=>{a.moveTo(-3.4*l,-11*l),a.lineTo(3*l,-11*l),a.lineTo(3.4*l,-4.5*l),a.quadraticCurveTo(12*l,-4.6*l,12.2*l,1.8*l),a.lineTo(-3.9*l,1.8*l),a.closePath()},We,1.5*l),T("#6b5040",1.1*l,[-1.6*l,-9*l],[-1.5*l,-3*l]),T("#0b0910",1.6*l,[-3.8*l,1.2*l],[12*l,1.2*l])},K=(G,j,ne)=>{let se=y([I[0]+(ne?-1.5:1.5)*l,I[1]],G,v),pe=y(se,j,v);return T(We,(d?2.5:2.9)*l,[I[0]+(ne?-1.5:1.5)*l,I[1]],[(se[0]*2+(I[0]+pe[0])/2)/3*1,se[1]],pe),a.save(),a.translate(...pe),a.rotate(-cn(.8,Ut(-.5,(pe[0]-se[0])/v*.7))),d?D():O(),a.restore(),pe},$=G=>{oe(We,(d?2.5:2.9)*l,G),a.save(),a.translate(...G.T);let j=E.sx<.5,ne=1+G.f*E.cz/l*.0022;if(!j)a.scale(Ut(.72,E.sx),1),a.translate(3*l,0),a.rotate(G.g),a.translate(-3*l,0),d?D():O();else{a.scale(ne,ne);let se=Mt(G.g)*3.2*l*Math.sign(E.cz);d?(U("#5a1c28",()=>a.ellipse(0,-1.6*l-se*.2,3.7*l,3.3*l,0,0,7),We,1.3*l),E.cz>0&&T("#f4f6ff",1*l,[-2.2*l,-4*l],[2.2*l,-4*l])):(U("#2c211c",()=>a.roundRect(-3.7*l,-11*l,7.4*l,9.5*l,1.6*l),We,1.5*l),U("#2c211c",()=>a.ellipse(0,-1.5*l+Ut(0,se)*.1,4.9*l,3.5*l,0,0,7),We,1.5*l),E.cz>0&&T("#6b5040",1*l,[-1.9*l,-7.6*l],[1.9*l,-7.6*l]),T(We,1.5*l,[-4.4*l,.8*l],[4.4*l,.8*l]))}return a.restore(),G.T},oe=(G,j,ne)=>{a.strokeStyle=G,a.lineWidth=j,a.beginPath(),a.moveTo(...ne.H);{let se=pe=>{let Ae=Es(pe[0]-ne.K[0],pe[1]-ne.K[1])||1,Ce=cn(6*l,Ae*.45)/Ae;return[ne.K[0]+(pe[0]-ne.K[0])*Ce,ne.K[1]+(pe[1]-ne.K[1])*Ce]};a.lineTo(...se(ne.H)),a.quadraticCurveTo(...ne.K,...se(ne.T))}a.lineTo(...ne.T),a.stroke()},me=(G,j,ne,se=0)=>{let pe=y(ne,G,g),Ae=y(pe,j,g);if(k&&se){let Ce=qe(G*Nt)*E.sx,H=qe(j*Nt)*E.sx,fe=se*(.2+.05*E.A.ba);pe=[ne[0]+(Ce+fe)*g,ne[1]+$t(G*Nt)*g+qe(G*Nt)*E.cz*g*.16],Ae=[pe[0]+(H+fe*.3)*g,pe[1]+$t(j*Nt)*g*.96+qe(j*Nt)*E.cz*g*.2]}return T(We,(d?2.3:2.7)*l,ne,pe,Ae),Ae},z=(G,j=4.6)=>{A(We,G[0],G[1],j*l,(j+.2)*l),T(We,1.7*l,[G[0]+2*l,G[1]],[G[0]+(j+1.6)*l,G[1]+1.6*l])},Se=this.pelo,Me=[];if(d){for(let j=0;j<11;j++){let ne=j/10,se=Be(196,352,ne)*Nt,pe=[R[0]+$t(se)*m*.97-qe(V)*2,R[1]+qe(se)*m*.55-m*.05];Me.push(pe),Se[j].l=(9.4+j%3*.45+qe(ne*qt)*1.2)*l*(t.flota?1.05:1),Se[j].paso(pe,Be(-.16,.1,ne)+(t.flota?qe(n*1.3+j*.8)*.5*1+(ne-.5)*1.7:0),x,W*(1.5+.5*qe(n*4+j*.9)),t.flota?-640:0,t.flota?46:14)}let G=()=>{a.moveTo(R[0]-m*1.13,R[1]+m*.1),a.bezierCurveTo(R[0]-m*1.22,R[1]-m*1.45,R[0]+m*1.16,R[1]-m*1.5,R[0]+m*1.1,R[1]+m*.02);let j=Se[10].p;for(let se=1;se<=8;se++)a.lineTo(j[se][0]+2*l,j[se][1]);for(let se=9;se>=0;se--){let pe=Se[se+1].p[8],Ae=Se[se].p[8];a.quadraticCurveTo((pe[0]+Ae[0])/2,(pe[1]+Ae[1])/2-5*l,Ae[0],Ae[1])}let ne=Se[0].p;for(let se=7;se>=1;se--)a.lineTo(ne[se][0]-2*l,ne[se][1]);a.closePath()};U(c[0],G,We,2*l),a.save(),a.beginPath(),G(),a.clip(),Se.forEach((j,ne)=>{a.strokeStyle=ne%3==1?c[1]:ne%3?c[2]:"#0d0914",a.lineWidth=(ne%3==1?2:2.8)*l,a.beginPath(),a.moveTo(...j.p[0]);for(let se=1;se<8;se++)a.quadraticCurveTo(j.p[se][0],j.p[se][1],(j.p[se][0]+j.p[se+1][0])/2,(j.p[se][1]+j.p[se+1][1])/2);a.stroke()}),a.restore()}let xe=[N[0]-(d?4:7)*l,N[1]+2*l],ye=me(P[2],P[3],xe,-1);z(ye,d?3.5:4.6);let Re;E?((E.sx<.5&&E.R[0].f*E.cz<E.R[1].f*E.cz?[0,1]:[1,0]).forEach(j=>$(E.R[j])),Re=[E.R[0].K[0],E.R[1].K[0]]):(K(e.p[2],e.p[3],1),K(e.p[0],e.p[1],0),Re=[y(I,e.p[0],v)[0],y(I,e.p[2],v)[0]]);let Ue=cn(Re[0],Re[1]),Ne=Ut(Re[0],Re[1]);T(We,2.8*l,I,b);let be=d?null:me(P[0],P[1],[N[0]+7*l,N[1]+3*l],1);if(d){let G=[Be(b[0],I[0],.55),Be(b[1],I[1],.55)],j=33*l,ne=17*l,se=[];for(let J=0;J<11;J++){let de=J/5-1,Pe=de<0?cn(-ne,Ue-G[0]-5*l):Ut(ne,Ne-G[0]+5*l);se.push([G[0]+yi(Pe)*de,G[1]+j*(1-.05*de*de)+(J%2?1.2:-1.2)*l])}this.orla.paso(se,x,Ut(-1400,cn(1400,W*9)),n);let pe=this.orla.p,Ae=()=>{a.moveTo(G[0]-6.2*l,G[1]),a.quadraticCurveTo(G[0]-12*l,G[1]+j*.4,pe[0][0],pe[0][1]);for(let J=0;J<10;J++)a.quadraticCurveTo((pe[J][0]+pe[J+1][0])/2,(pe[J][1]+pe[J+1][1])/2+3.4*l,pe[J+1][0],pe[J+1][1]);a.quadraticCurveTo(G[0]+12*l,G[1]+j*.4,G[0]+6.2*l,G[1]),a.closePath()};U("#aab4dc",()=>{pe.forEach((J,de)=>de?a.lineTo(J[0],J[1]+4*l):a.moveTo(J[0],J[1]+4*l)),a.lineTo(G[0],G[1]+j*.6),a.closePath()},We,1.4*l),U(h,Ae,We,2*l),a.save(),a.beginPath(),Ae(),a.clip();for(let J=1;J<10;J+=2)U(J%4==1?"rgba(120,134,190,.50)":"rgba(150,164,214,.38)",()=>{a.moveTo(Be(G[0]-5*l,G[0]+5*l,J/10),G[1]),a.quadraticCurveTo(Be(G[0],pe[J][0],.5)-2*l,G[1]+j*.5,pe[J][0]-3.2*l,pe[J][1]+6*l),a.lineTo(pe[J][0]+2.4*l,pe[J][1]+6*l),a.quadraticCurveTo(Be(G[0],pe[J][0],.5)+1*l,G[1]+j*.5,Be(G[0]-5*l,G[0]+5*l,J/10)+.6*l,G[1])});a.strokeStyle="#8c9ad0",a.lineWidth=1.1*l,a.beginPath(),pe.forEach((J,de)=>de?a.lineTo(J[0],J[1]-4.5*l):a.moveTo(J[0],J[1]-4.5*l)),a.stroke(),pe.forEach((J,de)=>{if(de<10){let Pe=pe[de+1];[.25,.75].forEach(Ve=>A("#aebae6",Be(J[0],Pe[0],Ve),Be(J[1],Pe[1],Ve)-1.4*l,1*l))}}),a.restore(),U(h,()=>{a.moveTo(b[0]-6*l,b[1]+1*l),a.quadraticCurveTo(b[0],b[1]+5*l,b[0]+6*l,b[1]+1*l),a.quadraticCurveTo(b[0]+9*l,b[1]+9*l,G[0]+6.6*l,G[1]+1*l),a.lineTo(G[0]-6.6*l,G[1]+1*l),a.quadraticCurveTo(b[0]-9*l,b[1]+9*l,b[0]-6*l,b[1]+1*l),a.closePath()},We,2*l),U("rgba(120,134,190,.42)",()=>{a.moveTo(b[0]-6*l,b[1]+1*l),a.lineTo(b[0]-1.5*l,b[1]+5*l),a.lineTo(G[0]-2.5*l,G[1]),a.lineTo(G[0]-6.6*l,G[1])}),[0,1,2].forEach(J=>A("#8c9ad0",Be(b[0],G[0],.3+J*.27)+1.2*l,Be(b[1],G[1],.38+J*.24),.9*l));let H=f[0],fe=qe(n*3.4)*3*l+W*.014;U(H,()=>{a.moveTo(G[0]-7*l,G[1]-2.2*l),a.quadraticCurveTo(G[0],G[1]+1*l,G[0]+7*l,G[1]-2.2*l),a.lineTo(G[0]+7*l,G[1]+1.9*l),a.quadraticCurveTo(G[0],G[1]+5*l,G[0]-7*l,G[1]+1.9*l),a.closePath()},We,1.3*l);let re=[G[0]-6*l,G[1]+1*l];U(f[1],()=>{a.moveTo(...re),a.quadraticCurveTo(re[0]-7*l+fe*.5,re[1]+10*l,re[0]-8*l+fe,re[1]+21*l),a.lineTo(re[0]-3*l+fe,re[1]+20*l),a.quadraticCurveTo(re[0]-1*l+fe*.4,re[1]+10*l,...re)},We,1.1*l),[[-6,-3],[-5,5]].forEach(J=>U(H,()=>{a.moveTo(...re),a.quadraticCurveTo(re[0]+J[0]*1.6*l,re[1]+(J[1]-4)*l,re[0]+J[0]*1.5*l,re[1]+J[1]*l),a.quadraticCurveTo(re[0]+J[0]*.8*l,re[1]+(J[1]+2)*l,...re)},We,1.1*l)),ye=me(P[0],P[1],[N[0]+5*l,N[1]+2*l],1),z(ye,3.5),U(h,()=>a.ellipse(N[0]+6*l,N[1]+3.6*l,3.2*l,4.4*l,-.35,0,7),We,1.3*l),U("rgba(120,134,190,.45)",()=>a.ellipse(N[0]+5.2*l,N[1]+4.8*l,1.9*l,2.8*l,-.35,0,7)),U("#fff",()=>{a.moveTo(b[0]-5*l,b[1]+.5*l),a.quadraticCurveTo(b[0]-5*l,b[1]+7*l,b[0]+.5*l,b[1]+4.5*l),a.quadraticCurveTo(b[0]+6*l,b[1]+7*l,b[0]+6*l,b[1]+.5*l),a.closePath()},We,1.3*l)}else{let G=_*1.28,j=21*l,ne=[],se=be?be[0]-b[0]:0;for(let J=0;J<11;J++){let de=J/5-1,Pe=de<0?cn(-j,Ue-b[0]-4*l):Ut(j,cn(Ne-b[0]+4*l,30*l),cn(se*.86,27*l)),Ve=Math.pow(1-yi(de),.75);ne.push([b[0]-qe(e.to*Nt)*G*.72*p+yi(Pe)*de,b[1]+G*(.66+.4*Ve)+(J%2?1:-1)*l])}this.orla.paso(ne,x,W*6.5,n);let pe=this.orla.p,Ae=J=>[b[0]+J*6.5*l,b[1]+1.5*l+(1-J*J)*3*l],Ce=(J,de)=>{let Pe=J/5-1,Ve=Ae(Pe),Qe=pe[J],lt=[b[0]+Pe*19*l,b[1]+(6.5+yi(Pe)*7)*l],Ke=1-de;return[Ke*Ke*Ve[0]+2*Ke*de*lt[0]+de*de*Qe[0],Ke*Ke*Ve[1]+2*Ke*de*lt[1]+de*de*Qe[1]]},H=(J,de)=>{for(let Pe=0;Pe<11;Pe++){let Ve=Ce(Pe,J);Pe?a.lineTo(...Ve):a.moveTo(...Ve)}for(let Pe=0;Pe<=6;Pe++)a.lineTo(...Ce(10,Be(J,de,Pe/6)));for(let Pe=10;Pe>0;Pe--){let Ve=Ce(Pe,de),Qe=Ce(Pe-1,de);a.quadraticCurveTo((Ve[0]+Qe[0])/2,(Ve[1]+Qe[1])/2+(de==1?2.2*l:0),...Qe)}for(let Pe=6;Pe>=0;Pe--)a.lineTo(...Ce(0,Be(J,de,Pe/6)));a.closePath()};a.strokeStyle="#cbbfae",a.lineWidth=1.25*l;for(let J=0;J<10;J++)for(let de=0;de<4;de++){let Pe=pe[J],Ve=pe[J+1],Qe=de/4,lt=Be(Pe[0],Ve[0],Qe),Ke=Be(Pe[1],Ve[1],Qe)+1.5*l;a.beginPath(),a.moveTo(lt,Ke),a.lineTo(lt+W*.006+(de%2-.5)*l,Ke+5.4*l),a.stroke()}let fe=o.ruana||["#7a6a5c","#57493f","#d9cdb8","#a33a2c"];U(fe[0],()=>H(0,1),We,2.1*l),a.save(),a.beginPath(),H(0,1),a.clip(),U(fe[2],()=>H(.66,.72)),U(fe[3],()=>H(.735,.815)),U(fe[2],()=>H(.83,.89));for(let J=1;J<10;J++){let de=Ce(J,.22),Pe=Ce(J,.62),Ve=Ce(J,1);U(J%2?"rgba(30,20,26,.30)":"rgba(255,240,220,.10)",()=>{a.moveTo(...de),a.quadraticCurveTo(Pe[0]-1.5*l,Pe[1],Ve[0]-3*l,Ve[1]+4*l),a.lineTo(Ve[0]+2*l,Ve[1]+4*l),a.quadraticCurveTo(Pe[0]+1.2*l,Pe[1],...de)})}U("rgba(24,16,30,.30)",()=>{a.moveTo(...Ce(0,0));for(let J=1;J<=5;J++)a.lineTo(...Ce(0,J/5));a.lineTo(...Ce(3,1)),a.quadraticCurveTo(...Ce(3,.5),...Ce(2,0)),a.closePath()});for(let J=0;J<70;J++){let de=ge(J)*9.99,Pe=Math.floor(de),Ve=.12+ge(J+5)*.85,Qe=Ce(Pe,Ve),lt=Ce(Pe+1,Ve);T("rgba(255,244,226,.16)",.7*l,[Be(Qe[0],lt[0],de%1),Be(Qe[1],lt[1],de%1)],[Be(Qe[0],lt[0],de%1)+2.4*l,Be(Qe[1],lt[1],de%1)+1*l])}a.restore(),ie||U(fe[1],()=>{a.moveTo(b[0]-9*l,b[1]-1.5*l),a.quadraticCurveTo(b[0]-10*l,b[1]+6*l,b[0]+1.5*l,b[1]+13*l),a.quadraticCurveTo(b[0]+11*l,b[1]+6*l,b[0]+9.5*l,b[1]-1.5*l),a.quadraticCurveTo(b[0]+6*l,b[1]+4*l,b[0]+1*l,b[1]+7*l),a.quadraticCurveTo(b[0]-5*l,b[1]+4*l,b[0]-9*l,b[1]-1.5*l),a.closePath()},We,1.5*l),ie||T("#d9cdb8",.9*l,[b[0]-8*l,b[1]+2.6*l],[b[0]-5*l,b[1]+7.6*l],[b[0]+1.5*l,b[1]+10.8*l]);let re=k&&!o.farol?be:y(y([N[0]+7*l,N[1]+3*l],P[0],g*1.25),P[1],g*1.1);if(yi(re[0])>0){let J=Ce(8,.86);T(We,2.7*l,J,re),this.mp=re,o.farol&&!t.suelta&&L(re),z(re)}}function L(G){let j=qe(n*(X?11:4.6)-.6)*(X?.28:.1);a.save(),a.translate(G[0],G[1]+2*l),a.rotate(j);let ne=t.apagado?0:1,se=ne*(.9+.1*qe(n*19)+.06*qe(n*31));U(null,()=>a.arc(0,5*l,5.4*l,qt*1.02,qt*1.98),"#2a1c16",1.7*l),U("#3a2a20",()=>a.roundRect(-6*l,5*l,12*l,3.6*l,1.4*l),We,1.3*l),U("#3a2a20",()=>{a.moveTo(-4*l,5*l),a.lineTo(0,1.4*l),a.lineTo(4*l,5*l),a.closePath()},We,1.2*l),U(ne?"#ffdf8c":"#39415e",()=>a.roundRect(-5*l,8.6*l,10*l,13*l,1.6*l),We,1.3*l),ne&&(U("#ff9d2e",()=>{a.moveTo(-2.8*l,20*l),a.quadraticCurveTo(-3.6*l,14*l,qe(n*17)*l,(10.2-se)*l),a.quadraticCurveTo(3.8*l,14*l,2.8*l,20*l),a.closePath()}),U("#fff6cf",()=>a.ellipse(0,18*l,1.5*l,3*l,0,0,7))),[-5,0,5].forEach(pe=>T("#2a1c16",1.1*l,[pe*l,8.6*l],[pe*l,21.6*l])),U("#3a2a20",()=>a.roundRect(-6.4*l,21.4*l,12.8*l,3.4*l,1.3*l),We,1.3*l),a.restore()}a.save(),a.translate(...R),a.rotate(V+(e.to>10?.03:0)),U("#fbfaf7",()=>a.arc(0,0,m,0,7),We,2.5*l),a.save(),a.beginPath(),a.arc(0,0,m-1*l,0,7),a.clip(),a.fillStyle="rgba(96,104,170,.26)",a.beginPath(),a.arc(0,0,m*1.2,0,7),a.arc(m*.25,-m*.13,m*1.02,0,7,!0),a.fill(),a.restore();let w=t.cara,Q=t.baja??(d?.2:e.to>10?.32:.22),ue=m*.3*(t.frente?0:E?Be(.04,1,Mt(E.sx/.72)):1),le=m*Q,he=(typeof t.mira=="number"?t.mira:0)*m*.07,Oe=n%3.4<.11&&w!="fantasma"&&w!="susto",Te=w=="susto"?1.34:w=="miedo"?1.15:1,_e=m*(d?.3:.255),Ee=(d?3:2.35)*l*Te,ce=(d?4.9:3.8)*l*Te;if(!ie){[-1,1].forEach(pe=>{let Ae=ue+pe*_e;if(Oe)U(null,()=>a.arc(Ae,le,Ee*1.15,qt*.1,qt*.9),We,1.6*l);else if(w=="fantasma"){let Ce=a.createRadialGradient(Ae,le,0,Ae,le,Ee*3);Ce.addColorStop(0,"#050308"),Ce.addColorStop(.55,"#0a0610"),Ce.addColorStop(1,"rgba(20,10,40,0)"),a.fillStyle=Ce,a.beginPath(),a.ellipse(Ae,le,Ee*2.6,ce*2,0,0,7),a.fill(),A("#fff",Ae+.3*l,le-.3*l,1.25*l)}else if(A(We,Ae+he,le,Ee,ce),d&&A("#4a3a6e",Ae+he,le+ce*.36,Ee*.62,ce*.42),A("#fff",Ae+he+Ee*.3,le-ce*.38,Ee*.36,ce*.28),A("rgba(255,255,255,.7)",Ae+he-Ee*.35,le+ce*.35,Ee*.17),d&&U(null,()=>{a.moveTo(Ae+he-pe*Ee*1.2,le-ce*.5),a.quadraticCurveTo(Ae+he-pe*Ee*.1,le-ce*1.4,Ae+he+pe*Ee*1.3,le-ce*.42),a.lineTo(Ae+he+pe*Ee*1.75,le-ce*.72)},We,1.7*l),w=="triste"||w=="llanto"){let Ce=(n*.55+pe*.25+1)%1;A("#9fd6ff",Ae+he+pe*Ee*.5,le+ce*1.1+Ce*m*.42,1.5*l,2.2*l)}if(w!="fantasma"){let Ce=le-ce-(w=="susto"?6.2:w=="miedo"?5:w=="rabia"?2.4:3.7)*l,H=w=="rabia"?2:w=="normal"||w=="sonrisa"?0:-1.9;U(null,()=>{a.moveTo(Ae-pe*3.6*l,Ce+H*l),a.quadraticCurveTo(Ae,Ce-1.5*l,Ae+pe*3.8*l,Ce-H*l)},d?"#2a2030":"#3a3038",(d?1.3:2.3)*l)}d&&A("rgba(226,120,140,.30)",Ae+pe*2.5*l,le+ce*1.5,3.4*l,1.8*l)});let G=ue+he+.3*l,j=le+m*(d?.36:.4),ne=s?s[1]:0;!d&&o.bigote!==0&&U(o.bigote||"#4a4046",()=>{a.moveTo(G-8*l,j+1.2*l),a.quadraticCurveTo(G-5*l,j-5*l,G,j-3*l),a.quadraticCurveTo(G+5*l,j-5*l,G+8*l,j+1.2*l),a.quadraticCurveTo(G+4*l,j-.2*l,G,j-.6*l),a.quadraticCurveTo(G-4*l,j-.2*l,G-8*l,j+1.2*l)},We,.9*l);let se=j+(d?0:1.6*l);if(ne>.05||w=="susto"){let pe=((w=="susto"?2.5:.9)+ne*3.4)*l;A(We,G,se+pe*.5,(d?2.3:2.8)*l,pe),A("#a8323e",G,se+pe*.95,1.5*l,pe*.4)}else U(null,()=>{w=="sonrisa"?a.arc(G,se-2*l,3.6*l,qt*.15,qt*.85):w=="triste"||w=="miedo"||w=="llanto"?a.arc(G,se+3*l,3*l,qt*1.2,qt*1.8):(a.moveTo(G-2.6*l,se),a.quadraticCurveTo(G,se+.7*l,G+2.6*l,se))},We,1.5*l)}let De=()=>{let G=c,j=qe(n*3.1)*.8*l+W*.003;U(G[0],()=>{a.moveTo(-m*1.04,m*.12),a.bezierCurveTo(-m*1.25,-m*1.2,m*.9,-m*1.55,m*1.02,-m*.18),a.lineTo(m*.86+j,-m*.34),a.lineTo(m*.72,-m*.62),a.lineTo(m*.46+j,-m*.36),a.lineTo(m*.3,-m*.66),a.lineTo(m*.02+j,-m*.34),a.lineTo(-m*.14,-m*.64),a.lineTo(-m*.44+j,-m*.26),a.lineTo(-m*.6,-m*.44),a.lineTo(-m*.8,m*.22),a.closePath()},We,2*l),U(G[1],()=>{a.moveTo(-m*.6,-m*.72),a.quadraticCurveTo(0,-m*1.2,m*.6,-m*.76),a.lineTo(m*.3,-m*.84),a.lineTo(m*.1,-m*.74),a.lineTo(-m*.2,-m*.9),a.closePath()})};if(d&&ie&&(U(c[0],()=>a.arc(0,0,m*1.07,0,7),We,2*l),[-.6,-.3,0,.3,.6].forEach((G,j)=>T(j%2?c[1]:"#0c0812",1.4*l,[G*.3*m,-m*.98],[G*m*1.2,-m*.4],[G*m*1.15,m*.8]))),d){let G=qe(n*3.3)*1.3*l+W*.004,j=()=>{a.moveTo(-m*1.06,m*.16),a.bezierCurveTo(-m*1.2,-m*1.36,m*1.12,-m*1.42,m*1.05,m*.1),a.quadraticCurveTo(m*.98,-m*.1,m*.86+G,m*.04),a.quadraticCurveTo(m*.84,-m*.3,m*.66,-m*.42),a.quadraticCurveTo(m*.66+G,-m*.22,m*.5+G,-m*.1),a.quadraticCurveTo(m*.5,-m*.36,m*.3,-m*.5),a.quadraticCurveTo(m*.3+G,-m*.28,m*.1+G,-m*.12),a.quadraticCurveTo(m*.12,-m*.38,-m*.08,-m*.52),a.quadraticCurveTo(-m*.16+G,-m*.2,-m*.34+G,-m*.02),a.quadraticCurveTo(-m*.34,-m*.3,-m*.42,-m*.42),a.quadraticCurveTo(-m*.62,0,-m*.72+G,m*.36),a.quadraticCurveTo(-m*.9,m*.3,-m*1.06,m*.16),a.closePath()};ie||(U(c[0],j,We,2*l),a.save(),a.beginPath(),j(),a.clip(),U(c[1],()=>{a.moveTo(-m*.72,-m*.55),a.quadraticCurveTo(0,-m*1.16,m*.74,-m*.6),a.lineTo(m*.6,-m*.64),a.lineTo(m*.46,-m*.5),a.lineTo(m*.3,-m*.74),a.lineTo(m*.1,-m*.58),a.lineTo(-m*.08,-m*.8),a.lineTo(-m*.3,-m*.58),a.lineTo(-m*.46,-m*.72),a.closePath()}),[-.7,-.45,-.15,.18,.45,.72].forEach((ne,se)=>T("#0c0812",1.1*l,[ne*.3*m,-m*1.02],[ne*m*.9,-m*.75],[ne*m*1+G*.5,-m*.3])),a.restore()),U(f[0],()=>{a.moveTo(-m*.62,-m*.86),a.quadraticCurveTo(-m*1.16,-m*1.22,-m*1.02,-m*.78),a.quadraticCurveTo(-m*1.1,-m*.52,-m*.62,-m*.86),a.quadraticCurveTo(-m*.34,-m*1.36,-m*.28,-m*.98),a.quadraticCurveTo(-m*.3,-m*.72,-m*.62,-m*.86)},We,1.4*l),A(f[2],-m*.62,-m*.88,2.3*l)}else ie?(a.save(),a.beginPath(),a.arc(0,0,m-1*l,0,7),a.clip(),U("#3a3036",()=>{a.moveTo(-m,-m),a.lineTo(m,-m),a.lineTo(m,m*.12);for(let G=6;G>=-6;G--)a.lineTo(G/6*m,m*(.3+(G%2?.12:0)));a.lineTo(-m,m*.1),a.closePath()},We,1.4*l),a.restore(),o.sombrero===0||Za(a,m,l,o.sombrero)):t.sinsombrero||o.sombrero===0?De():Za(a,m,l,o.sombrero);if(a.restore(),d&&ie){let G=Se[0].p,j=Se[10].p,ne=()=>{a.moveTo(R[0]-m*.98,R[1]);for(let se=1;se<=8;se++)a.lineTo(G[se][0]+(1-se/8)*2*l,Ut(R[1],G[se][1]));for(let se=0;se<10;se++){let pe=Se[se].p[8],Ae=Se[se+1].p[8];a.quadraticCurveTo((pe[0]+Ae[0])/2,(pe[1]+Ae[1])/2+4*l,Ae[0],Ae[1])}for(let se=7;se>=1;se--)a.lineTo(j[se][0],Ut(R[1],j[se][1]));a.lineTo(R[0]+m*.98,R[1]),a.closePath()};U(c[0],ne),a.save(),a.beginPath(),ne(),a.clip(),Se.forEach((se,pe)=>{a.strokeStyle=pe%3==1?c[1]:"#0d0914",a.lineWidth=2.2*l,a.beginPath(),a.moveTo(...se.p[1]);for(let Ae=2;Ae<8;Ae++)a.quadraticCurveTo(se.p[Ae][0],se.p[Ae][1],(se.p[Ae][0]+se.p[Ae+1][0])/2,(se.p[Ae][1]+se.p[Ae+1][1])/2);a.stroke()}),a.restore()}d&&!ie&&[10].forEach(G=>{let j=Se[G].p;if(G==10){a.strokeStyle=We,a.lineWidth=6.4*l;let ne=()=>{a.beginPath(),a.moveTo(j[0][0]-1.5*l,j[0][1]-3*l);for(let se=1;se<6;se++)a.quadraticCurveTo(j[se][0]-1*l,j[se][1],(j[se][0]+j[se+1][0])/2-1*l,(j[se][1]+j[se+1][1])/2);a.stroke()};ne(),a.strokeStyle=c[0],a.lineWidth=4*l,ne(),a.strokeStyle=c[1],a.lineWidth=1.1*l,ne()}}),this.luz(n,r,u,t,l)}luz(e,t,n,s,r){let a=this.x,o=this.bx;a.setTransform(1,0,0,1,0,0);let h=this.o.borde||"#b9ccff",f=6.4*n*r*.17;o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="copy",o.drawImage(this.c,0,0),o.globalCompositeOperation="source-in",o.fillStyle=h,o.fillRect(0,0,Pt,Pt),o.globalCompositeOperation="destination-out",o.drawImage(this.c,f*1.1,f*.95),a.globalCompositeOperation="source-atop";let u=a.createLinearGradient(0,Pt*.1,0,Pt);u.addColorStop(0,"rgba(18,24,74,.10)"),u.addColorStop(1,this.o.pro=="chica"?"rgba(10,14,52,.26)":"rgba(10,14,52,.42)"),a.fillStyle=u,a.fillRect(0,0,Pt,Pt),a.globalAlpha=.85,a.drawImage(this.b,0,0),a.globalAlpha=1;let p=this.o.farol&&!s.suelta&&!s.apagado,d=this.d.luz;if(p||d){let l=p?Pt/2+t*this.mp[0]*n:Pt/2+d[0]*n,m=p?Pt-.35*n*100+(this.mp[1]+14*r)*n:Pt-.35*n*100+d[1]*n,v=(p?92:d[2]||110)*n,g=.93+.07*qe(e*19)*qe(e*7),_=a.createRadialGradient(l,m,0,l,m,v*g);_.addColorStop(0,"rgba(255,190,90,.80)"),_.addColorStop(.28,"rgba(255,160,70,.46)"),_.addColorStop(.65,"rgba(255,130,60,.16)"),_.addColorStop(1,"rgba(255,120,60,0)"),a.globalCompositeOperation="soft-light",a.fillStyle=_,a.beginPath(),o.globalCompositeOperation="copy",o.drawImage(this.c,0,0),o.globalCompositeOperation="source-in",o.fillStyle=_,o.fillRect(0,0,Pt,Pt),a.globalCompositeOperation="source-atop",a.globalAlpha=.55,a.drawImage(this.b,0,0),a.globalCompositeOperation="overlay",a.globalAlpha=.6,a.drawImage(this.b,0,0),a.globalAlpha=1}a.globalCompositeOperation="source-over",this.tx.needsUpdate=!0}};function Za(i,e,t,n=["#8a6a48","#5f4630","#2a1a18"],s){let r=(a,o,c,h)=>{i.beginPath(),o(),i.fillStyle=a,i.fill(),c&&(i.strokeStyle=c,i.lineWidth=h,i.stroke())};i.save(),i.beginPath(),i.arc(0,0,e-1.2*t,0,7),i.clip(),s||r("rgba(40,30,80,.34)",()=>i.ellipse(e*.05,-e*.36,e*1.3,e*.42,-.06,0,7)),i.restore(),i.save(),i.translate(e*.02,-e*.5),i.rotate(-.07),r(n[1],()=>i.ellipse(0,0,e*1.52,e*.34,0,0,7),We,2*t),r(n[0],()=>i.ellipse(0,-e*.05,e*1.46,e*.28,0,0,7)),r("rgba(20,10,20,.35)",()=>i.ellipse(0,-e*.06,e*.95,e*.2,0,0,7)),r(n[0],()=>{i.moveTo(-e*.84,-e*.04),i.bezierCurveTo(-e*.86,-e*.62,-e*.74,-e*.98,-e*.42,-e*.95),i.quadraticCurveTo(-e*.06,-e*.78,e*.34,-e*.99),i.bezierCurveTo(e*.72,-e*1.02,e*.86,-e*.62,e*.84,-e*.04),i.quadraticCurveTo(0,e*.18,-e*.84,-e*.04),i.closePath()},We,2*t),r("rgba(30,16,20,.34)",()=>{i.moveTo(-e*.84,-e*.04),i.bezierCurveTo(-e*.86,-e*.62,-e*.74,-e*.98,-e*.42,-e*.95),i.quadraticCurveTo(-e*.5,-e*.4,-e*.3,e*.08),i.closePath()}),r("rgba(255,235,200,.25)",()=>{i.moveTo(e*.2,-e*.88),i.quadraticCurveTo(e*.6,-e*.96,e*.64,-e*.5),i.quadraticCurveTo(e*.5,-e*.7,e*.2,-e*.88)}),r(n[2],()=>{i.moveTo(-e*.85,-e*.28),i.quadraticCurveTo(0,-e*.06,e*.85,-e*.28),i.lineTo(e*.84,-e*.04),i.quadraticCurveTo(0,e*.18,-e*.84,-e*.04),i.closePath()},We,1.2*t),i.restore()}var{sin:dn,cos:Oi,PI:zi,abs:Tv,floor:wv}=Math,Tu=i=>new ke(i);Zn.paramo={c:["#0a1438","#22397c","#8088c8"],n:["#0c1638","#1c2c60","#3a4f90","#a8b4e0"],sol:[-.25,.5,.5],lc:"#cfd6ff",li:1.4,am:["#b4bcff","#6a78c8",1.7],fog:"#4a5a9c",p:["#0d2430","#24504e","#6f9a86"],hj:["#16306a","#2c5aa0","#cfdcff"],mt:["#3a4488","#2c3474","#20265c"],mar:["#0a5f9e","#5ad0e0"],gr:[1,1,1],so:"#ffffff",es:1,vi:.75};var As=i=>dn(i*.11)*1.2;function wu(i,e="ANSELMO",t=1){let n=Zn.paramo,s=[],r=new Ge(new mi(300,64,40),new nt({side:1,depthWrite:!1,uniforms:{T:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:yn+`varying vec3 v;uniform float T;float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.;a*=.5;}return s;}vec3 L(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}float nu(float a,float y,int k){vec2 p=vec2(a*3.+T*.012,y*15.);p+=(vec2(fb(p*.9),fb(p*.9+7.))-.5)*1.2;return fb(p*(k==0?vec2(.8,1.):vec2(1.3,1.6))+float(k)*13.);}void main(){vec3 n=normalize(v);float y=n.y;vec3 c=mix(L(.52,.56,.84),L(.25,.34,.68),smoothstep(0.,.14,y));c=mix(c,L(.09,.16,.42),smoothstep(.12,.38,y));c=mix(c,L(.03,.06,.20),smoothstep(.34,.8,y));float a=atan(n.x,-n.z);vec2 st=vec2(a*70.,y*90.);c+=step(.962,h1(floor(st)))*smoothstep(.2,.0,length(fract(st)-.5))*smoothstep(.2,.45,y)*.8;
 vec3 l=normalize(vec3(-.17,.30,-.94));vec3 X=normalize(cross(l,vec3(0,1,0))),Y=cross(X,l);vec2 m=vec2(dot(n,X),dot(n,Y))/.088;float dm=length(m);float mo=smoothstep(1.01,.985,dm)*step(0.,dot(n,l));vec3 mc=mix(L(1.,.96,.84),L(.80,.80,.84),smoothstep(.50,.515,fb(m*1.5+3.))*.75);mc=mix(mc,L(.93,.90,.84),smoothstep(.57,.58,fb(m*3.1+9.))*.5);mc*=1.-.18*smoothstep(.55,1.,dm);c+=(L(.55,.62,.95)*exp(-max(dm-1.,0.)*1.1)*.75+L(.9,.85,.8)*exp(-max(dm-1.,0.)*5.)*.35);c=mix(c,mc*1.12,mo);
 float sm=.5*smoothstep(2.3,3.14159,abs(a));for(int k=0;k<2;k++){float f=nu(a,y,k);if(sm>0.)f=mix(f,nu(a-sign(a)*6.28318,y,k),sm);float k2=smoothstep(.495,.52,f)*smoothstep(.0,.05,y);float nr=exp(-dm*.34);vec3 b=mix(L(.20,.25,.52),L(.05,.09,.27),smoothstep(.06,.4,y));b=mix(b,L(.72,.76,.95),smoothstep(.575,.50,f)*(.16+.75*nr));b=mix(b,b*.6,smoothstep(.60,.63,f));c=mix(c,b,k2);}gl_FragColor=vec4(c,1.);}`}));r.renderOrder=-10,i.add(r);let a={T:{value:0},l:{value:new dt(0,0,0,0)},pr:{value:new ve(999,999)},solo:{value:0}},o=new ft(260,260);o.rotateX(-zi/2),i.add(new Ge(o,new nt({uniforms:a,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:yn+`varying vec3 w;uniform float T,solo;uniform vec4 l;uniform vec2 pr;float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(.8,.6,-.6,.8)*p*2.03+11.;a*=.5;}return s;}vec3 L(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}
 void main(){vec2 p=w.xz;float ds=length(w-cameraPosition);float f=fb(p*.5),f2=fb(p*vec2(1.6,2.6)+9.);vec3 c=mix(L(.07,.16,.22),L(.12,.26,.30),smoothstep(.44,.455,f));c=mix(c,L(.19,.37,.37),smoothstep(.56,.575,f2)*.8);
 float X=p.x-sin(p.y*.11)*1.2,bd=abs(X)+(fb(p*1.9)-.5)*.75;float ca=smoothstep(1.34,1.28,bd);vec3 t=mix(L(.27,.24,.34),L(.35,.31,.40),smoothstep(.47,.485,fb(p*vec2(1.5,.6)+4.)));t=mix(t,L(.44,.40,.48),smoothstep(.57,.58,fb(p*vec2(3.2,1.2)+20.))*.8);float ru=smoothstep(.20,.10,abs(abs(X+(fb(p*.8)-.5)*.22)-.52));t=mix(t,L(.19,.17,.27),ru*.85);
 vec2 b=p*5.5,i=floor(b);float r=h1(i);vec2 fr=fract(b)-.5-(vec2(h1(i+3.),h1(i+7.))-.5)*.5;float R=.10+.20*h1(i+5.);float st=step(.80,r);t=mix(t,L(.13,.12,.20),smoothstep(R+.07,R+.03,length(fr-vec2(.03,.06)))*st);t=mix(t,L(.58,.56,.66),smoothstep(R,R-.05,length(fr))*st);t=mix(t,L(.74,.74,.84),smoothstep(R*.55,R*.45,length(fr+vec2(.03,.05)))*st);
 float ch=smoothstep(.605,.615,fb(p*vec2(.75,.95)+40.));float cb=smoothstep(.585,.595,fb(p*vec2(.75,.95)+40.));t=mix(t,L(.15,.14,.24),cb);float on=sin(p.y*9.+p.x*4.+T*1.6+fb(p*3.)*6.);vec3 ag=mix(L(.20,.28,.58),L(.56,.62,.90),smoothstep(.1,.9,on)*.6+.1);ag=mix(ag,L(.97,.95,.88),smoothstep(.86,.95,on)*.8);t=mix(t,ag,ch);
 // huellas: una sola hilera, de pies pequeños
 if(pr.x<900.){float s=p.y/.46;for(int k=-1;k<2;k++){float j=floor(s)+float(k);float z=(j+.5)*.46;if(z<pr.x||z>pr.y)continue;float sd=mod(j,2.)<1.?1.:-1.;vec2 ce=vec2(sin(z*.11)*1.2+solo+sd*.10,z);vec2 d=p-ce;d.x+=(ns(p*18.)-.5)*.02;float e=length(d/vec2(.075,.15));t=mix(t,L(.62,.58,.66),smoothstep(1.5,1.35,e));t=mix(t,L(.10,.09,.18),smoothstep(1.12,1.02,e));}}
 c=mix(c,L(.05,.10,.16),smoothstep(1.62,1.45,bd)*.7);c=mix(c,t,ca);
 float dl=length(p-l.xy)+(fb(p*2.6+T*.25)-.5)*.5;float lu=(smoothstep(3.3,3.15,dl)*.25+smoothstep(2.2,2.08,dl)*.35+smoothstep(1.15,1.05,dl)*.5)*l.w*(.95+.05*sin(T*19.));c=c*(1.+lu*vec3(3.1,1.7,.55))+lu*L(.34,.18,.07);
 c=mix(c,L(.24,.30,.56),smoothstep(7.,46.,ds)*.80);gl_FragColor=vec4(c,1.);}`})));let c=fr(i,n,0,52e3,{alto:.36,camino:1.45,flores:.006,lado:32});s.push(c);let h=(b,N,V,ie,R,P,X={})=>{let q=new Ge(new ft(R,P),new ut({map:b,transparent:!0,alphaTest:X.at??.25,side:2,color:X.c||"#fff",opacity:X.op??1,depthWrite:X.dw??!0}));return q.position.set(N,V,ie),q.scale.x=X.f?-1:1,i.add(q),X.gira&&f.push(q),q},f=[];[[0,"#4a5898",17,-130],[1,"#38457f",12,-118],[2,"#293366",7.5,-106]].forEach(([b,N,V,ie])=>{let R=new Yn;R.moveTo(-180,-2);for(let X=-180;X<=180;X+=2)R.lineTo(X,V*(.5+.34*dn(X*.031+b*2.3)+.2*dn(X*.083+b)+.07*Tv(dn(X*.4+b))+.05*ge(X+b*9)));R.lineTo(180,-2);let P=new Ge(new pi(R),new ut({color:N}));P.position.z=ie,i.add(P),[1,2,3].forEach(X=>{let q=new _t,k=P.clone();k.scale.x=X%2?1:-1,k.material=P.material.clone(),k.material.side=2,k.scale.y=.8+.1*X,q.rotation.y=X*zi/2,q.add(k),i.add(q)})});let u=b=>ln(360,620,N=>{N.translate(180,0);let V=190+b*52,ie=610;N.fillStyle="#1c1a30",N.fillRect(-24,ie-V,48,V);for(let P=0;P<15;P++)for(let X=-5;X<=5;X++){let q=ie-V+P*V/14.5,k=X*8+ge(X+P*7+b)*6;N.fillStyle=["#2b2640","#3a3250","#4c4160","#221e36"][wv(ge(X*3+P+b)*4)],N.beginPath(),N.moveTo(k-7,q),N.quadraticCurveTo(k+X*2.2,q+26,k+X*2.8,q+44),N.quadraticCurveTo(k+8,q+24,k+7,q),N.fill()}let R=ie-V-6;for(let P=0;P<3;P++){let X=[22,19,13][P],q=[128,104,72][P];for(let k=0;k<X;k++){let W=Be(-zi*1.12,zi*.12,(k+.5*(P%2))/(X-1))+ge(k+P*30+b)*.07,D=q*(.86+ge(k+b*3+P)*.26),O=Oi(W)*D,K=dn(W)*D*.92+(dn(W)>-.2?16:0),$=-dn(W)*13,oe=Oi(W)*13,me=Oi(W+.9)*.5+.5;N.fillStyle=P==0?k%2?"#2c5a5c":"#234a52":P==1?me>.5?"#3f7a72":"#5a9a8a":k%2?"#8fc4ac":"#b4dcc2",N.strokeStyle="#12222e",N.lineWidth=2.4,N.beginPath(),N.moveTo(-$*.35,R-oe*.35),N.quadraticCurveTo(O*.55+$,R+K*.55+oe-9,O,R+K),N.quadraticCurveTo(O*.55-$,R+K*.55-oe-9,$*.35,R+oe*.35),N.closePath(),N.fill(),N.stroke(),N.strokeStyle="rgba(220,255,235,.35)",N.lineWidth=1.5,N.beginPath(),N.moveTo(0,R),N.quadraticCurveTo(O*.5,R+K*.5-8,O*.9,R+K*.9),N.stroke()}}for(let P=0;P<4;P++){let X=(P-1.5)*34;N.strokeStyle="#8fc4ac",N.lineWidth=4,N.beginPath(),N.moveTo(X*.2,R-40),N.quadraticCurveTo(X*.7,R-120,X,R-150-ge(P+b)*24),N.stroke(),N.fillStyle="#e8c34a",N.strokeStyle="#5a4014",N.lineWidth=2,N.beginPath(),N.arc(X,R-154-ge(P+b)*24,9,0,7),N.fill(),N.stroke()}}),p=[0,1,2,3].map(u);for(let b=0;b<64;b++){let N=b%5<3,V=-46+ge(b)*64,ie=As(V)+(N?-(3.1+ge(b+3)**1.5*13):7.2+ge(b+3)*12),R=2.1+ge(b+6)*1.5,P=Mt((-V-4)/44);N&&V>1.5&&V<10&&ie>As(V)-4.6||h(p[b%4],ie,R*.86*.5*1.72*.5+R*.42-.05,V,R,R*1.72,{gira:1,f:b%2,c:"#"+Tu("#e4ecff").lerp(Tu("#5a68a8"),P*.75).getHexString()})}let d=b=>ln(700,900,N=>{N.strokeStyle="#0e1030",N.lineCap="round";let V=(ie,R,P,X,q,k)=>{let W=ie+Oi(P)*X,D=R+dn(P)*X;if(N.lineWidth=q,N.beginPath(),N.moveTo(ie,R),N.quadraticCurveTo(ie+Oi(P+.25)*X*.5,R+dn(P+.25)*X*.5,W,D),N.stroke(),k)for(let O=0;O<(k>3?3:2);O++)V(W,D,P+(O-(k>3?1:.5))*.72+(ge(ie+R+O+b)-.5)*.5,X*(.66+ge(ie*R+O)*.16),q*.62,k-1)};V(350,900,-zi/2+.08,210,44,6)}),l=d(1),m=d(5);[[-9,-26,9.5,l],[10.5,-33,11,m],[-16,-40,11,m],[17,-20,8,l]].forEach(([b,N,V,ie],R)=>h(ie,b,V*.5-.1,N,V*.78,V,{gira:1,f:R%2,c:["#ffffff","#8a98d8","#9aa6e0","#c0c8f0"][R],at:.3}));let v=ln(64,300,b=>{b.fillStyle="#2a2440",b.beginPath(),b.moveTo(14,300),b.lineTo(18,20),b.lineTo(34,4),b.lineTo(48,24),b.lineTo(50,300),b.fill(),b.fillStyle="#4a4268",b.beginPath(),b.moveTo(36,300),b.lineTo(35,10),b.lineTo(46,26),b.lineTo(48,300),b.fill(),b.strokeStyle="#15122a",b.lineWidth=2;for(let N=0;N<7;N++)b.beginPath(),b.moveTo(20+N*4,40+ge(N)*40),b.lineTo(20+N*4,120+ge(N+2)*150),b.stroke()}),g=null;for(let b=0;b<30;b++){let N=18-b*2.3,V=As(N)-2.35-ge(b)*.12,ie=h(v,V,.56,N,.25,1.2,{gira:1});ie.rotation.z=(ge(b+2)-.5)*.16,g&&[.95,.62].forEach(R=>{let P=new di(new F(g[0],R,g[1]),new F((g[0]+V)/2,R-.1,(g[1]+N)/2),new F(V,R,N));i.add(new Ge(new gi(P,10,.008,4),new ut({color:"#1a1838"})))}),g=[V,N]}let _=ln(700,460,b=>{b.fillStyle="#232a58",b.fillRect(90,210,520,230),b.fillStyle="#303a72",b.fillRect(90,210,520,40),b.fillStyle="#171c40",b.beginPath(),b.moveTo(40,222),b.lineTo(170,80),b.lineTo(540,80),b.lineTo(660,222),b.fill(),b.strokeStyle="#3c4886",b.lineWidth=3;for(let N=0;N<20;N++)b.beginPath(),b.moveTo(175+N*19,84),b.lineTo(56+N*31,220),b.stroke();b.fillStyle="#0e1230",b.fillRect(320,280,90,160),[[150,290],[470,290]].forEach(([N,V],ie)=>{b.fillStyle="#10132e",b.fillRect(N-8,V-8,106,96),b.fillStyle=ie?"#ffb54a":"#1b2250",b.fillRect(N,V,90,80),b.fillStyle="#10132e",b.fillRect(N+41,V,8,80),b.fillRect(N,V+36,90,8)}),b.fillStyle="#171c40",b.fillRect(480,40,44,80)});h(_,3.2,2.1,-44,7,4.6,{c:"#cdd6ff"});let x=ln(128,128,b=>{let N=b.createRadialGradient(64,64,2,64,64,64);N.addColorStop(0,"rgba(255,226,150,1)"),N.addColorStop(.18,"rgba(255,170,80,.5)"),N.addColorStop(.5,"rgba(255,130,60,.14)"),N.addColorStop(1,"rgba(255,110,60,0)"),b.fillStyle=N,b.fillRect(0,0,128,128)}),S=(b,N,V,ie)=>{let R=new hi(new Xn({map:x,transparent:!0,depthWrite:!1,blending:_n}));return R.position.set(b,N,V),R.scale.setScalar(ie),i.add(R),R};S(5,1.3,-43.5,5);let E=S(0,1,0,2.3);E.visible=!1;let M=ln(900,1200,b=>{let N=(V,ie,R,P)=>{b.fillStyle="#4a3a44",b.strokeStyle="#0b0910",b.lineWidth=10,b.beginPath(),b.roundRect(V,ie,R,P,8),b.fill(),b.stroke(),b.fillStyle="#64505a",b.fillRect(V+8,ie+8,R*(R>P?.97:.34),P*(R>P?.3:.98)),b.strokeStyle="#2a1f2c",b.lineWidth=4;for(let X=0;X<9;X++)b.beginPath(),R>P?(b.moveTo(V+20+ge(X)*R*.6,ie+20+X*P/10),b.lineTo(V+60+ge(X+3)*R*.35+R*.5,ie+20+X*P/10)):(b.moveTo(V+14+X*R/10,ie+30+ge(X)*200),b.lineTo(V+14+X*R/10,ie+300+ge(X+2)*P*.6)),b.stroke()};N(395,90,110,1090),N(130,330,640,135),b.font=`800 ${Math.min(92,760/Math.max(1,e.length))}px A,Arial`,b.textAlign="center",b.textBaseline="middle",b.fillStyle="#120c16",b.fillText(e.toUpperCase(),450,396),b.fillStyle="#e9dcc4",b.fillText(e.toUpperCase(),446,392),t&&(b.fillStyle="#7a6a5c",b.strokeStyle="#0b0910",b.lineWidth=9,b.beginPath(),b.moveTo(640,448),b.lineTo(770,440),b.quadraticCurveTo(800,640,780,760),b.lineTo(745,735),b.lineTo(720,790),b.lineTo(690,742),b.lineTo(655,800),b.lineTo(628,745),b.quadraticCurveTo(620,600,640,448),b.closePath(),b.fill(),b.stroke(),b.save(),b.clip(),b.fillStyle="#d9cdb8",b.fillRect(600,620,220,18),b.fillStyle="#a33a2c",b.fillRect(600,645,220,34),b.fillStyle="#d9cdb8",b.fillRect(600,686,220,16),b.restore(),b.save(),b.translate(450,196),Za(b,112,4.2,void 0,1),b.restore());for(let V=0;V<26;V++){let ie=300+ge(V)*300,R=1130-ge(V+4)*70;if(b.fillStyle=V%3?"#2c5a4a":["#f0f0ff","#d8c8ff"][V%2],b.beginPath(),V%3)b.ellipse(ie,R+12,26,9,ge(V)*3,0,7);else for(let P=0;P<5;P++)b.ellipse(ie+Oi(P*1.26)*13,R+dn(P*1.26)*13,10,10,0,0,7);b.fill()}}),A=3.4,U=As(A)-.95,T=h(M,U,.92,A,1.5,2,{at:.3});T.rotation.z=.05,T.rotation.y=.25;let y=[],B=new _t;i.add(B),[-40,-31,-24,-17.5,-12,-7.5,-3.4,1.8,7].forEach((b,N)=>{let V=new nt({transparent:!0,depthWrite:!1,uniforms:{T:{value:0},o:{value:N<5?.55:.16},s:{value:N*7.3}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:yn+"varying vec2 v;uniform float T,o,s;void main(){vec2 p=vec2(v.x*9.+s+T*(.05+.02*sin(s)),v.y*2.2-T*.02);float f=ns(p)*.5+ns(p*2.1+5.)*.3+ns(p*4.3)*.2;float a=smoothstep(.30,.75,f+.28*(1.-v.y)-.12)*smoothstep(1.,.25,v.y)*smoothstep(.11,.38,v.y)*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x);gl_FragColor=vec4(pow(vec3(.56,.63,.88),vec3(2.2)),a*o);}"}),ie=new Ge(new ft(54,N<5?5.2:2.4),V);ie.position.set(0,N<5?2.1:.95,b),B.add(ie),V.o0=N<5?.55:.34,V.zz=b,y.push(V),Object.defineProperty(V,"visible",{set:R=>ie.visible=R,get:()=>ie.visible})});let Y=ln(300,520,b=>{b.fillStyle="#070818",b.beginPath(),b.ellipse(150,112,62,62,0,0,7),b.fill(),b.beginPath(),b.ellipse(150,72,112,22,-.06,0,7),b.fill(),b.fillRect(100,18,100,54),b.beginPath(),b.moveTo(132,168),b.quadraticCurveTo(54,210,44,352),b.lineTo(256,352),b.quadraticCurveTo(246,210,168,168),b.fill(),b.fillRect(118,340,14,170),b.fillRect(168,340,14,170),b.fillStyle="#e8ecff",[128,172].forEach(N=>{b.beginPath(),b.ellipse(N,118,6,8,0,0,7),b.fill()})}),I=[[-2.5,-9],[2.4,-11],[-.4,-14],[4.6,-15.5],[-5,-15],[1.3,-18.5],[-3,-20],[6.5,-20]].map(([b,N],V)=>{let ie=As(N)+b,R=h(Y,ie,.86,N,1.04,1.8,{op:0,at:.02,dw:!1,c:"#ffffff"}),P=S(ie+.5,.72,N+.1,2.4);return R.visible=P.visible=!1,{o:R,l:P,i:V}});return{gi:f,gn:B,H:n,an:s,sk:r,u:a,gl:E,ne:y,cruz:T,otros:I,pa:c}}function Eu(i,e,t,n,s,r){i.u.T.value=e,i.sk.material.uniforms.T.value=e,i.sk.position.set(t.x,0,t.z);let a=(s.camara.fija||0)+(s.camara.giro||0),o=Math.abs((a+540)%360-180)>32;if(o){let h=s.actores[0],f=h.ruta?h.ruta[0][2]:h.de[1],u=h.ruta?h.ruta.at(-1)[2]:(h.a||h.de)[1];i.gn.position.set(0,0,(f+u)/2),i.gn.rotation.y=a*zi/180}else i.gn.position.set(0,0,0),i.gn.rotation.y=0;{let h=a*zi/180,f=s.actores[0],u=i.zf+.15;i.gi.forEach(p=>{let d=p.position.x,l=p.position.z;p.rotation.y=Math.atan2(t.x-d,t.z-l),p.visible=!o||(d-As(u))*dn(h)+(l-u)*Oi(h)<.9})}i.an.forEach(h=>h(e,t,n));let c=o?-3:i.zf;i.ne.forEach(h=>{h.uniforms.T.value=e,h.uniforms.o.value=h.o0*Mt((c+.2-h.zz)/1.2)}),i.cruz.visible=!!s.cruz,i.ne.forEach(h=>{h.visible=(s.camara.alto||0)<3}),i.otros.forEach(h=>{let f=s.otros!==void 0?Qt((r-s.otros-h.i*.24)/.25):0;h.o.visible=h.l.visible=f>0,h.o.material.opacity=f,h.l.material.opacity=f*(.85+.15*dn(e*17+h.i*3))}),i.u.solo.value=s.huellas?.[0]??0,i.u.pr.value.set(s.huellas?s.huellas[1]:999,s.huellas?s.huellas[2]:999)}async function Au(i){let{sin:e,cos:t,PI:n,abs:s}=Math,r=(R,P,X)=>new F(R,P,X),a=i.ancho||1080,o=i.alto||1920,c=i.fps||24;await document.fonts.load("800 40px A");let h=document.createElement("canvas"),f=document.createElement("canvas");f.width=a,f.height=o;let u=f.getContext("2d"),p=new pa({canvas:h,preserveDrawingBuffer:!0,powerPreference:"high-performance"});p.setSize(a,o,!1),p.shadowMap.enabled=!0,p.shadowMap.type=Pl,p.toneMapping=An;let d=new Dt(a,o,{type:an,samples:4,depthTexture:new vs(a,o,ai)}),l=new ka(p,new Dt(a,o,{type:an}));l.addPass(new Ha(d.texture));let m=new _i({uniforms:{tDiffuse:{value:null},tP:{value:d.depthTexture},foco:{value:3},k:{value:0},n:{value:.1},f:{value:400},as:{value:o/a}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D tDiffuse,tP;uniform float foco,k,n,f,as;varying vec2 v;float z(vec2 u){float d=texture2D(tP,u).x;return n*f/(f-d*(f-n));}float co(float q){return clamp(abs(q-foco)/max(q,.5)-.06,0.,1.)*k;}void main(){float q0=z(v),c0=co(q0);vec3 s=texture2D(tDiffuse,v).rgb;float w=1.;if(k>0.)for(int i=0;i<36;i++){float a=float(i)*2.39996,r=sqrt(float(i+1)/36.)*.017*k;vec2 o=vec2(cos(a)*as,sin(a))*r;float q=z(v+o),c=co(q);float p=q>q0-.15?min(c,max(c0,.0)):c;float g=smoothstep(r*.55,r,p*.017);s+=texture2D(tDiffuse,v+o).rgb*g;w+=g;}gl_FragColor=vec4(s/w,1.);}"});l.addPass(m);let v=new Ss(new ve(a/2,o/2),.2,.55,.95);l.addPass(v),l.addPass(new Va);let g=new _i({uniforms:{tDiffuse:{value:null},c:{value:r(1,1,1)},vi:{value:.3},T:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D tDiffuse;uniform vec3 c;uniform float vi,T;varying vec2 v;void main(){vec3 k=texture2D(tDiffuse,v).rgb;float l=dot(k,vec3(.3,.59,.11));k=clamp(mix(vec3(l),k,1.12),0.,1.);k=mix(k,k*k*(3.-2.*k),.28)*c;vec2 q=v-.5;k*=1.-vi*dot(q,q)*1.5;k+=(fract(sin(dot(v*987.+T,vec2(12.98,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(k,1.);}"});l.addPass(g);let _=new _i(Su);_.uniforms.px.value.set(1/a,1/o),l.addPass(_);let x={};for(let R in i.personajes)x[R]=i.personajes[R].pro?new mr(R,i.personajes[R]):i.personajes[R].mono?new ws(R,i.personajes[R]):new mr(R,{...i.personajes[R],pro:"arriero"});let S=i.escenas,E=0;S.forEach(R=>{R.ini=E,E+=R.dur,R.dialogos=(R.dialogos||[]).map(P=>({...P,dur:P.dur||Math.max(.9,P.txt.length*.07)}))});let M={},A=null;function U(R,P,X){let q=P=="lluvia"?1400:P=="luces"?70:150,k=new _t;if(R.add(k),P=="lluvia"){let oe=new Float32Array(q*6),me=new xt;me.setAttribute("position",new Wt(oe,3));let z=new Ma(me,new js({color:"#dbe8ff",transparent:!0,opacity:.42}));return z.frustumCulled=!1,k.add(z),{g:k,f(Se,Me){for(let xe=0;xe<q;xe++){let ye=Me.x+((ge(xe)*18-Me.x)%18+18)%18-9,Re=Me.z+((ge(xe+.5)*18-Me.z)%18+18)%18-9,Ue=9-(ge(xe+.2)*9+Se*(13+ge(xe)*4))%9;oe.set([ye,Ue,Re,ye+.05,Ue+.36,Re],xe*6)}me.attributes.position.needsUpdate=!0}}}let W={petalos:["#ffb8d0","#fff0f4"],hojas:["#f0a040","#e0603a"],luces:["#fff0a0","#ffe070"],ceniza:["#8a5fd0","#3a1f6a"],polvo:["#fff4d0","#ffffff"]}[P]||["#fff","#fff"],D=P=="luces"||P=="polvo"||P=="nieve"?new Aa(P=="luces"?.025:P=="nieve"?.016:.012,10):new ft(.075,.05),O=new _a(D,new ut({side:2,color:new ke(1,1,1).multiplyScalar(P=="luces"?2.2:1)}),q);O.frustumCulled=!1;let K=new ke,$=new Et;for(let oe=0;oe<q;oe++)O.setColorAt(oe,K.set(W[oe%2]));return k.add(O),{g:k,f(oe,me){for(let z=0;z<q;z++){let Se=P=="luces"||P=="polvo"?.12:P=="nieve"?.5:1,Me=ge(z)*14+oe*Se*1.3+e(oe*1.1+z)*.4,xe=ge(z+.3)*14+oe*Se*.4+e(oe*.8+z*2)*.3,ye=ge(z+.6)*5-oe*Se*(P=="ceniza"?-.7:.55)+e(oe*1.4+z)*.15;$.position.set(me.x+((Me-me.x)%14+14)%14-7,(ye%5+5)%5,me.z+((xe-me.z)%14+14)%14-7),Se<1?$.quaternion.copy(y.quaternion):$.rotation.set(oe*2+z,oe*1.3+z*2,z),$.scale.setScalar(Mt(($.position.distanceTo(me)-1.2)/.8)),$.updateMatrix(),O.setMatrixAt(z,$.matrix)}O.instanceMatrix.needsUpdate=!0}}}function T(R,P,X){let q=new _t;q.userData.rayo=1,R.add(q);let k=X.h(P.x,P.z),W=new _t,D=new ut({color:new ke(3.2,3.4,4.2)});q.add(W);let O=(xe,ye,Re,Ue)=>{let Ne=[];for(let be=0;be<=Re;be++){let L=be/Re;Ne.push(xe.clone().lerp(ye,L).add(r((ge(be*3+Ue*99)-.5)*2.4*e(L*n),0,(ge(be*5+Ue*77)-.5)*1.6*e(L*n))))}for(let be=0;be<Re;be++){let L=Ne[be+1].clone().sub(Ne[be]),w=new Ge(new rn(Ue,Ue,L.length()*1.04,6),D);w.position.copy(Ne[be]).addScaledVector(L,.5),w.quaternion.setFromUnitVectors(r(0,1,0),L.normalize()),W.add(w)}return Ne},K=O(r(P.x+5,46,P.z-5),r(P.x+.3,k+7.5,P.z+1.5),15,.13);O(K[6],K[6].clone().add(r(-7,-11,2)),8,.05),O(K[9],K[9].clone().add(r(6,-9,1)),7,.045);let $=document.createElement("canvas");$.width=$.height=64;let oe=$.getContext("2d"),me=oe.createRadialGradient(32,36,2,32,32,31);me.addColorStop(0,"#fff6c0"),me.addColorStop(.35,"#ffb030"),me.addColorStop(.7,"rgba(230,70,20,.55)"),me.addColorStop(1,"rgba(160,20,10,0)"),oe.fillStyle=me,oe.fillRect(0,0,64,64);let z=new fi($);z.colorSpace=kt;let Se=[];for(let xe=0;xe<90;xe++){let ye=new hi(new Xn({map:z,transparent:!0,depthWrite:!1,blending:_n}));q.add(ye),Se.push(ye)}let Me=new Ia("#ff9a40",0,26,1.4);return Me.position.set(P.x,k+5,P.z+2),q.add(Me),xe=>{let ye=xe-P.t,Re=P.ardiendo||ye>0;W.visible=!P.ardiendo&&ye>0&&ye<.5;let Ue=P.ardiendo?1:Mt(ye/.5);Me.intensity=Re?Ue*(24+e(xe*13)*4+e(xe*7.3)*3):0,Se.forEach((Ne,be)=>{Ne.visible=Re;let L=(xe*(.5+ge(be)*.5)+ge(be+7))%1,w=ge(be+3)*6.28,Q=(.6+ge(be+5)*2.7)*(1-L*.4);Ne.position.set(P.x+t(w)*Q+e(xe*2+be)*.15,k+5.6+ge(be+11)*4+L*2.4,P.z+e(w)*Q),Ne.scale.setScalar(Ue*(1.9-L*1.5)*(.6+ge(be+13)*.7)),Ne.material.opacity=.75*(1-L)})}}let y=new Ht(35,a/o,.1,400);function B(R){let P=S[R];A&&Object.values(x).forEach(k=>k.v.scene.removeFromParent());let X=P.lugar+"|"+P.hora;if(!M[X]){for(let W in M)delete M[W];let k=new ga;M[X]={s:k,m:P.lugar=="paramo"?(()=>{k.background=new ke("#4a5a9c");let W=wu(k,i.cruz||"ANSELMO",i.prendas??1);return{H:W.H,h:()=>0,p:W,anima(D,O,K){{let $=A.e.actores.map(me=>x[me.q].pos.z),oe=Math.max(...$);W.zf=Math.min(...$.filter(me=>me>oe-1.5))-.15}Eu(W,D,O,K,A.e,A.te||0)}}})():xu(k,P.lugar,P.hora)}}A={i:R,e:P,...M[X],fx:[]},A.s.children.filter(k=>k.userData.fx).forEach(k=>A.s.remove(k)),A.s.children.filter(k=>k.userData.rayo).forEach(k=>A.s.remove(k)),A.rayo=P.rayo?T(A.s,P.rayo,A.m):null,A.fx=(P.fx||[]).map(k=>{let W=U(A.s,k,A.m);return W.g.userData.fx=1,W}),P.actores.forEach(k=>{A.s.add(x[k.q].v.scene)});let q=A.m.H;_.uniforms.modo.value=P.acabado||0,_.enabled=!!P.acabado,P.actores.forEach(k=>x[k.q].tinte?.(P.tinte||{noche:"#a9b4de",tormenta:"#c4ccdc",atardecer:"#ffe6d2",amanecer:"#fff0e4"}[P.hora]||"#ffffff"));for(let k of P.actores)for(let W of x[k.q].mats)W.parametricRimColorFactor&&(W.parametricRimColorFactor.set(q.so).multiplyScalar(.5),W.parametricRimFresnelPowerFactor=4.2,W.rimLightingMixFactor=.3);for(let k=-24;k<=0;k++)I(k/24,1/24,k==-24)}let Y=(R,P,X)=>R.clone().lerp(P,X);function I(R,P,X){let q=A.e,k=q.camara||{},W=r(.55,-.9,.2).multiplyScalar(1);q.actores.forEach(D=>{let O=x[D.q],K=$=>{if(!$)return null;if($=="camara")return y.position;if($=="atras"){let oe=O.lugar(D,R,q.dur);return r(oe.x-e(oe.r-.55)*6,O.cab.y,oe.z-t(oe.r-.55)*6)}return Array.isArray($)?r(...$):x[$]?.cab};O.pose(D,Math.max(0,R),q.dur,A.m.h,K,R>=0?Mu(q.dialogos,D.q,R):null,X?0:P);{let $=O.lugar(D,R,q.dur),oe=O.lugar(D,R+.1,q.dur),me=q.viento??.35,z=e(R*2.3+O.n.length)*.3+e(R*5.1)*.2;O.viento(r(me*(.7+z)-(oe.x-$.x)*1.5,-.9,me*.3*(1+z)-(oe.z-$.z)*1.5))}X?(O.v.update(0),O.v.springBoneManager?.reset()):(O.v.update(P/2),O.v.update(P/2))}),V(Math.max(0,R),k)}let b={frente:{d:3.4,y:1.25,m:1.05,g:12,l:34},lado:{d:4.2,y:1.15,m:.98,g:82,l:32},atras:{d:3.6,y:1.7,m:1.25,g:172,l:36},cara:{d:1.55,y:.06,m:0,g:18,l:24,c:1},medio:{d:2.5,y:1.3,m:1.2,g:22,l:30},general:{d:8.5,y:2.2,m:1.5,g:25,l:36},picado:{d:4.5,y:4.6,m:.8,g:20,l:36},hombro:{d:1.9,y:1.62,m:1.35,g:160,l:36}};function N(R,P,X,q,k){if(R.length<2)return 0;let W=0;return R.forEach(D=>{let O=x[D.q].lugar(D,P,A.e.dur);W=Math.max(W,s((O.x-X.x)*t(q)-(O.z-X.z)*e(q)))}),(W+.42)/(Math.tan(k*n/360)*a/o)}function V(R,P){let X=A.e,q=R/X.dur,k=b[P.tipo||"medio"],W=[].concat(P.sobre||X.actores.map(be=>be.q)),D=W.map(be=>X.actores.find(L=>L.q==be)).filter(Boolean),O=r(0,0,0),K=0;D.forEach(be=>{let L=x[be.q],w=L.lugar(be,R,X.dur);O.add(r(w.x,(P.y_suelo??1)*A.m.h(w.x,w.z)+(k.c?L.cab.y-A.m.h(w.x,w.z):0),w.z)),K=w.r}),O.multiplyScalar(1/D.length);let $=k.c&&D.length==1?x[D[0].q].cab.clone():O;if(k.c&&D.length==1){let be=D[0],L=x[be.q].lugar(be,R,X.dur);$.x=Be($.x,L.x+e(L.r)*.12,.6),$.z=Be($.z,L.z+t(L.r)*.12,.6),$.y=x[be.q].ySu=Be(x[be.q].ySu??$.y,$.y,.25)}let oe=P.fija!==void 0?P.fija*n/180:K,me=oe+((P.giro??k.g)+(P.gira||0)*q)*n/180,z=Math.max(P.dist??k.d,P.libre?0:N(D,R,O,me,P.lente||k.l))*(1-(P.empuje||0)*Qt(q)),Se=(P.alto??k.y)+(P.sube||0)*Qt(q),Me=P.mira??k.m,xe=P.mano??0;y.fov=P.lente||k.l,y.aspect=a/o,y.updateProjectionMatrix(),y.position.set($.x+e(me)*z,$.y+Se,$.z+t(me)*z),P.quieta&&A.cq&&y.position.copy(A.cq),P.quieta&&!A.cq&&(A.cq=y.position.clone());let ye=A.m.h(y.position.x,y.position.z)+.25;y.position.y<ye&&(y.position.y=ye),y.position.x+=(e(R*1.9)+e(R*4.3)*.4)*.014*xe,y.position.y+=(e(R*2.3+1)+e(R*5.1)*.4)*.014*xe;let Re=r($.x,$.y+Me,$.z),Ue=(P.lado||0)*z*.25;Re.x+=t(me)*Ue,Re.z-=e(me)*Ue,y.lookAt(Re);let Ne=P.temblor||0;y.rotation.z+=(P.inclina||0)*n/180+(e(R*31)+e(R*23))*.004*Ne,y.rotation.x+=(e(R*37)+e(R*29))*.004*Ne,m.uniforms.foco.value=y.position.distanceTo(D.length==1?x[D[0].q].cab:Re),v.strength=X.brillo??(A.m.hielo?.05:A.m.p?.12:.2),m.uniforms.k.value=P.borroso??(k.c?.9:P.tipo=="general"?.15:.45)}await document.fonts.load("800 40px A");function ie(R){let P=A.e,X=A.m.H;if(A.te=R,P.huellas&&P.sigue){let D=P.actores.find(O=>O.q==P.sigue);P.huellas[2]=x[P.sigue].lugar(D,R,P.dur).z-.1}if(A.m.p){let D=P.actores.find(me=>i.personajes[me.q].farol),O=A.m.p,K=D&&x[D.q],$=D&&K.estado2,oe=D&&!($?.suelta||$?.apagado)&&!(D.desvanece&&R>D.desvanece[0]);if(O.gl.visible=!!oe,oe){let me=K.alto/150*1,z=K.v.scene.rotation.y,Se=K.mp[0]*.01*K.dir;O.gl.position.set(K.pos.x+t(z)*Se+e(z)*.08,K.pos.y+(-K.mp[1]*.01-.15),K.pos.z-e(z)*Se+t(z)*.08),O.gl.material.opacity=.46+.05*e(R*19),O.u.l.value.set(O.gl.position.x,O.gl.position.z,0,1)}else O.u.l.value.w=0}if(A.fx.forEach(D=>D.f(R+P.ini,y.position)),A.rayo?.(R),A.m.hielo&&(A.m.hielo.u.modo.value=P.huellas=="circulo"?1:P.huellas=="no"?2:0,A.m.hielo.luzF(P.faro===void 0?1:typeof P.faro=="number"?Mt(1-(R-P.faro)/.12)*1:1)),P.actores.forEach(D=>{x[D.q].v.scene.visible=!(D.sale&&R>=D.sale)}),A.m.anima(R+P.ini,y.position,P.actores.map(D=>x[D.q].pos)),g.uniforms.c.value.set(...X.gr),g.uniforms.vi.value=X.vi,g.uniforms.T.value=R%7,_.uniforms.T.value=R+P.ini,p.setRenderTarget(d),p.render(A.s,y),p.setRenderTarget(null),l.render(),u.globalAlpha=1,u.globalCompositeOperation="source-over",u.drawImage(h,0,0),P.destello!==void 0){let D=1-(R-P.destello)/.28;D>0&&D<=1&&(u.fillStyle=`rgba(255,255,255,${D*.85})`,u.fillRect(0,0,a,o))}if(P.velocidad)for(let D=0;D<26;D++){let O=ge(D+Math.floor(R*14)*3)*6.28,K=.52+ge(D+9)*.25,$=Math.hypot(a,o)*.5;u.strokeStyle=`rgba(255,255,255,${.12+ge(D)*.28})`,u.lineWidth=2+ge(D+2)*5,u.beginPath(),u.moveTo(a/2+t(O)*$*K*1.25,o/2+e(O)*$*K*1.25),u.lineTo(a/2+t(O)*$*1.2,o/2+e(O)*$*1.2),u.stroke()}let q=P.entra_negro?1-R/P.entra_negro:0,k=P.sale_negro?1-(P.dur-R)/P.sale_negro:0,W=Math.max(q,k);if(W>0&&(u.fillStyle=`rgba(0,0,0,${Mt(W)})`,u.fillRect(0,0,a,o)),P.letrero){let D=Math.min(a,o)/1080,O=1-(1-Mt(R/.3))**3;u.save(),u.translate(a/2,o*.085),u.globalAlpha=O,u.font=`800 ${58*D}px A`,u.textAlign="center",u.textBaseline="middle";let K=u.measureText(P.letrero).width+70*D;u.fillStyle="rgba(14,11,24,.86)",u.beginPath(),u.roundRect(-K/2,-52*D,K,104*D,26*D),u.fill(),u.fillStyle="#fff",u.fillText(P.letrero,0,4*D),u.restore()}if(i.reloj&&!P.sin_reloj){let D=Math.max(0,i.reloj.desde-(R+P.ini-(i.reloj.inicio||0))),O=Math.ceil(D),K=Math.min(a,o)/1080,$=O<=10;if(O<=i.reloj.desde){u.save(),u.translate(a/2,o*.115);let oe=$?1+.07*Math.max(0,1-(O-D)%1*4):1;u.scale(oe,oe),u.fillStyle=$?"rgba(190,16,24,.92)":"rgba(12,10,24,.78)",u.beginPath(),u.roundRect(-150*K,-66*K,300*K,132*K,30*K),u.fill(),u.fillStyle="#fff",u.font=`800 ${100*K}px A`,u.textAlign="center",u.textBaseline="middle",u.fillText("0:"+String(O).padStart(2,"0"),0,6*K),u.restore()}}if(i.subtitulos!==!1){let D=P.dialogos.find(O=>R>=O.t&&R<O.t+O.dur+.35);if(D){let O=Math.min(a,o)/1080*(i.letra||62);u.font=`800 ${O}px A`,u.textAlign="center",u.textBaseline="middle";let K=[""];D.txt.split(" ").forEach(oe=>{let me=(K.at(-1)+" "+oe).trim();u.measureText(me).width>a*.84?K.push(oe):K[K.length-1]=me});let $=1-(1-Mt((R-D.t)/.14))**3;u.save(),u.translate(a/2,o*(i.subt_y||.77)),u.scale(.85+.15*$,.85+.15*$),u.globalAlpha=$,K.forEach((oe,me)=>{let z=me*O*1.17;u.lineJoin="round",u.lineWidth=O*.24,u.strokeStyle="rgba(12,8,26,.92)",u.strokeText(oe,0,z),u.fillStyle=i.personajes[D.q]?.letra||"#fff",u.fillText(oe,0,z)}),u.restore()}}}return{esc:S,FPS:c,total:E,out:f,entra:B,mueve:I,pinta:ie}}var Ru=["normal","miedo","susto","triste","llanto","rabia","sonrisa","fantasma"],Pu=["normal","cansado","sigilo","apurado","alegre","orgulloso","cojo"],Ev=["paramo","hielo","bosque","pueblo","playa","pradera","arbol"];var Jt=i=>({tipo:"general",fija:0,borroso:.28,...i}),Cu=i=>[60*i,-55,120],gr={camina:{n:[1,2],que:"camina hacia la cámara",f:(i,e,t)=>{let n={cansado:.5,cojo:.5,sigilo:.55,apurado:1.5}[t.andar]||.95,s=(r,a,o,c)=>({q:r,camino:1,accion:"caminar",andar:t.andar,de:[a,o],a:[a,o+n*e],...c?{luz:Cu(1)}:{}});return i[1]?{camara:Jt({giro:22,gira:-10,dist:4.6,alto:1.3,mira:1.18,lente:40}),actores:[s(i[0],.55,-9),s(i[1],-.5,-9.2,1)]}:{fx:["polvo"],camara:Jt({giro:3,dist:5,alto:1.5,mira:1.5,lente:46,empuje:.08}),actores:[s(i[0],0,-9)]}}},lado:{n:[1,2],que:"camina y se ve de lado",f:(i,e,t)=>{let n={cansado:.5,cojo:.5,sigilo:.55,apurado:1.5}[t.andar]||.95;return{camara:Jt({giro:78,dist:i[1]?7.2:4.6,alto:1.2,mira:.98,lente:36}),actores:i.map((s,r)=>({q:s,camino:1,accion:"caminar",andar:t.andar,de:[0,-9-r*1.25],a:[0,-9-r*1.25+n*e]}))}}},espaldas:{n:[1,2],que:"se aleja, se ve de espaldas",f:(i,e,t)=>({camara:Jt({giro:180,dist:5.2,alto:1.3,mira:1.1,lente:38}),actores:i.map((n,s)=>({q:n,camino:1,accion:"caminar",andar:t.andar,de:[i[1]?s?-.45:.5:0,-9],a:[i[1]?s?-.45:.5:0,-9+.95*e]}))})},corre:{n:[1,2],que:"corre hacia la cámara",f:(i,e)=>({camara:Jt({sobre:[i[0]],giro:14,gira:-16,dist:i[1]?5.4:4.3,alto:1.2,mira:1.15,lente:42}),actores:i.map((t,n)=>({q:t,camino:1,accion:"correr",de:[i[1]?n?-.6:.5:0,-18-n*1.4],a:[i[1]?n?-.6:.5:0,-18-n*1.4+3.7*e],cara:"susto"}))})},corre_lado:{n:[1,2],que:"corre y se ve de lado",f:(i,e)=>({camara:Jt({giro:80,dist:i[1]?7.8:5,alto:1.4,mira:.98,lente:36}),actores:i.map((t,n)=>({q:t,camino:1,accion:"correr",de:[0,-17-n*1.6],a:[0,-17-n*1.6+3.3*e],cara:"susto"}))})},aparece:{n:[2],que:"el primero camina y se frena; el segundo está quieto atrás, entre la neblina",f:(i,e)=>({camara:Jt({sobre:[i[0]],giro:8,dist:3.2,alto:1.35,mira:1.22,lente:40,lado:-.28}),actores:[{q:i[0],camino:1,ruta:[[0,0,-5.4],[1.9,0,-3.4],[e,0,-3.4]],accion:"caminar",cambios:[{t:1.9,accion:"quieto",cara:"miedo"}]},{q:i[1],camino:1,de:[-1.75,-8.6],accion:"quieto",cara:"fantasma",fijo:1}]})},medio:{n:[1],que:"plano medio de una persona que habla",f:i=>({camara:Jt({sobre:[i[0]],giro:-6,dist:3.1,alto:1.25,mira:1.12,lente:36,empuje:.16}),actores:[{q:i[0],camino:1,de:[0,-7],accion:"quieto",luz:[70,-60,120]}]})},cara:{n:[1],que:"primer plano de la cara, para la emoción",f:i=>({camara:Jt({sobre:[i[0]],giro:6,dist:2,alto:1.2,mira:1.08,lente:35,empuje:.16}),actores:[{q:i[0],camino:1,de:[.3,-5],accion:"quieto",luz:[60,-55,120]}]})},dos:{n:[2],que:"dos personas frente a frente",f:(i,e,t)=>({...t.cruz?{cruz:1}:{},camara:Jt({sobre:i,giro:0,lado:t.cruz?-.25:0,dist:5,alto:1.3,mira:1.15,lente:t.cruz?46:40}),actores:[{q:i[0],camino:1,de:[-.05,3.9],accion:"quieto",dir:1},{q:i[1],camino:1,de:[1.2,3.7],accion:"quieto",dir:-1,luz:Cu(-1)}]})},huellas:{n:[2],que:"desde arriba: los dos caminan y solo el segundo deja huellas",f:(i,e)=>({huellas:[-.5,-30,-5.2],sigue:i[1],camara:Jt({sobre:i,giro:-4,dist:4.2,alto:3.9,mira:-.35,lente:52,borroso:.05}),actores:[{q:i[0],camino:1,ruta:[[0,.55,-7.4],[1.5,.55,-5.6],[e,.55,-5.6]],accion:"caminar",cambios:[{t:1.5,accion:"mira_abajo",cara:"miedo"}]},{q:i[1],camino:1,ruta:[[0,-.5,-7.1],[1.6,-.5,-5.2],[e,-.5,-5.2]],accion:"caminar",cambios:[{t:1.6,accion:"quieto"}],luz:[60,-50,120]}]})},tumba:{n:[1],que:"alumbra una cruz con un nombre",f:i=>({cruz:1,camara:Jt({sobre:[i[0]],giro:0,lado:-.62,dist:5.7,alto:1.35,mira:1.02,lente:46,empuje:.12}),actores:[{q:i[0],camino:1,de:[.45,3.1],accion:"alumbra",cara:"miedo",dir:-1}]})},flota:{n:[1],que:"flota hacia la cámara con los ojos negros: el susto fuerte",f:i=>({camara:Jt({sobre:[i[0]],giro:0,dist:4.2,alto:1.05,mira:1.2,lente:36,empuje:.34}),actores:[{q:i[0],camino:1,de:[0,-9],accion:"quieto",cara:"fantasma",flota:1,inclina:14,viento:1.4,fijo:1}]})},desvanece:{n:[1,2],que:"el primero se vuelve neblina y desaparece",f:(i,e,t)=>({...t.cruz?{cruz:1}:{},camara:Jt({sobre:i,giro:0,lado:t.cruz&&i[1]?-.25:0,dist:5,alto:1.3,mira:1.15,lente:46}),actores:[{q:i[0],camino:1,de:[-.05,3.9],accion:"quieto",dir:1,desvanece:[Math.max(1.4,e-2.5),1.6]},...i[1]?[{q:i[1],camino:1,de:[1.2,3.7],accion:"quieto",dir:-1,luz:[-60,-55,90]}]:[]]})},otros:{n:[1],que:"detrás de la persona se prenden muchos faroles: final abierto",f:(i,e,t)=>({...t.cruz?{cruz:1}:{},otros:1.1,camara:Jt({sobre:[i[0]],giro:2,dist:4.6,alto:1.4,mira:1.35,lente:46,borroso:.06,empuje:.07}),actores:[{q:i[0],camino:1,de:[.5,3.7],accion:"quieto",dir:1}]})}},$n=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),Iu={negro:"#1a1324",cafe:"#4a2c1c",castano:"#5a3520",rubio:"#c89a4a",mono:"#c89a4a",rojo:"#a8242e",canoso:"#9a98a8",gris:"#8a8a98",blanco:"#eef1fb",azul:"#3a5aa8",verde:"#3a7a58",amarillo:"#d8a838",morado:"#6a4a9a",rosado:"#e0a0b4",naranja:"#c8642c"},Av=i=>/^#[0-9a-f]{6}$/i.test(i||"")?i:Iu[$n(i||"")];function Lu(i,e){let t=0,n={titulo:"Sin título",gancho:"",ancho:1080,alto:1920,fps:30,subt_y:.83,personajes:{},escenas:[]},s=[],r=f=>$n(f).replace(/[^a-z0-9]+/g,"_"),a="paramo",o="noche",c=null,h=[];for(let f of String(i).replace(/```\w*|\*\*/g,"").split(/\r?\n/)){if(f=f.trim(),!f)continue;let u;if(u=f.match(/^T[IÍ]TULO\s*:\s*(.+)/i))n.titulo=u[1];else if(u=f.match(/^TEMA\s*:\s*(.+)/i))n.tema=u[1];else if(u=f.match(/^GANCHO\s*:\s*(.+)/i))n.gancho=u[1];else if(u=f.match(/^CRUZ\s*:\s*(.+)/i)){let p=u[1].split("|");n.cruz=p[0].trim(),/sin prendas/i.test(u[1])&&(n.prendas=0)}else if(u=f.match(/^LUGAR\s*:\s*(.+)/i)){let p=u[1].split("|").map($n);Ev.includes(p[0])?a=p[0]:s.push("no existe el lugar «"+p[0]+"»"),p[1]&&(o=p[1])}else if(u=f.match(/^PERSONA\s*:\s*(.+)/i)){let p=u[1].split("|").map(v=>v.trim()),d=/mujer|chica|nina|senora/.test($n(p[1]||"")),l=/nin[ao]/.test($n(p[1]||"")),m={nombre:p[0],pro:d?"chica":"arriero",alto:d?l?1.12:1.36:l?1.14:1.52,letra:d?"#dfe6ff":"#ffd98a",gen:d?"f":"m"};d||(m.farol=/sin farol/i.test(u[1])?0:1,l&&(m.bigote=0,m.sombrero=0,m.farol=0));for(let v of p.slice(2)){let g=$n(v),_;if(/^sin sombrero/.test(g))m.sombrero=0;else if(/^sin bigote/.test(g))m.bigote=0;else if(_=g.match(/^(pelo|vestido|cinta|ruana|sombrero)\s+(.+)/)){let x=Av(_[2]);x?_[1]=="ruana"?m.ruana=[x,x,"#d9cdb8","#a33a2c"]:_[1]=="sombrero"?m.sombrero=[x,x,"#1a1216"]:m[_[1]]=x:s.push("no conozco el color «"+_[2]+"»")}}n.personajes[r(p[0])]=m}else if(u=f.match(/^TOMA\s*:\s*(.+)/i)){let p=u[1].split("|").map(l=>l.trim()),d=$n(p[0]).replace(/\s+/g,"_");c={pl:d,a:(p[1]||"").split(/\s*(?:,|\+|\by\b)\s*/i).filter(Boolean).map(r),o:{},d:[],L:a,H:o};for(let l of p.slice(2)){let m=$n(l);Pu.includes(m)?c.o.andar=m:m=="cruz"?c.o.cruz=1:/^[\d.,]+\s*s?$/.test(m)?c.seg=parseFloat(m.replace(",",".")):s.push("no entiendo «"+l+"» en la toma")}gr[d]?gr[d].n.includes(c.a.length)||s.push("el plano «"+d+"» lleva "+gr[d].n.join(" o ")+" persona(s)"):s.push("no existe el plano «"+p[0]+"»"),h.push(c)}else if(u=f.match(/^([^(:]{1,24})\(([^)]*)\)\s*:\s*(.+)/)){let p=r(u[1]),d=$n(u[2]);if(!c){s.push("hay un diálogo antes de la primera TOMA");continue}n.personajes[p]||s.push("no conozco a «"+u[1].trim()+"»"),Ru.includes(d)||s.push("no existe la cara «"+u[2]+"»"),c.d.push({q:p,cara:d,dur:e?.[t++],txt:u[3].replace(/^["«]|["»]$/g,"").trim()})}else s.push("no entiendo el renglón «"+f.slice(0,50)+"»")}for(let f of h){let u=gr[f.pl];if(!u||!u.n.includes(f.a.length)||f.a.some(v=>!n.personajes[v])){f.a.forEach(v=>n.personajes[v]||s.push("no conozco a «"+v+"»"));continue}let p=f.pl=="otros"?2.4:f.pl=="aparece"||f.pl=="huellas"?1.5:.4,d=f.d.map(v=>{let g=v.dur||Math.max(1,v.txt.length*.075),_={q:v.q,t:+p.toFixed(2),txt:v.txt,cara:v.cara,dur:+g.toFixed(2)};return p+=g+.35,_}),l=+Math.max(f.seg||0,{corre:3.4,corre_lado:3.2,desvanece:4.2,otros:5.2,aparece:4,huellas:4.2,flota:3.2}[f.pl]||2.8,d.length?p+.35:0).toFixed(2),m={lugar:f.L,hora:f.H,dur:l,plano:f.pl,...u.f(f.a,l,f.o),dialogos:d};for(let v of d){let g=m.actores.find(_=>_.q==v.q);g&&(g.fijo||(!g.cambios&&v==d[0]?g.cara=v.cara:(g.cambios=g.cambios||[]).push({t:v.t,cara:v.cara})))}for(let v of m.actores)v.cara=v.cara||"normal",v.cambios?.sort((g,_)=>g.t-_.t);n.escenas.push(m)}return n.escenas.length&&(n.escenas.at(-1).sale_negro=.35),n.raro=s,n}function Du(i){let e=0,t=0;return i.escenas.flatMap(n=>{let s=n.dialogos.map(r=>({i:t++,persona:i.personajes[r.q].nombre,gen:i.personajes[r.q].gen,cara:r.cara,txt:r.txt,t:+(e+r.t).toFixed(3),dur:r.dur}));return e+=n.dur,s})}function Uu(i,e=60){let t=[...new Set(i.raro)].slice(0,5),n=i.escenas,s=n.reduce((a,o)=>a+o.dur,0),r=n.flatMap(a=>a.dialogos);i.tema||t.push("falta el TEMA en una sola frase"),n.length<6&&t.push("faltan tomas: mínimo 6"),s<e*.7&&t.push("dura "+s.toFixed(0)+" s y debe durar cerca de "+e),s>e*1.35&&t.push("dura "+s.toFixed(0)+" s: recorta a "+e),n[0]?.dialogos.length||t.push("la primera toma debe abrir con un diálogo que plantee el peligro");for(let a of r)a.txt.split(/\s+/).length>13&&t.push("frase muy larga: «"+a.txt.slice(0,40)+"…»");for(let a=1;a<n.length;a++)n[a].plano==n[a-1].plano&&t.push("dos tomas seguidas con el plano «"+n[a].plano+"»");return n.some(a=>a.cruz)&&!i.cruz&&t.push("falta el renglón CRUZ: con el nombre"),t.slice(0,6).join("; ")}function Nu(i,e=60,t=[]){return`Escribe una historia corta para un video vertical de ${e} segundos con monigotes animados. Tema: ${i}.

CÓMO DEBE SER
- Primero piensa el TEMA en una frase: quién quiere qué, qué se lo impide y qué descubre. Si no cabe en una frase, no se entiende.
- La primera frase plantea el peligro o el misterio completo. Nada de saludos ni introducción.
- Cada dato que importe al final se muestra antes. Cerca de la mitad algo empeora; hacia el final hay un giro que cambia lo que se creía; la última frase deja una pregunta abierta.
- Sin narrador: solo hablan los personajes, con frases de máximo 12 palabras, como habla la gente en Colombia. Lo que dicen se tiene que ver en la toma.
- Miedo de ambiente y de giro: sin sangre, sin armas, sin gritos largos, sin groserías.
${t.length?"- Ya se hicieron, no las repitas: "+t.slice(-60).join("; ")+`
`:""}
FORMATO EXACTO (sin nada más)
TITULO: …
TEMA: …
GANCHO: …
CRUZ: nombre que se lee en la tumba (solo si usas cruz)
LUGAR: paramo | noche
PERSONA: Nombre | hombre, mujer, niño o niña | pelo negro | vestido blanco | cinta rojo   (hombres: ruana, sombrero, sin sombrero, sin bigote, sin farol)
TOMA: plano | Nombre o Nombre, Nombre | opciones
NOMBRE (cara): lo que dice

PLANOS: ${Object.entries(gr).map(([n,s])=>`${n} (${s.n.join(" o ")}): ${s.que}`).join("; ")}.
Opciones: una manera de caminar (${Pu.join(", ")}) o la palabra cruz si la tumba debe verse.
CARAS: ${Ru.join(", ")}.
COLORES: ${Object.keys(Iu).join(", ")}.
De 10 a 15 tomas, máximo 3 personas, nunca dos tomas seguidas con el mismo plano.`}var It=null,$a=-1,Cs=-1;var Cv=i=>{let e=It.esc.length-1;for(;e>0&&i<It.esc[e].ini;)e--;return e};function Fu(i){i=Math.max(0,Math.min(It.total-.001,i));let e=Cv(i),t=It.esc[e],n=Math.round((i-t.ini)*It.FPS);(e!=$a||n<Cs||n>Cs+12)&&(It.entra(e),$a=e,Cs=Math.max(-1,n-20));for(let s=Cs+1;s<=n;s++)It.mueve(s/It.FPS,1/It.FPS);return Cs=n,It.pinta(n/It.FPS),It.out.transferToImageBitmap()}var Rv=()=>{let i=new OffscreenCanvas(36,64),e=i.getContext("2d");e.drawImage(It.out,0,0,36,64);let t=e.getImageData(0,0,36,64).data,n=[],s=0;for(let r=0;r<t.length;r+=4){let a=.3*t[r]+.59*t[r+1]+.11*t[r+2];n.push(a),s+=a}return s/=n.length,Math.sqrt(n.reduce((r,a)=>r+(a-s)**2,0)/n.length)};self.onmessage=async i=>{let e=i.data,t=self.puerto||(self.puerto=i.ports&&i.ports[0]);if(e.puerto){t.onmessage=self.onmessage;return}let n=(s,r)=>t.postMessage({id:e.id,...s},r||[]);try{if(e.k=="lee"){let s=Lu(e.texto,e.durs),r=Uu(s,e.seg||60);delete s.raro,n({ok:1,guion:s,er:r,voces:Du(s),total:s.escenas.reduce((a,o)=>a+o.dur,0)})}else if(e.k=="pedido")n({ok:1,texto:Nu(e.tema,e.seg||60,e.no||[])});else if(e.k=="prepara"){if(e.letra){let r=new FontFace("A",e.letra,{weight:"800"});await r.load(),self.fonts.add(r)}let s={...e.guion,ancho:e.w,alto:e.h};e.subtitulos===!1&&(s.subtitulos=!1),It=await Au(s),$a=-1,Cs=-1,n({ok:1,total:It.total,fps:It.FPS,escenas:It.esc.map(r=>({ini:r.ini,dur:r.dur}))})}else if(e.k=="cuadro"){let s=Fu(e.t);n({b:s,er:""},[s])}else if(e.k=="revisa"){let s=[];for(let r of It.esc){let a="";try{Fu(r.ini+r.dur*.5),It.pinta(r.dur*.5),Rv()<6&&(a="la imagen sale casi vacía")}catch(o){a=String(o.message||o)}s.push(a)}$a=-1,n({ok:1,er:s})}}catch(s){n({err:String(s.message||s)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
