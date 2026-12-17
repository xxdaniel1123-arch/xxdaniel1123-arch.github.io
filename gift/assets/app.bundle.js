var dy=0,$m=1,fy=2;var Ag=1,py=2,ks=3,Mr=0,yi=1,jn=2;var vs=0,ra=1,xn=2,qm=3,Ym=4,my=5,jr=100,gy=101,vy=102,jm=103,Zm=104,_y=200,yy=201,xy=202,My=203,Fd=204,Bd=205,by=206,Sy=207,Ey=208,wy=209,Ty=210,Ay=211,Ry=212,Cy=213,Py=214,Ly=0,Iy=1,Ny=2,Vc=3,Dy=4,Uy=5,Oy=6,Fy=7,Pf=0,By=1,ky=2,yr=0,Lf=1,If=2,Nf=3,ao=4,zy=5,Df=6;var Rg=300,la=301,ca=302,kd=303,zd=304,Eh=306,pl=1e3,Ri=1001,Hd=1002,ci=1003,Km=1004;var td=1005;var ki=1006,Hy=1007;var ml=1008;var xr=1009,Gy=1010,Vy=1011,Uf=1012,Cg=1013,vr=1014,_r=1015,is=1016,Pg=1017,Lg=1018,Jr=1020,Wy=1021,ns=1023,Xy=1024,$y=1025,Qr=1026,ha=1027,qy=1028,Ig=1029,Yy=1030,Ng=1031,Dg=1033,nd=33776,id=33777,sd=33778,rd=33779,Jm=35840,Qm=35841,e0=35842,t0=35843,Ug=36196,n0=37492,i0=37496,s0=37808,r0=37809,o0=37810,a0=37811,l0=37812,c0=37813,h0=37814,u0=37815,d0=37816,f0=37817,p0=37818,m0=37819,g0=37820,v0=37821,od=36492,_0=36494,y0=36495,jy=36283,x0=36284,M0=36285,b0=36286;var Wc=2300,Xc=2301,ad=2302,S0=2400,E0=2401,w0=2402;var Og=3e3,eo=3001,Zy=3200,Ky=3201,Of=0,Jy=1,zi="",$t="srgb",Ws="srgb-linear",Ff="display-p3",wh="display-p3-linear",$c="linear",Zt="srgb",qc="rec709",Yc="p3";var Uo=7680;var T0=519,Qy=512,ex=513,tx=514,Fg=515,nx=516,ix=517,sx=518,rx=519,Gd=35044,Th=35048;var A0="300 es",Vd=1035,Gs=2e3,jc=2001,br=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ld=Math.PI/180,Wd=180/Math.PI;function Vs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[t&255]+ti[t>>8&255]+ti[t>>16&255]+ti[t>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[n&63|128]+ti[n>>8&255]+"-"+ti[n>>16&255]+ti[n>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function qn(t,e,n){return Math.max(e,Math.min(n,t))}function ox(t,e){return(t%e+e)%e}function cd(t,e,n){return(1-n)*t+n*e}function R0(t){return(t&t-1)===0&&t!==0}function Xd(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Hs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Kt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var _e=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class t{constructor(e,n,i,s,r,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],v=s[3],m=s[6],M=s[1],y=s[4],A=s[7],I=s[2],D=s[5],L=s[8];return r[0]=o*_+a*M+l*I,r[3]=o*v+a*y+l*D,r[6]=o*m+a*A+l*L,r[1]=c*_+h*M+u*I,r[4]=c*v+h*y+u*D,r[7]=c*m+h*A+u*L,r[2]=d*_+p*M+g*I,r[5]=d*v+p*y+g*D,r[8]=d*m+p*A+g*L,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*n-s*l)*_,e[5]=(s*r-a*n)*_,e[6]=p*_,e[7]=(i*l-c*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(hd.makeScale(e,n)),this}rotate(e){return this.premultiply(hd.makeRotation(-e)),this}translate(e,n){return this.premultiply(hd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hd=new Rt;function Bg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function gl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ax(){let t=gl("canvas");return t.style.display="block",t}var C0={};function cl(t){t in C0||(C0[t]=!0,console.warn(t))}var P0=new Rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),L0=new Rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),uc={[Ws]:{transfer:$c,primaries:qc,toReference:t=>t,fromReference:t=>t},[$t]:{transfer:Zt,primaries:qc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[wh]:{transfer:$c,primaries:Yc,toReference:t=>t.applyMatrix3(L0),fromReference:t=>t.applyMatrix3(P0)},[Ff]:{transfer:Zt,primaries:Yc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(L0),fromReference:t=>t.applyMatrix3(P0).convertLinearToSRGB()}},lx=new Set([Ws,wh]),Gt={enabled:!0,_workingColorSpace:Ws,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!lx.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=uc[e].toReference,s=uc[n].fromReference;return s(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return uc[t].primaries},getTransfer:function(t){return t===zi?$c:uc[t].transfer}};function oa(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ud(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Oo,Zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Oo===void 0&&(Oo=gl("canvas")),Oo.width=e.width,Oo.height=e.height;let i=Oo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Oo}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=gl("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oa(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(oa(n[i]/255)*255):n[i]=oa(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cx=0,Kc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Vs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dd(s[o].image)):r.push(dd(s[o]))}else r=dd(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function dd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Zc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hx=0,Ci=class t extends br{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ri,s=Ri,r=ki,o=ml,a=ns,l=xr,c=t.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Vs(),this.name="",this.source=new Kc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(cl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===eo?$t:zi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pl:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pl:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return cl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$t?eo:Og}set encoding(e){cl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===eo?$t:zi}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Rg;Ci.DEFAULT_ANISOTROPY=1;var $n=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],v=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,A=(p+1)/2,I=(m+1)/2,D=(h+d)/4,L=(u+_)/4,X=(g+v)/4;return y>A&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=D/i,r=L/i):A>I?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=D/s,r=X/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=X/r),this.set(i,s,r,n),this}let M=Math.sqrt((v-g)*(v-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(v-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$d=class extends br{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new $n(0,0,e,n),this.scissorTest=!1,this.viewport=new $n(0,0,e,n);let s={width:e,height:n,depth:1};i.encoding!==void 0&&(cl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===eo?$t:zi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ci(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Kc(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends $d{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Jc=class extends Ci{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qd=class extends Ci{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let v=1-a,m=l*d+c*p+h*g+u*_,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let I=Math.sqrt(y),D=Math.atan2(I,m*M);v=Math.sin(v*D)/I,a=Math.sin(a*D)/I}let A=a*M;if(l=l*v+d*A,c=c*v+p*A,h=h*v+g*A,u=u*v+_*A,v===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[n]=a*g+h*u+l*p-c*d,e[n+1]=l*g+h*d+c*u-a*p,e[n+2]=c*g+h*p+a*d-l*u,e[n+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(I0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(I0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fd.copy(this).projectOnVector(e),this.sub(fd)}reflect(e){return this.sub(fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new O,I0=new ss,Xs=class{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Qi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Qi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Qi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dc.copy(i.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),fc.subVectors(this.max,el),Fo.subVectors(e.a,el),Bo.subVectors(e.b,el),ko.subVectors(e.c,el),dr.subVectors(Bo,Fo),fr.subVectors(ko,Bo),Wr.subVectors(Fo,ko);let n=[0,-dr.z,dr.y,0,-fr.z,fr.y,0,-Wr.z,Wr.y,dr.z,0,-dr.x,fr.z,0,-fr.x,Wr.z,0,-Wr.x,-dr.y,dr.x,0,-fr.y,fr.x,0,-Wr.y,Wr.x,0];return!pd(n,Fo,Bo,ko,fc)||(n=[1,0,0,0,1,0,0,0,1],!pd(n,Fo,Bo,ko,fc))?!1:(pc.crossVectors(dr,fr),n=[pc.x,pc.y,pc.z],pd(n,Fo,Bo,ko,fc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ds=[new O,new O,new O,new O,new O,new O,new O,new O],Qi=new O,dc=new Xs,Fo=new O,Bo=new O,ko=new O,dr=new O,fr=new O,Wr=new O,el=new O,fc=new O,pc=new O,Xr=new O;function pd(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Xr.fromArray(t,r);let a=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),l=e.dot(Xr),c=n.dot(Xr),h=i.dot(Xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ux=new Xs,tl=new O,md=new O,Zn=class{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):ux.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);let n=tl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(tl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(md)),this.expandByPoint(tl.copy(e.center).sub(md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Us=new O,gd=new O,mc=new O,pr=new O,vd=new O,gc=new O,_d=new O,Qc=class{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Us.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,n),Us.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){gd.copy(e).add(n).multiplyScalar(.5),mc.copy(n).sub(e).normalize(),pr.copy(this.origin).sub(gd);let r=e.distanceTo(n)*.5,o=-this.direction.dot(mc),a=pr.dot(this.direction),l=-pr.dot(mc),c=pr.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gd).addScaledVector(mc,d),p}intersectSphere(e,n){Us.subVectors(e.center,this.origin);let i=Us.dot(this.direction),s=Us.dot(Us)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,n,i,s,r){vd.subVectors(n,e),gc.subVectors(i,e),_d.crossVectors(vd,gc);let o=this.direction.dot(_d),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);let l=a*this.direction.dot(gc.crossVectors(pr,gc));if(l<0)return null;let c=a*this.direction.dot(vd.cross(pr));if(c<0||l+c>o)return null;let h=-a*pr.dot(_d);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class t{constructor(e,n,i,s,r,o,a,l,c,h,u,d,p,g,_,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,h,u,d,p,g,_,v)}set(e,n,i,s,r,o,a,l,c,h,u,d,p,g,_,v){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/zo.setFromMatrixColumn(e,0).length(),r=1/zo.setFromMatrixColumn(e,1).length(),o=1/zo.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=p+g*c,n[5]=d-_*c,n[9]=-a*l,n[2]=_-d*c,n[6]=g+p*c,n[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;n[0]=d+_*a,n[4]=g*a-p,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=p*a-g,n[6]=_+d*a,n[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;n[0]=d-_*a,n[4]=-o*u,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;n[0]=l*h,n[4]=g*c-p,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=_-d*u,n[8]=g*u+p,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*u+g,n[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=o*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=a*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dx,e,fx)}lookAt(e,n,i){let s=this.elements;return Ti.subVectors(e,n),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),mr.crossVectors(i,Ti),mr.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),mr.crossVectors(i,Ti)),mr.normalize(),vc.crossVectors(Ti,mr),s[0]=mr.x,s[4]=vc.x,s[8]=Ti.x,s[1]=mr.y,s[5]=vc.y,s[9]=Ti.y,s[2]=mr.z,s[6]=vc.z,s[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],v=i[10],m=i[14],M=i[3],y=i[7],A=i[11],I=i[15],D=s[0],L=s[4],X=s[8],b=s[12],w=s[1],K=s[5],se=s[9],he=s[13],k=s[2],q=s[6],ie=s[10],ce=s[14],le=s[3],ae=s[7],ue=s[11],ge=s[15];return r[0]=o*D+a*w+l*k+c*le,r[4]=o*L+a*K+l*q+c*ae,r[8]=o*X+a*se+l*ie+c*ue,r[12]=o*b+a*he+l*ce+c*ge,r[1]=h*D+u*w+d*k+p*le,r[5]=h*L+u*K+d*q+p*ae,r[9]=h*X+u*se+d*ie+p*ue,r[13]=h*b+u*he+d*ce+p*ge,r[2]=g*D+_*w+v*k+m*le,r[6]=g*L+_*K+v*q+m*ae,r[10]=g*X+_*se+v*ie+m*ue,r[14]=g*b+_*he+v*ce+m*ge,r[3]=M*D+y*w+A*k+I*le,r[7]=M*L+y*K+A*q+I*ae,r[11]=M*X+y*se+A*ie+I*ue,r[15]=M*b+y*he+A*ce+I*ge,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],v=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+_*(+n*l*p-n*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+v*(+n*c*u-n*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+m*(-s*a*h-n*l*u+n*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],v=e[14],m=e[15],M=u*v*c-_*d*c+_*l*p-a*v*p-u*l*m+a*d*m,y=g*d*c-h*v*c-g*l*p+o*v*p+h*l*m-o*d*m,A=h*_*c-g*u*c+g*a*p-o*_*p-h*a*m+o*u*m,I=g*u*l-h*_*l-g*a*d+o*_*d+h*a*v-o*u*v,D=n*M+i*y+s*A+r*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return e[0]=M*L,e[1]=(_*d*r-u*v*r-_*s*p+i*v*p+u*s*m-i*d*m)*L,e[2]=(a*v*r-_*l*r+_*s*c-i*v*c-a*s*m+i*l*m)*L,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*L,e[4]=y*L,e[5]=(h*v*r-g*d*r+g*s*p-n*v*p-h*s*m+n*d*m)*L,e[6]=(g*l*r-o*v*r-g*s*c+n*v*c+o*s*m-n*l*m)*L,e[7]=(o*d*r-h*l*r+h*s*c-n*d*c-o*s*p+n*l*p)*L,e[8]=A*L,e[9]=(g*u*r-h*_*r-g*i*p+n*_*p+h*i*m-n*u*m)*L,e[10]=(o*_*r-g*a*r+g*i*c-n*_*c-o*i*m+n*a*m)*L,e[11]=(h*a*r-o*u*r-h*i*c+n*u*c+o*i*p-n*a*p)*L,e[12]=I*L,e[13]=(h*_*s-g*u*s+g*i*d-n*_*d-h*i*v+n*u*v)*L,e[14]=(g*a*s-o*_*s-g*i*l+n*_*l+o*i*v-n*a*v)*L,e[15]=(o*u*s-h*a*s+h*i*l-n*u*l-o*i*d+n*a*d)*L,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,_=o*h,v=o*u,m=a*u,M=l*c,y=l*h,A=l*u,I=i.x,D=i.y,L=i.z;return s[0]=(1-(_+m))*I,s[1]=(p+A)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(p-A)*D,s[5]=(1-(d+m))*D,s[6]=(v+M)*D,s[7]=0,s[8]=(g+y)*L,s[9]=(v-M)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=zo.set(s[0],s[1],s[2]).length(),o=zo.set(s[4],s[5],s[6]).length(),a=zo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],es.copy(this);let c=1/r,h=1/o,u=1/a;return es.elements[0]*=c,es.elements[1]*=c,es.elements[2]*=c,es.elements[4]*=h,es.elements[5]*=h,es.elements[6]*=h,es.elements[8]*=u,es.elements[9]*=u,es.elements[10]*=u,n.setFromRotationMatrix(es),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=Gs){let l=this.elements,c=2*r/(n-e),h=2*r/(i-s),u=(n+e)/(n-e),d=(i+s)/(i-s),p,g;if(a===Gs)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===jc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=Gs){let l=this.elements,c=1/(n-e),h=1/(i-s),u=1/(o-r),d=(n+e)*c,p=(i+s)*h,g,_;if(a===Gs)g=(o+r)*u,_=-2*u;else if(a===jc)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},zo=new O,es=new hn,dx=new O(0,0,0),fx=new O(1,1,1),mr=new O,vc=new O,Ti=new O,N0=new hn,D0=new ss,eh=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return N0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(N0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return D0.setFromEuler(this),this.setFromQuaternion(D0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};eh.DEFAULT_ORDER="XYZ";var th=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},px=0,U0=new O,Ho=new ss,Os=new hn,_c=new O,nl=new O,mx=new O,gx=new ss,O0=new O(1,0,0),F0=new O(0,1,0),B0=new O(0,0,1),vx={type:"added"},_x={type:"removed"},Fn=class t extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new O,n=new eh,i=new ss,s=new O(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Rt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ho.setFromAxisAngle(e,n),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(e,n){return Ho.setFromAxisAngle(e,n),this.quaternion.premultiply(Ho),this}rotateX(e){return this.rotateOnAxis(O0,e)}rotateY(e){return this.rotateOnAxis(F0,e)}rotateZ(e){return this.rotateOnAxis(B0,e)}translateOnAxis(e,n){return U0.copy(e).applyQuaternion(this.quaternion),this.position.add(U0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(O0,e)}translateY(e){return this.translateOnAxis(F0,e)}translateZ(e){return this.translateOnAxis(B0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?_c.copy(e):_c.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(nl,_c,this.up):Os.lookAt(_c,nl,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),Ho.setFromRotationMatrix(Os),this.quaternion.premultiply(Ho.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(vx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(_x)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,e,mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new O(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ts=new O,Fs=new O,yd=new O,Bs=new O,Go=new O,Vo=new O,k0=new O,xd=new O,Md=new O,bd=new O,yc=!1,Kr=class t{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ts.subVectors(e,n),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ts.subVectors(s,n),Fs.subVectors(i,n),yd.subVectors(e,n);let o=ts.dot(ts),a=ts.dot(Fs),l=ts.dot(yd),c=Fs.dot(Fs),h=Fs.dot(yd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getUV(e,n,i,s,r,o,a,l){return yc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),yc=!0),this.getInterpolation(e,n,i,s,r,o,a,l)}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static isFrontFacing(e,n,i,s){return ts.subVectors(i,n),Fs.subVectors(e,n),ts.cross(Fs).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),ts.cross(Fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,s,r){return yc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),yc=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,o,a;Go.subVectors(s,i),Vo.subVectors(r,i),xd.subVectors(e,i);let l=Go.dot(xd),c=Vo.dot(xd);if(l<=0&&c<=0)return n.copy(i);Md.subVectors(e,s);let h=Go.dot(Md),u=Vo.dot(Md);if(h>=0&&u<=h)return n.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Go,o);bd.subVectors(e,r);let p=Go.dot(bd),g=Vo.dot(bd);if(g>=0&&p<=g)return n.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Vo,a);let v=h*g-p*u;if(v<=0&&u-h>=0&&p-g>=0)return k0.subVectors(r,s),a=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(k0,a);let m=1/(v+_+d);return o=_*m,a=d*m,n.copy(i).addScaledVector(Go,o).addScaledVector(Vo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},xc={h:0,s:0,l:0};function Sd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Le=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Gt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Gt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Gt.workingColorSpace){if(e=ox(e,1),n=qn(n,0,1),i=qn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Sd(o,r,e+1/3),this.g=Sd(o,r,e),this.b=Sd(o,r,e-1/3)}return Gt.toWorkingColorSpace(this,s),this}setStyle(e,n=$t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$t){let i=kg[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}copyLinearToSRGB(e){return this.r=ud(e.r),this.g=ud(e.g),this.b=ud(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Gt.fromWorkingColorSpace(ni.copy(this),e),Math.round(qn(ni.r*255,0,255))*65536+Math.round(qn(ni.g*255,0,255))*256+Math.round(qn(ni.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Gt.workingColorSpace){Gt.fromWorkingColorSpace(ni.copy(this),n);let i=ni.r,s=ni.g,r=ni.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(ni.copy(this),n),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=$t){Gt.fromWorkingColorSpace(ni.copy(this),e);let n=ni.r,i=ni.g,s=ni.b;return e!==$t?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+n,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(gr),e.getHSL(xc);let i=cd(gr.h,xc.h,n),s=cd(gr.s,xc.s,n),r=cd(gr.l,xc.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Le;Le.NAMES=kg;var yx=0,_s=class extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=ra,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=Bd,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Vc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(i.blending=this.blending),this.side!==Mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fd&&(i.blendSrc=this.blendSrc),this.blendDst!==Bd&&(i.blendDst=this.blendDst),this.blendEquation!==jr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==T0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Uo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Uo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Uo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Cn=new O,Mc=new _e,Mt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Gd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_r,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mc.fromBufferAttribute(this,n),Mc.applyMatrix3(e),this.setXY(n,Mc.x,Mc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.applyMatrix3(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.applyMatrix4(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.applyNormalMatrix(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.transformDirection(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Hs(n,this.array)),n}setX(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Hs(n,this.array)),n}setY(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Hs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Hs(n,this.array)),n}setW(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gd&&(e.usage=this.usage),e}};var nh=class extends Mt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var ih=class extends Mt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ct=class extends Mt{constructor(e,n,i){super(new Float32Array(e),n,i)}};var xx=0,Bi=new hn,Ed=new Fn,Wo=new O,Ai=new Xs,il=new Xs,Xn=new O,Jt=class t extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?ih:nh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,n,i){return Bi.makeTranslation(e,n,i),this.applyMatrix4(Bi),this}scale(e,n,i){return Bi.makeScale(e,n,i),this.applyMatrix4(Bi),this}lookAt(e){return Ed.lookAt(e),Ed.updateMatrix(),this.applyMatrix4(Ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(e){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ct(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];il.setFromBufferAttribute(a),this.morphTargetsRelative?(Xn.addVectors(Ai.min,il.min),Ai.expandByPoint(Xn),Xn.addVectors(Ai.max,il.max),Ai.expandByPoint(Xn)):(Ai.expandByPoint(il.min),Ai.expandByPoint(il.max))}Ai.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xn.fromBufferAttribute(a,c),l&&(Wo.fromBufferAttribute(e,c),Xn.add(Wo)),s=Math.max(s,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new O,h[w]=new O;let u=new O,d=new O,p=new O,g=new _e,_=new _e,v=new _e,m=new O,M=new O;function y(w,K,se){u.fromArray(s,w*3),d.fromArray(s,K*3),p.fromArray(s,se*3),g.fromArray(o,w*2),_.fromArray(o,K*2),v.fromArray(o,se*2),d.sub(u),p.sub(u),_.sub(g),v.sub(g);let he=1/(_.x*v.y-v.x*_.y);isFinite(he)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(p,-_.y).multiplyScalar(he),M.copy(p).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(he),c[w].add(m),c[K].add(m),c[se].add(m),h[w].add(M),h[K].add(M),h[se].add(M))}let A=this.groups;A.length===0&&(A=[{start:0,count:i.length}]);for(let w=0,K=A.length;w<K;++w){let se=A[w],he=se.start,k=se.count;for(let q=he,ie=he+k;q<ie;q+=3)y(i[q+0],i[q+1],i[q+2])}let I=new O,D=new O,L=new O,X=new O;function b(w){L.fromArray(r,w*3),X.copy(L);let K=c[w];I.copy(K),I.sub(L.multiplyScalar(L.dot(K))).normalize(),D.crossVectors(X,K);let he=D.dot(h[w])<0?-1:1;l[w*4]=I.x,l[w*4+1]=I.y,l[w*4+2]=I.z,l[w*4+3]=he}for(let w=0,K=A.length;w<K;++w){let se=A[w],he=se.start,k=se.count;for(let q=he,ie=he+k;q<ie;q+=3)b(i[q+0]),b(i[q+1]),b(i[q+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,v),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xn.fromBufferAttribute(e,n),Xn.normalize(),e.setXYZ(n,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z0=new hn,$r=new Qc,bc=new Zn,H0=new O,Xo=new O,$o=new O,qo=new O,wd=new O,Sc=new O,Ec=new _e,wc=new _e,Tc=new _e,G0=new O,V0=new O,W0=new O,Ac=new O,Rc=new O,qt=class extends Fn{constructor(e=new Jt,n=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wd.fromBufferAttribute(u,e),o?Sc.addScaledVector(wd,h):Sc.addScaledVector(wd.sub(n),h))}n.add(Sc)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),$r.copy(e.ray).recast(e.near),!(bc.containsPoint($r.origin)===!1&&($r.intersectSphere(bc,H0)===null||$r.origin.distanceToSquared(H0)>(e.far-e.near)**2))&&(z0.copy(r).invert(),$r.copy(e.ray).applyMatrix4(z0),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$r)))}_computeIntersections(e,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let v=d[g],m=o[v.materialIndex],M=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let A=M,I=y;A<I;A+=3){let D=a.getX(A),L=a.getX(A+1),X=a.getX(A+2);s=Cc(this,m,e,i,c,h,u,D,L,X),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=g,m=_;v<m;v+=3){let M=a.getX(v),y=a.getX(v+1),A=a.getX(v+2);s=Cc(this,o,e,i,c,h,u,M,y,A),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let v=d[g],m=o[v.materialIndex],M=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let A=M,I=y;A<I;A+=3){let D=A,L=A+1,X=A+2;s=Cc(this,m,e,i,c,h,u,D,L,X),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=g,m=_;v<m;v+=3){let M=v,y=v+1,A=v+2;s=Cc(this,o,e,i,c,h,u,M,y,A),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function Mx(t,e,n,i,s,r,o,a){let l;if(e.side===yi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Mr,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Rc);return c<n.near||c>n.far?null:{distance:c,point:Rc.clone(),object:t}}function Cc(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,Xo),t.getVertexPosition(l,$o),t.getVertexPosition(c,qo);let h=Mx(t,e,n,i,Xo,$o,qo,Ac);if(h){s&&(Ec.fromBufferAttribute(s,a),wc.fromBufferAttribute(s,l),Tc.fromBufferAttribute(s,c),h.uv=Kr.getInterpolation(Ac,Xo,$o,qo,Ec,wc,Tc,new _e)),r&&(Ec.fromBufferAttribute(r,a),wc.fromBufferAttribute(r,l),Tc.fromBufferAttribute(r,c),h.uv1=Kr.getInterpolation(Ac,Xo,$o,qo,Ec,wc,Tc,new _e),h.uv2=h.uv1),o&&(G0.fromBufferAttribute(o,a),V0.fromBufferAttribute(o,l),W0.fromBufferAttribute(o,c),h.normal=Kr.getInterpolation(Ac,Xo,$o,qo,G0,V0,W0,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};Kr.getNormal(Xo,$o,qo,u.normal),h.face=u}return h}var vl=class t extends Jt{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,n,e,o,r,0),g("z","y","x",1,-1,i,n,-e,o,r,1),g("x","z","y",1,1,e,i,n,s,o,2),g("x","z","y",1,-1,e,i,-n,s,o,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(_,v,m,M,y,A,I,D,L,X,b){let w=A/L,K=I/X,se=A/2,he=I/2,k=D/2,q=L+1,ie=X+1,ce=0,le=0,ae=new O;for(let ue=0;ue<ie;ue++){let ge=ue*K-he;for(let Te=0;Te<q;Te++){let J=Te*w-se;ae[_]=J*M,ae[v]=ge*y,ae[m]=k,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[v]=0,ae[m]=D>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Te/L),u.push(1-ue/X),ce+=1}}for(let ue=0;ue<X;ue++)for(let ge=0;ge<L;ge++){let Te=d+ge+q*ue,J=d+ge+q*(ue+1),de=d+(ge+1)+q*(ue+1),Ae=d+(ge+1)+q*ue;l.push(Te,J,Ae),l.push(J,de,Ae),le+=6}a.addGroup(p,le,b),p+=le,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ua(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function li(t){let e={};for(let n=0;n<t.length;n++){let i=ua(t[n]);for(let s in i)e[s]=i[s]}return e}function bx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function zg(t){return t.getRenderTarget()===null?t.outputColorSpace:Gt.workingColorSpace}var Tr={clone:ua,merge:li},Sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=bx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},sh=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Gs}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=class extends sh{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Wd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ld*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wd*2*Math.atan(Math.tan(ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(ld*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Yo=-90,jo=1,Yd=class extends Fn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(Yo,jo,e,n);s.layers=this.layers,this.add(s);let r=new Yn(Yo,jo,e,n);r.layers=this.layers,this.add(r);let o=new Yn(Yo,jo,e,n);o.layers=this.layers,this.add(o);let a=new Yn(Yo,jo,e,n);a.layers=this.layers,this.add(a);let l=new Yn(Yo,jo,e,n);l.layers=this.layers,this.add(l);let c=new Yn(Yo,jo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(e===Gs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rh=class extends Ci{constructor(e,n,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:la,super(e,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jd=class extends hi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(cl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===eo?$t:zi),this.texture=new rh(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ki}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vl(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:vs});r.uniforms.tEquirect.value=n;let o=new qt(s,r),a=n.minFilter;return n.minFilter===ml&&(n.minFilter=ki),new Yd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}},Td=new O,wx=new O,Tx=new Rt,zs=class{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Td.subVectors(i,n).cross(wx.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Td),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Tx.getNormalMatrix(e),s=this.coplanarPoint(Td).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Zn,Pc=new O,_l=class{constructor(e=new zs,n=new zs,i=new zs,s=new zs,r=new zs,o=new zs){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Gs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],v=s[11],m=s[12],M=s[13],y=s[14],A=s[15];if(i[0].setComponents(l-r,d-c,v-p,A-m).normalize(),i[1].setComponents(l+r,d+c,v+p,A+m).normalize(),i[2].setComponents(l+o,d+h,v+g,A+M).normalize(),i[3].setComponents(l-o,d-h,v-g,A-M).normalize(),i[4].setComponents(l-a,d-u,v-_,A-y).normalize(),n===Gs)i[5].setComponents(l+a,d+u,v+_,A+y).normalize();else if(n===jc)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hg(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Ax(t,e){let n=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=t.createBuffer();t.bindBuffer(h,g),t.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(t.bindBuffer(u,c),p.count===-1&&g.length===0&&t.bufferSubData(u,0,d),g.length!==0){for(let _=0,v=g.length;_<v;_++){let m=g[_];n?t.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):t.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(n?t.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):t.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var ys=class t extends Jt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=n/l,p=[],g=[],_=[],v=[];for(let m=0;m<h;m++){let M=m*d-o;for(let y=0;y<c;y++){let A=y*u-r;g.push(A,-M,0),_.push(0,0,1),v.push(y/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let y=M+c*m,A=M+c*(m+1),I=M+1+c*(m+1),D=M+1+c*m;p.push(y,A,D),p.push(A,I,D)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Kx=`#define PI 3.141592653589793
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
} // validated`,Jx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sM="gl_FragColor = linearToOutputTexel( gl_FragColor );",rM=`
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
}`,oM=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,aM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lM=`#ifdef USE_ENVMAP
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
#endif`,cM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mM=`#ifdef USE_GRADIENTMAP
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
}`,gM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,vM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xM=`uniform bool receiveShadow;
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
#endif`,MM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,bM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TM=`PhysicalMaterial material;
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
#endif`,AM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,RM=`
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
#endif`,CM=`#if defined( RE_IndirectDiffuse )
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LM=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IM=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,DM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,UM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BM=`#if defined( USE_POINTS_UV )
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
#endif`,kM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HM=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GM=`#ifdef USE_MORPHNORMALS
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
#endif`,VM=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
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
#endif`,WM=`#ifdef USE_MORPHTARGETS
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
#endif`,XM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$M=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ZM=`#ifdef USE_NORMALMAP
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
#endif`,KM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ab=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,db=`float getShadowMask() {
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
}`,fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gb=`#ifdef USE_SKINNING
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
#endif`,vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xb=`#ifndef saturate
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mb=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bb=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`#include <common>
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
}`,Db=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
}`,Ub=`#define DISTANCE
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
}`,Ob=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zb=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hb=`#include <common>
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
}`,Gb=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vb=`#define LAMBERT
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
}`,Wb=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xb=`#define MATCAP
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
}`,$b=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qb=`#define NORMAL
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
}`,Yb=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jb=`#define PHONG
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
}`,Zb=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kb=`#define STANDARD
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
}`,Jb=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qb=`#define TOON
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
}`,e3=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,t3=`uniform float size;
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
}`,n3=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,i3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,s3=`uniform vec3 color;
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
}`,r3=`uniform float rotation;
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
}`,o3=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Et={alphahash_fragment:Rx,alphahash_pars_fragment:Cx,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Ix,alphatest_pars_fragment:Nx,aomap_fragment:Dx,aomap_pars_fragment:Ux,batching_pars_vertex:Ox,batching_vertex:Fx,begin_vertex:Bx,beginnormal_vertex:kx,bsdfs:zx,iridescence_fragment:Hx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Vx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:$x,color_fragment:qx,color_pars_fragment:Yx,color_pars_vertex:jx,color_vertex:Zx,common:Kx,cube_uv_reflection_fragment:Jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:eM,displacementmap_vertex:tM,emissivemap_fragment:nM,emissivemap_pars_fragment:iM,colorspace_fragment:sM,colorspace_pars_fragment:rM,envmap_fragment:oM,envmap_common_pars_fragment:aM,envmap_pars_fragment:lM,envmap_pars_vertex:cM,envmap_physical_pars_fragment:MM,envmap_vertex:hM,fog_vertex:uM,fog_pars_vertex:dM,fog_fragment:fM,fog_pars_fragment:pM,gradientmap_pars_fragment:mM,lightmap_fragment:gM,lightmap_pars_fragment:vM,lights_lambert_fragment:_M,lights_lambert_pars_fragment:yM,lights_pars_begin:xM,lights_toon_fragment:bM,lights_toon_pars_fragment:SM,lights_phong_fragment:EM,lights_phong_pars_fragment:wM,lights_physical_fragment:TM,lights_physical_pars_fragment:AM,lights_fragment_begin:RM,lights_fragment_maps:CM,lights_fragment_end:PM,logdepthbuf_fragment:LM,logdepthbuf_pars_fragment:IM,logdepthbuf_pars_vertex:NM,logdepthbuf_vertex:DM,map_fragment:UM,map_pars_fragment:OM,map_particle_fragment:FM,map_particle_pars_fragment:BM,metalnessmap_fragment:kM,metalnessmap_pars_fragment:zM,morphcolor_vertex:HM,morphnormal_vertex:GM,morphtarget_pars_vertex:VM,morphtarget_vertex:WM,normal_fragment_begin:XM,normal_fragment_maps:$M,normal_pars_fragment:qM,normal_pars_vertex:YM,normal_vertex:jM,normalmap_pars_fragment:ZM,clearcoat_normal_fragment_begin:KM,clearcoat_normal_fragment_maps:JM,clearcoat_pars_fragment:QM,iridescence_pars_fragment:eb,opaque_fragment:tb,packing:nb,premultiplied_alpha_fragment:ib,project_vertex:sb,dithering_fragment:rb,dithering_pars_fragment:ob,roughnessmap_fragment:ab,roughnessmap_pars_fragment:lb,shadowmap_pars_fragment:cb,shadowmap_pars_vertex:hb,shadowmap_vertex:ub,shadowmask_pars_fragment:db,skinbase_vertex:fb,skinning_pars_vertex:pb,skinning_vertex:mb,skinnormal_vertex:gb,specularmap_fragment:vb,specularmap_pars_fragment:_b,tonemapping_fragment:yb,tonemapping_pars_fragment:xb,transmission_fragment:Mb,transmission_pars_fragment:bb,uv_pars_fragment:Sb,uv_pars_vertex:Eb,uv_vertex:wb,worldpos_vertex:Tb,background_vert:Ab,background_frag:Rb,backgroundCube_vert:Cb,backgroundCube_frag:Pb,cube_vert:Lb,cube_frag:Ib,depth_vert:Nb,depth_frag:Db,distanceRGBA_vert:Ub,distanceRGBA_frag:Ob,equirect_vert:Fb,equirect_frag:Bb,linedashed_vert:kb,linedashed_frag:zb,meshbasic_vert:Hb,meshbasic_frag:Gb,meshlambert_vert:Vb,meshlambert_frag:Wb,meshmatcap_vert:Xb,meshmatcap_frag:$b,meshnormal_vert:qb,meshnormal_frag:Yb,meshphong_vert:jb,meshphong_frag:Zb,meshphysical_vert:Kb,meshphysical_frag:Jb,meshtoon_vert:Qb,meshtoon_frag:e3,points_vert:t3,points_frag:n3,shadow_vert:i3,shadow_frag:s3,sprite_vert:r3,sprite_frag:o3},Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},gs={basic:{uniforms:li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:li([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:li([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:li([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:li([Ee.points,Ee.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:li([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:li([Ee.common,Ee.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:li([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:li([Ee.sprite,Ee.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:li([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:li([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};gs.physical={uniforms:li([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Lc={r:0,b:0,g:0};function a3(t,e,n,i,s,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(v,m){let M=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?n:e).get(y)),y===null?_(a,l):y&&y.isColor&&(_(y,1),M=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||M)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Eh)?(h===void 0&&(h=new qt(new vl(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:ua(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Zt,(u!==y||d!==y.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=t.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new qt(new ys(2,2),new Qt({name:"BackgroundMaterial",uniforms:ua(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function _(v,m){v.getRGB(Lc,zg(t)),i.buffers.color.setClear(Lc.r,Lc.g,Lc.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(v,m=1){a.set(v),l=m,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,_(a,l)},render:g}}function l3(t,e,n,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=v(null),c=l,h=!1;function u(k,q,ie,ce,le){let ae=!1;if(o){let ue=_(ce,ie,q);c!==ue&&(c=ue,p(c.object)),ae=m(k,ce,ie,le),ae&&M(k,ce,ie,le)}else{let ue=q.wireframe===!0;(c.geometry!==ce.id||c.program!==ie.id||c.wireframe!==ue)&&(c.geometry=ce.id,c.program=ie.id,c.wireframe=ue,ae=!0)}le!==null&&n.update(le,t.ELEMENT_ARRAY_BUFFER),(ae||h)&&(h=!1,X(k,q,ie,ce),le!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(le).buffer))}function d(){return i.isWebGL2?t.createVertexArray():r.createVertexArrayOES()}function p(k){return i.isWebGL2?t.bindVertexArray(k):r.bindVertexArrayOES(k)}function g(k){return i.isWebGL2?t.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function _(k,q,ie){let ce=ie.wireframe===!0,le=a[k.id];le===void 0&&(le={},a[k.id]=le);let ae=le[q.id];ae===void 0&&(ae={},le[q.id]=ae);let ue=ae[ce];return ue===void 0&&(ue=v(d()),ae[ce]=ue),ue}function v(k){let q=[],ie=[],ce=[];for(let le=0;le<s;le++)q[le]=0,ie[le]=0,ce[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:ie,attributeDivisors:ce,object:k,attributes:{},index:null}}function m(k,q,ie,ce){let le=c.attributes,ae=q.attributes,ue=0,ge=ie.getAttributes();for(let Te in ge)if(ge[Te].location>=0){let de=le[Te],Ae=ae[Te];if(Ae===void 0&&(Te==="instanceMatrix"&&k.instanceMatrix&&(Ae=k.instanceMatrix),Te==="instanceColor"&&k.instanceColor&&(Ae=k.instanceColor)),de===void 0||de.attribute!==Ae||Ae&&de.data!==Ae.data)return!0;ue++}return c.attributesNum!==ue||c.index!==ce}function M(k,q,ie,ce){let le={},ae=q.attributes,ue=0,ge=ie.getAttributes();for(let Te in ge)if(ge[Te].location>=0){let de=ae[Te];de===void 0&&(Te==="instanceMatrix"&&k.instanceMatrix&&(de=k.instanceMatrix),Te==="instanceColor"&&k.instanceColor&&(de=k.instanceColor));let Ae={};Ae.attribute=de,de&&de.data&&(Ae.data=de.data),le[Te]=Ae,ue++}c.attributes=le,c.attributesNum=ue,c.index=ce}function y(){let k=c.newAttributes;for(let q=0,ie=k.length;q<ie;q++)k[q]=0}function A(k){I(k,0)}function I(k,q){let ie=c.newAttributes,ce=c.enabledAttributes,le=c.attributeDivisors;ie[k]=1,ce[k]===0&&(t.enableVertexAttribArray(k),ce[k]=1),le[k]!==q&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,q),le[k]=q)}function D(){let k=c.newAttributes,q=c.enabledAttributes;for(let ie=0,ce=q.length;ie<ce;ie++)q[ie]!==k[ie]&&(t.disableVertexAttribArray(ie),q[ie]=0)}function L(k,q,ie,ce,le,ae,ue){ue===!0?t.vertexAttribIPointer(k,q,ie,le,ae):t.vertexAttribPointer(k,q,ie,ce,le,ae)}function X(k,q,ie,ce){if(i.isWebGL2===!1&&(k.isInstancedMesh||ce.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let le=ce.attributes,ae=ie.getAttributes(),ue=q.defaultAttributeValues;for(let ge in ae){let Te=ae[ge];if(Te.location>=0){let J=le[ge];if(J===void 0&&(ge==="instanceMatrix"&&k.instanceMatrix&&(J=k.instanceMatrix),ge==="instanceColor"&&k.instanceColor&&(J=k.instanceColor)),J!==void 0){let de=J.normalized,Ae=J.itemSize,Ne=n.get(J);if(Ne===void 0)continue;let Ie=Ne.buffer,Ye=Ne.type,Be=Ne.bytesPerElement,Ze=i.isWebGL2===!0&&(Ye===t.INT||Ye===t.UNSIGNED_INT||J.gpuType===Cg);if(J.isInterleavedBufferAttribute){let ot=J.data,j=ot.stride,yn=J.offset;if(ot.isInstancedInterleavedBuffer){for(let ze=0;ze<Te.locationSize;ze++)I(Te.location+ze,ot.meshPerAttribute);k.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ze=0;ze<Te.locationSize;ze++)A(Te.location+ze);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let ze=0;ze<Te.locationSize;ze++)L(Te.location+ze,Ae/Te.locationSize,Ye,de,j*Be,(yn+Ae/Te.locationSize*ze)*Be,Ze)}else{if(J.isInstancedBufferAttribute){for(let ot=0;ot<Te.locationSize;ot++)I(Te.location+ot,J.meshPerAttribute);k.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<Te.locationSize;ot++)A(Te.location+ot);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let ot=0;ot<Te.locationSize;ot++)L(Te.location+ot,Ae/Te.locationSize,Ye,de,Ae*Be,Ae/Te.locationSize*ot*Be,Ze)}}else if(ue!==void 0){let de=ue[ge];if(de!==void 0)switch(de.length){case 2:t.vertexAttrib2fv(Te.location,de);break;case 3:t.vertexAttrib3fv(Te.location,de);break;case 4:t.vertexAttrib4fv(Te.location,de);break;default:t.vertexAttrib1fv(Te.location,de)}}}}D()}function b(){se();for(let k in a){let q=a[k];for(let ie in q){let ce=q[ie];for(let le in ce)g(ce[le].object),delete ce[le];delete q[ie]}delete a[k]}}function w(k){if(a[k.id]===void 0)return;let q=a[k.id];for(let ie in q){let ce=q[ie];for(let le in ce)g(ce[le].object),delete ce[le];delete q[ie]}delete a[k.id]}function K(k){for(let q in a){let ie=a[q];if(ie[k.id]===void 0)continue;let ce=ie[k.id];for(let le in ce)g(ce[le].object),delete ce[le];delete ie[k.id]}}function se(){he(),h=!0,c!==l&&(c=l,p(c.object))}function he(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:se,resetDefaultState:he,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:K,initAttributes:y,enableAttribute:A,disableUnusedAttributes:D}}function c3(t,e,n,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){t.drawArrays(r,h,u),n.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=t,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),n.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];n.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function h3(t,e,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),m=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,A=o||e.has("OES_texture_float"),I=y&&A,D=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:A,floatVertexTextures:I,maxSamples:D}}function u3(t){let e=this,n=null,i=0,s=!1,r=!1,o=new zs,a=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,v=u.clipShadows,m=t.get(u);if(!s||g===null||g.length===0||r&&!v)r?h(null):c();else{let M=r?0:i,y=M*4,A=m.clippingState||null;l.value=A,A=h(g,d,y,p);for(let I=0;I!==y;++I)A[I]=n[I];m.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,v=null;if(_!==0){if(v=l.value,g!==!0||v===null){let m=p+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let y=0,A=p;y!==_;++y,A+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(v,A),v[A+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function d3(t){let e=new WeakMap;function n(o,a){return a===kd?o.mapping=la:a===zd&&(o.mapping=ca),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kd||a===zd)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jd(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var da=class extends sh{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},na=4,X0=[.125,.215,.35,.446,.526,.582],Zr=20,Ad=new da,$0=new Le,Rd=null,Cd=0,Pd=0,Yr=(1+Math.sqrt(5))/2,Zo=1/Yr,q0=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Yr,Zo),new O(0,Yr,-Zo),new O(Zo,0,Yr),new O(-Zo,0,Yr),new O(Yr,Zo,0),new O(-Yr,Zo,0)],oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){Rd=this._renderer.getRenderTarget(),Cd=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rd,Cd,Pd),e.scissorTest=!1,Ic(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===la||e.mapping===ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rd=this._renderer.getRenderTarget(),Cd=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:is,format:ns,colorSpace:Ws,depthBuffer:!1},s=Y0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y0(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f3(r)),this._blurMaterial=p3(r,e,n)}return s}_compileMaterial(e){let n=new qt(this._lodPlanes[0],e);this._renderer.compile(n,Ad)}_sceneToCubeUV(e,n,i,s){let a=new Yn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($0),h.toneMapping=yr,h.autoClear=!1;let p=new Kn({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),g=new qt(new vl,p),_=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,_=!0):(p.color.copy($0),_=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Ic(s,M*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===la||e.mapping===ca;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ic(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Ad)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=q0[(s-1)%q0.length];this._blur(e,s-1,s,r,o)}n.autoClear=i}_blur(e,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zr-1),_=r/g,v=isFinite(r)?1+Math.floor(h*_):Zr;v>Zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Zr}`);let m=[],M=0;for(let L=0;L<Zr;++L){let X=L/_,b=Math.exp(-X*X/2);m.push(b),L===0?M+=b:L<v&&(M+=2*b)}for(let L=0;L<m.length;L++)m[L]=m[L]/M;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let A=this._sizeLods[s],I=3*A*(s>y-na?s-y+na:0),D=4*(this._cubeSize-A);Ic(n,I,D,3*A,2*A),l.setRenderTarget(n),l.render(u,Ad)}};function f3(t){let e=[],n=[],i=[],s=t,r=t-na+1+X0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;o>t-na?l=X0[o-t+na-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,v=2,m=1,M=new Float32Array(_*g*p),y=new Float32Array(v*g*p),A=new Float32Array(m*g*p);for(let D=0;D<p;D++){let L=D%3*2/3-1,X=D>2?0:-1,b=[L,X,0,L+2/3,X,0,L+2/3,X+1,0,L,X,0,L+2/3,X+1,0,L,X+1,0];M.set(b,_*g*D),y.set(d,v*g*D);let w=[D,D,D,D,D,D];A.set(w,m*g*D)}let I=new Jt;I.setAttribute("position",new Mt(M,_)),I.setAttribute("uv",new Mt(y,v)),I.setAttribute("faceIndex",new Mt(A,m)),e.push(I),s>na&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Y0(t,e,n){let i=new hi(t,e,n);return i.texture.mapping=Eh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ic(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function p3(t,e,n){let i=new Float32Array(Zr),s=new O(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bf(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function j0(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bf(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Z0(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Bf(){return`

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
	`}function m3(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===kd||l===zd,h=l===la||l===ca;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return n===null&&(n=new oh(t)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new oh(t));let d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function g3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function v3(t,e,n,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let v=0,m=_.length;v<m;v++)e.remove(_[v])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],t.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let v=0,m=_.length;v<m;v++)e.update(_[v],t.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let y=0,A=M.length;y<A;y+=3){let I=M[y+0],D=M[y+1],L=M[y+2];d.push(I,D,D,L,L,I)}}else if(g!==void 0){let M=g.array;_=g.version;for(let y=0,A=M.length/3-1;y<A;y+=3){let I=y+0,D=y+1,L=y+2;d.push(I,D,D,L,L,I)}}else return;let v=new(Bg(d)?ih:nh)(d,1);v.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,v)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _3(t,e,n,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){t.drawElements(r,g,a,p*l),n.update(g,r,1)}function u(p,g,_){if(_===0)return;let v,m;if(s)v=t,m="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[m](r,g,a,p*l,_),n.update(g,r,_)}function d(p,g,_){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<_;m++)this.render(p[m]/l,g[m]);else{v.multiDrawElementsWEBGL(r,g,0,a,p,0,_);let m=0;for(let M=0;M<_;M++)m+=g[M];n.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function y3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function x3(t,e){return t[0]-e[0]}function M3(t,e){return Math.abs(e[1])-Math.abs(t[1])}function b3(t,e,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new $n,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,_=r.get(h);if(_===void 0||_.count!==g){let k=function(){se.dispose(),r.delete(h),h.removeEventListener("dispose",k)};_!==void 0&&_.texture.dispose();let M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],X=0;M===!0&&(X=1),y===!0&&(X=2),A===!0&&(X=3);let b=h.attributes.position.count*X,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let K=new Float32Array(b*w*4*g),se=new Jc(K,b,w,g);se.type=_r,se.needsUpdate=!0;let he=X*4;for(let q=0;q<g;q++){let ie=I[q],ce=D[q],le=L[q],ae=b*w*4*q;for(let ue=0;ue<ie.count;ue++){let ge=ue*he;M===!0&&(o.fromBufferAttribute(ie,ue),K[ae+ge+0]=o.x,K[ae+ge+1]=o.y,K[ae+ge+2]=o.z,K[ae+ge+3]=0),y===!0&&(o.fromBufferAttribute(ce,ue),K[ae+ge+4]=o.x,K[ae+ge+5]=o.y,K[ae+ge+6]=o.z,K[ae+ge+7]=0),A===!0&&(o.fromBufferAttribute(le,ue),K[ae+ge+8]=o.x,K[ae+ge+9]=o.y,K[ae+ge+10]=o.z,K[ae+ge+11]=le.itemSize===4?o.w:1)}}_={count:g,texture:se,size:new _e(b,w)},r.set(h,_),h.addEventListener("dispose",k)}let v=0;for(let M=0;M<d.length;M++)v+=d[M];let m=h.morphTargetsRelative?1:1-v;u.getUniforms().setValue(t,"morphTargetBaseInfluence",m),u.getUniforms().setValue(t,"morphTargetInfluences",d),u.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{let p=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<p;y++){let A=g[y];A[0]=y,A[1]=d[y]}g.sort(M3);for(let y=0;y<8;y++)y<p&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(x3);let _=h.morphAttributes.position,v=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let A=a[y],I=A[0],D=A[1];I!==Number.MAX_SAFE_INTEGER&&D?(_&&h.getAttribute("morphTarget"+y)!==_[I]&&h.setAttribute("morphTarget"+y,_[I]),v&&h.getAttribute("morphNormal"+y)!==v[I]&&h.setAttribute("morphNormal"+y,v[I]),s[y]=D,m+=D):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),v&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(t,"morphTargetBaseInfluence",M),u.getUniforms().setValue(t,"morphTargetInfluences",s)}}return{update:l}}function S3(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}var ah=class extends Ci{constructor(e,n,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Qr,h!==Qr&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Qr&&(i=vr),i===void 0&&h===ha&&(i=Jr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Gg=new Ci,Vg=new ah(1,1);Vg.compareFunction=Fg;var Wg=new Jc,Xg=new qd,$g=new rh,K0=[],J0=[],Q0=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function va(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=K0[s];if(r===void 0&&(r=new Float32Array(s),K0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Bn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function kn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ah(t,e){let n=J0[e];n===void 0&&(n=new Int32Array(e),J0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function E3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function w3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bn(n,e))return;t.uniform2fv(this.addr,e),kn(n,e)}}function T3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Bn(n,e))return;t.uniform3fv(this.addr,e),kn(n,e)}}function A3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bn(n,e))return;t.uniform4fv(this.addr,e),kn(n,e)}}function R3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Bn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),kn(n,e)}else{if(Bn(n,i))return;tg.set(i),t.uniformMatrix2fv(this.addr,!1,tg),kn(n,i)}}function C3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Bn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),kn(n,e)}else{if(Bn(n,i))return;eg.set(i),t.uniformMatrix3fv(this.addr,!1,eg),kn(n,i)}}function P3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Bn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),kn(n,e)}else{if(Bn(n,i))return;Q0.set(i),t.uniformMatrix4fv(this.addr,!1,Q0),kn(n,i)}}function L3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function I3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bn(n,e))return;t.uniform2iv(this.addr,e),kn(n,e)}}function N3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bn(n,e))return;t.uniform3iv(this.addr,e),kn(n,e)}}function D3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bn(n,e))return;t.uniform4iv(this.addr,e),kn(n,e)}}function U3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function O3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bn(n,e))return;t.uniform2uiv(this.addr,e),kn(n,e)}}function F3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bn(n,e))return;t.uniform3uiv(this.addr,e),kn(n,e)}}function B3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bn(n,e))return;t.uniform4uiv(this.addr,e),kn(n,e)}}function k3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r=this.type===t.SAMPLER_2D_SHADOW?Vg:Gg;n.setTexture2D(e||r,s)}function z3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Xg,s)}function H3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||$g,s)}function G3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Wg,s)}function V3(t){switch(t){case 5126:return E3;case 35664:return w3;case 35665:return T3;case 35666:return A3;case 35674:return R3;case 35675:return C3;case 35676:return P3;case 5124:case 35670:return L3;case 35667:case 35671:return I3;case 35668:case 35672:return N3;case 35669:case 35673:return D3;case 5125:return U3;case 36294:return O3;case 36295:return F3;case 36296:return B3;case 35678:case 36198:case 36298:case 36306:case 35682:return k3;case 35679:case 36299:case 36307:return z3;case 35680:case 36300:case 36308:case 36293:return H3;case 36289:case 36303:case 36311:case 36292:return G3}}function W3(t,e){t.uniform1fv(this.addr,e)}function X3(t,e){let n=va(e,this.size,2);t.uniform2fv(this.addr,n)}function $3(t,e){let n=va(e,this.size,3);t.uniform3fv(this.addr,n)}function q3(t,e){let n=va(e,this.size,4);t.uniform4fv(this.addr,n)}function Y3(t,e){let n=va(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function j3(t,e){let n=va(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Z3(t,e){let n=va(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function K3(t,e){t.uniform1iv(this.addr,e)}function J3(t,e){t.uniform2iv(this.addr,e)}function Q3(t,e){t.uniform3iv(this.addr,e)}function eS(t,e){t.uniform4iv(this.addr,e)}function tS(t,e){t.uniform1uiv(this.addr,e)}function nS(t,e){t.uniform2uiv(this.addr,e)}function iS(t,e){t.uniform3uiv(this.addr,e)}function sS(t,e){t.uniform4uiv(this.addr,e)}function rS(t,e,n){let i=this.cache,s=e.length,r=Ah(n,s);Bn(i,r)||(t.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||Gg,r[o])}function oS(t,e,n){let i=this.cache,s=e.length,r=Ah(n,s);Bn(i,r)||(t.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Xg,r[o])}function aS(t,e,n){let i=this.cache,s=e.length,r=Ah(n,s);Bn(i,r)||(t.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||$g,r[o])}function lS(t,e,n){let i=this.cache,s=e.length,r=Ah(n,s);Bn(i,r)||(t.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Wg,r[o])}function cS(t){switch(t){case 5126:return W3;case 35664:return X3;case 35665:return $3;case 35666:return q3;case 35674:return Y3;case 35675:return j3;case 35676:return Z3;case 5124:case 35670:return K3;case 35667:case 35671:return J3;case 35668:case 35672:return Q3;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return nS;case 36295:return iS;case 36296:return sS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return lS}}var Zd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=V3(n.type)}},Kd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cS(n.type)}},Jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,n[a.id],i)}}},Ld=/(\w+)(\])?(\[|\.)?/g;function ng(t,e){t.seq.push(e),t.map[e.id]=e}function hS(t,e,n){let i=t.name,s=i.length;for(Ld.lastIndex=0;;){let r=Ld.exec(i),o=Ld.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ng(n,c===void 0?new Zd(a,t,e):new Kd(a,t,e));break}else{let u=n.map[a];u===void 0&&(u=new Jd(a),ng(n,u)),n=u}}}var aa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);hS(r,o,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in n&&i.push(o)}return i}};function ig(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var uS=37297,dS=0;function fS(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function pS(t){let e=Gt.getPrimaries(Gt.workingColorSpace),n=Gt.getPrimaries(t),i;switch(e===n?i="":e===Yc&&n===qc?i="LinearDisplayP3ToLinearSRGB":e===qc&&n===Yc&&(i="LinearSRGBToLinearDisplayP3"),t){case Ws:case wh:return[i,"LinearTransferOETF"];case $t:case Ff:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function sg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+fS(t.getShaderSource(e),o)}else return s}function mS(t,e){let n=pS(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function gS(t,e){let n;switch(e){case Lf:n="Linear";break;case If:n="Reinhard";break;case Nf:n="OptimizedCineon";break;case ao:n="ACESFilmic";break;case Df:n="AgX";break;case zy:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function vS(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ia).join(`
`)}function _S(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ia).join(`
`)}function yS(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function xS(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ia(t){return t!==""}function rg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function og(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(t){return t.replace(MS,SS)}var bS=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function SS(t,e){let n=Et[e];if(n===void 0){let i=bS.get(e);if(i!==void 0)n=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qd(n)}var ES=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(t){return t.replace(ES,wS)}function wS(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lg(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function TS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Ag?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===py?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ks&&(e="SHADOWMAP_TYPE_VSM"),e}function AS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case la:case ca:e="ENVMAP_TYPE_CUBE";break;case Eh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function RS(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===ca&&(e="ENVMAP_MODE_REFRACTION"),e}function CS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Pf:e="ENVMAP_BLENDING_MULTIPLY";break;case By:e="ENVMAP_BLENDING_MIX";break;case ky:e="ENVMAP_BLENDING_ADD";break}return e}function PS(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function LS(t,e,n,i){let s=t.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=TS(n),c=AS(n),h=RS(n),u=CS(n),d=PS(n),p=n.isWebGL2?"":vS(n),g=_S(n),_=yS(r),v=s.createProgram(),m,M,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ia).join(`
`),m.length>0&&(m+=`
`),M=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ia).join(`
`),M.length>0&&(M+=`
`)):(m=[lg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),M=[p,lg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yr?"#define TONE_MAPPING":"",n.toneMapping!==yr?Et.tonemapping_pars_fragment:"",n.toneMapping!==yr?gS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,mS("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ia).join(`
`)),o=Qd(o),o=rg(o,n),o=og(o,n),a=Qd(a),a=rg(a,n),a=og(a,n),o=ag(o),a=ag(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===A0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===A0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let A=y+m+o,I=y+M+a,D=ig(s,s.VERTEX_SHADER,A),L=ig(s,s.FRAGMENT_SHADER,I);s.attachShader(v,D),s.attachShader(v,L),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function X(se){if(t.debug.checkShaderErrors){let he=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(D).trim(),q=s.getShaderInfoLog(L).trim(),ie=!0,ce=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ie=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,D,L);else{let le=sg(s,D,"vertex"),ae=sg(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Program Info Log: `+he+`
`+le+`
`+ae)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(k===""||q==="")&&(ce=!1);ce&&(se.diagnostics={runnable:ie,programLog:he,vertexShader:{log:k,prefix:m},fragmentShader:{log:q,prefix:M}})}s.deleteShader(D),s.deleteShader(L),b=new aa(s,v),w=xS(s,v)}let b;this.getUniforms=function(){return b===void 0&&X(this),b};let w;this.getAttributes=function(){return w===void 0&&X(this),w};let K=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(v,uS)),K},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=L,this}var IS=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new tf(e),n.set(e,i)),i}},tf=class{constructor(e){this.id=IS++,this.code=e,this.usedTimes=0}};function NS(t,e,n,i,s,r,o){let a=new th,l=new ef,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function v(b,w,K,se,he){let k=se.fog,q=he.geometry,ie=b.isMeshStandardMaterial?se.environment:null,ce=(b.isMeshStandardMaterial?n:e).get(b.envMap||ie),le=ce&&ce.mapping===Eh?ce.image.height:null,ae=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=ue!==void 0?ue.length:0,Te=0;q.morphAttributes.position!==void 0&&(Te=1),q.morphAttributes.normal!==void 0&&(Te=2),q.morphAttributes.color!==void 0&&(Te=3);let J,de,Ae,Ne;if(ae){let Nt=gs[ae];J=Nt.vertexShader,de=Nt.fragmentShader}else J=b.vertexShader,de=b.fragmentShader,l.update(b),Ae=l.getVertexShaderID(b),Ne=l.getFragmentShaderID(b);let Ie=t.getRenderTarget(),Ye=he.isInstancedMesh===!0,Be=he.isBatchedMesh===!0,Ze=!!b.map,ot=!!b.matcap,j=!!ce,yn=!!b.aoMap,ze=!!b.lightMap,Ke=!!b.bumpMap,Ue=!!b.normalMap,zt=!!b.displacementMap,ct=!!b.emissiveMap,T=!!b.metalnessMap,f=!!b.roughnessMap,N=b.anisotropy>0,E=b.clearcoat>0,C=b.iridescence>0,S=b.sheen>0,F=b.transmission>0,P=N&&!!b.anisotropyMap,$=E&&!!b.clearcoatMap,te=E&&!!b.clearcoatNormalMap,ye=E&&!!b.clearcoatRoughnessMap,ne=C&&!!b.iridescenceMap,st=C&&!!b.iridescenceThicknessMap,ke=S&&!!b.sheenColorMap,Je=S&&!!b.sheenRoughnessMap,$e=!!b.specularMap,Pe=!!b.specularColorMap,De=!!b.specularIntensityMap,Lt=F&&!!b.transmissionMap,Wt=F&&!!b.thicknessMap,We=!!b.gradientMap,fe=!!b.alphaMap,U=b.alphaTest>0,G=!!b.alphaHash,W=!!b.extensions,pe=!!q.attributes.uv1,me=!!q.attributes.uv2,Qe=!!q.attributes.uv3,ft=yr;return b.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ft=t.toneMapping),{isWebGL2:h,shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:de,defines:b.defines,customVertexShaderID:Ae,customFragmentShaderID:Ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Be,instancing:Ye,instancingColor:Ye&&he.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ie===null?t.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ws,map:Ze,matcap:ot,envMap:j,envMapMode:j&&ce.mapping,envMapCubeUVHeight:le,aoMap:yn,lightMap:ze,bumpMap:Ke,normalMap:Ue,displacementMap:d&&zt,emissiveMap:ct,normalMapObjectSpace:Ue&&b.normalMapType===Jy,normalMapTangentSpace:Ue&&b.normalMapType===Of,metalnessMap:T,roughnessMap:f,anisotropy:N,anisotropyMap:P,clearcoat:E,clearcoatMap:$,clearcoatNormalMap:te,clearcoatRoughnessMap:ye,iridescence:C,iridescenceMap:ne,iridescenceThicknessMap:st,sheen:S,sheenColorMap:ke,sheenRoughnessMap:Je,specularMap:$e,specularColorMap:Pe,specularIntensityMap:De,transmission:F,transmissionMap:Lt,thicknessMap:Wt,gradientMap:We,opaque:b.transparent===!1&&b.blending===ra,alphaMap:fe,alphaTest:U,alphaHash:G,combine:b.combine,mapUv:Ze&&_(b.map.channel),aoMapUv:yn&&_(b.aoMap.channel),lightMapUv:ze&&_(b.lightMap.channel),bumpMapUv:Ke&&_(b.bumpMap.channel),normalMapUv:Ue&&_(b.normalMap.channel),displacementMapUv:zt&&_(b.displacementMap.channel),emissiveMapUv:ct&&_(b.emissiveMap.channel),metalnessMapUv:T&&_(b.metalnessMap.channel),roughnessMapUv:f&&_(b.roughnessMap.channel),anisotropyMapUv:P&&_(b.anisotropyMap.channel),clearcoatMapUv:$&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Je&&_(b.sheenRoughnessMap.channel),specularMapUv:$e&&_(b.specularMap.channel),specularColorMapUv:Pe&&_(b.specularColorMap.channel),specularIntensityMapUv:De&&_(b.specularIntensityMap.channel),transmissionMapUv:Lt&&_(b.transmissionMap.channel),thicknessMapUv:Wt&&_(b.thicknessMap.channel),alphaMapUv:fe&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ue||N),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vertexUv1s:pe,vertexUv2s:me,vertexUv3s:Qe,pointsUvs:he.isPoints===!0&&!!q.attributes.uv&&(Ze||fe),fog:!!k,useFog:b.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:he.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&K.length>0,shadowMapType:t.shadowMap.type,toneMapping:ft,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&Gt.getTransfer(b.map.colorSpace)===Zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jn,flipSided:b.side===yi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:W&&b.extensions.derivatives===!0,extensionFragDepth:W&&b.extensions.fragDepth===!0,extensionDrawBuffers:W&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:W&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:W&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let K in b.defines)w.push(K),w.push(b.defines[K]);return b.isRawShaderMaterial===!1&&(M(w,b),y(w,b),w.push(t.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function A(b){let w=g[b.type],K;if(w){let se=gs[w];K=Tr.clone(se.uniforms)}else K=b.uniforms;return K}function I(b,w){let K;for(let se=0,he=c.length;se<he;se++){let k=c[se];if(k.cacheKey===w){K=k,++K.usedTimes;break}}return K===void 0&&(K=new LS(t,w,b,r),c.push(K)),K}function D(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function L(b){l.remove(b)}function X(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:A,acquireProgram:I,releaseProgram:D,releaseShaderCache:L,programs:c,dispose:X}}function DS(){let t=new WeakMap;function e(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,a){t.get(r)[o]=a}function s(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:s}}function US(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function cg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function hg(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u,d,p,g,_,v){let m=t[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:v},t[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=v),e++,m}function a(u,d,p,g,_,v){let m=o(u,d,p,g,_,v);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):n.push(m)}function l(u,d,p,g,_,v){let m=o(u,d,p,g,_,v);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):n.unshift(m)}function c(u,d){n.length>1&&n.sort(u||US),i.length>1&&i.sort(d||cg),s.length>1&&s.sort(d||cg)}function h(){for(let u=e,d=t.length;u<d;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function OS(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;return r===void 0?(o=new hg,t.set(i,[o])):s>=r.length?(o=new hg,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function FS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new O,color:new Le};break;case"SpotLight":n={position:new O,direction:new O,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function BS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var kS=0;function zS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function HS(t,e){let n=new FS,i=BS(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new O);let r=new O,o=new hn,a=new hn;function l(h,u){let d=0,p=0,g=0;for(let se=0;se<9;se++)s.probe[se].set(0,0,0);let _=0,v=0,m=0,M=0,y=0,A=0,I=0,D=0,L=0,X=0,b=0;h.sort(zS);let w=u===!0?Math.PI:1;for(let se=0,he=h.length;se<he;se++){let k=h[se],q=k.color,ie=k.intensity,ce=k.distance,le=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=q.r*ie*w,p+=q.g*ie*w,g+=q.b*ie*w;else if(k.isLightProbe){for(let ae=0;ae<9;ae++)s.probe[ae].addScaledVector(k.sh.coefficients[ae],ie);b++}else if(k.isDirectionalLight){let ae=n.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity*w),k.castShadow){let ue=k.shadow,ge=i.get(k);ge.shadowBias=ue.bias,ge.shadowNormalBias=ue.normalBias,ge.shadowRadius=ue.radius,ge.shadowMapSize=ue.mapSize,s.directionalShadow[_]=ge,s.directionalShadowMap[_]=le,s.directionalShadowMatrix[_]=k.shadow.matrix,A++}s.directional[_]=ae,_++}else if(k.isSpotLight){let ae=n.get(k);ae.position.setFromMatrixPosition(k.matrixWorld),ae.color.copy(q).multiplyScalar(ie*w),ae.distance=ce,ae.coneCos=Math.cos(k.angle),ae.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ae.decay=k.decay,s.spot[m]=ae;let ue=k.shadow;if(k.map&&(s.spotLightMap[L]=k.map,L++,ue.updateMatrices(k),k.castShadow&&X++),s.spotLightMatrix[m]=ue.matrix,k.castShadow){let ge=i.get(k);ge.shadowBias=ue.bias,ge.shadowNormalBias=ue.normalBias,ge.shadowRadius=ue.radius,ge.shadowMapSize=ue.mapSize,s.spotShadow[m]=ge,s.spotShadowMap[m]=le,D++}m++}else if(k.isRectAreaLight){let ae=n.get(k);ae.color.copy(q).multiplyScalar(ie),ae.halfWidth.set(k.width*.5,0,0),ae.halfHeight.set(0,k.height*.5,0),s.rectArea[M]=ae,M++}else if(k.isPointLight){let ae=n.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity*w),ae.distance=k.distance,ae.decay=k.decay,k.castShadow){let ue=k.shadow,ge=i.get(k);ge.shadowBias=ue.bias,ge.shadowNormalBias=ue.normalBias,ge.shadowRadius=ue.radius,ge.shadowMapSize=ue.mapSize,ge.shadowCameraNear=ue.camera.near,ge.shadowCameraFar=ue.camera.far,s.pointShadow[v]=ge,s.pointShadowMap[v]=le,s.pointShadowMatrix[v]=k.shadow.matrix,I++}s.point[v]=ae,v++}else if(k.isHemisphereLight){let ae=n.get(k);ae.skyColor.copy(k.color).multiplyScalar(ie*w),ae.groundColor.copy(k.groundColor).multiplyScalar(ie*w),s.hemi[y]=ae,y++}}M>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let K=s.hash;(K.directionalLength!==_||K.pointLength!==v||K.spotLength!==m||K.rectAreaLength!==M||K.hemiLength!==y||K.numDirectionalShadows!==A||K.numPointShadows!==I||K.numSpotShadows!==D||K.numSpotMaps!==L||K.numLightProbes!==b)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=M,s.point.length=v,s.hemi.length=y,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=D+L-X,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=b,K.directionalLength=_,K.pointLength=v,K.spotLength=m,K.rectAreaLength=M,K.hemiLength=y,K.numDirectionalShadows=A,K.numPointShadows=I,K.numSpotShadows=D,K.numSpotMaps=L,K.numLightProbes=b,s.version=kS++)}function c(h,u){let d=0,p=0,g=0,_=0,v=0,m=u.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let A=h[M];if(A.isDirectionalLight){let I=s.directional[d];I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),d++}else if(A.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let I=s.rectArea[_];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(m),a.identity(),o.copy(A.matrixWorld),o.premultiply(m),a.extractRotation(o),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let I=s.point[p];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(m),p++}else if(A.isHemisphereLight){let I=s.hemi[v];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(m),v++}}}return{setup:l,setupView:c,state:s}}function ug(t,e){let n=new HS(t,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){n.setup(i,u)}function c(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GS(t,e){let n=new WeakMap;function i(r,o=0){let a=n.get(r),l;return a===void 0?(l=new ug(t,e),n.set(r,[l])):o>=a.length?(l=new ug(t,e),a.push(l)):l=a[o],l}function s(){n=new WeakMap}return{get:i,dispose:s}}var nf=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sf=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},VS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WS=`uniform sampler2D shadow_pass;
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
}`;function XS(t,e,n){let i=new _l,s=new _e,r=new _e,o=new $n,a=new nf({depthPacking:Ky}),l=new sf,c={},h=n.maxTextureSize,u={[Mr]:yi,[yi]:Mr,[jn]:jn},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:VS,fragmentShader:WS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ag;let m=this.type;this.render=function(D,L,X){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let b=t.getRenderTarget(),w=t.getActiveCubeFace(),K=t.getActiveMipmapLevel(),se=t.state;se.setBlending(vs),se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);let he=m!==ks&&this.type===ks,k=m===ks&&this.type!==ks;for(let q=0,ie=D.length;q<ie;q++){let ce=D[q],le=ce.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;s.copy(le.mapSize);let ae=le.getFrameExtents();if(s.multiply(ae),r.copy(le.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,le.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,le.mapSize.y=r.y)),le.map===null||he===!0||k===!0){let ge=this.type!==ks?{minFilter:ci,magFilter:ci}:{};le.map!==null&&le.map.dispose(),le.map=new hi(s.x,s.y,ge),le.map.texture.name=ce.name+".shadowMap",le.camera.updateProjectionMatrix()}t.setRenderTarget(le.map),t.clear();let ue=le.getViewportCount();for(let ge=0;ge<ue;ge++){let Te=le.getViewport(ge);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),se.viewport(o),le.updateMatrices(ce,ge),i=le.getFrustum(),A(L,X,le.camera,ce,this.type)}le.isPointLightShadow!==!0&&this.type===ks&&M(le,X),le.needsUpdate=!1}m=this.type,v.needsUpdate=!1,t.setRenderTarget(b,w,K)};function M(D,L){let X=e.update(_);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new hi(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,t.setRenderTarget(D.mapPass),t.clear(),t.renderBufferDirect(L,null,X,d,_,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,t.setRenderTarget(D.map),t.clear(),t.renderBufferDirect(L,null,X,p,_,null)}function y(D,L,X,b){let w=null,K=X.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(K!==void 0)w=K;else if(w=X.isPointLight===!0?l:a,t.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let se=w.uuid,he=L.uuid,k=c[se];k===void 0&&(k={},c[se]=k);let q=k[he];q===void 0&&(q=w.clone(),k[he]=q,L.addEventListener("dispose",I)),w=q}if(w.visible=L.visible,w.wireframe=L.wireframe,b===ks?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,X.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let se=t.properties.get(w);se.light=X}return w}function A(D,L,X,b,w){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&w===ks)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,D.matrixWorld);let he=e.update(D),k=D.material;if(Array.isArray(k)){let q=he.groups;for(let ie=0,ce=q.length;ie<ce;ie++){let le=q[ie],ae=k[le.materialIndex];if(ae&&ae.visible){let ue=y(D,ae,b,w);D.onBeforeShadow(t,D,L,X,he,ue,le),t.renderBufferDirect(X,null,he,ue,D,le),D.onAfterShadow(t,D,L,X,he,ue,le)}}}else if(k.visible){let q=y(D,k,b,w);D.onBeforeShadow(t,D,L,X,he,q,null),t.renderBufferDirect(X,null,he,q,D,null),D.onAfterShadow(t,D,L,X,he,q,null)}}let se=D.children;for(let he=0,k=se.length;he<k;he++)A(se[he],L,X,b,w)}function I(D){D.target.removeEventListener("dispose",I);for(let X in c){let b=c[X],w=D.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function $S(t,e,n){let i=n.isWebGL2;function s(){let U=!1,G=new $n,W=null,pe=new $n(0,0,0,0);return{setMask:function(me){W!==me&&!U&&(t.colorMask(me,me,me,me),W=me)},setLocked:function(me){U=me},setClear:function(me,Qe,ft,at,Nt){Nt===!0&&(me*=at,Qe*=at,ft*=at),G.set(me,Qe,ft,at),pe.equals(G)===!1&&(t.clearColor(me,Qe,ft,at),pe.copy(G))},reset:function(){U=!1,W=null,pe.set(-1,0,0,0)}}}function r(){let U=!1,G=null,W=null,pe=null;return{setTest:function(me){me?Be(t.DEPTH_TEST):Ze(t.DEPTH_TEST)},setMask:function(me){G!==me&&!U&&(t.depthMask(me),G=me)},setFunc:function(me){if(W!==me){switch(me){case Ly:t.depthFunc(t.NEVER);break;case Iy:t.depthFunc(t.ALWAYS);break;case Ny:t.depthFunc(t.LESS);break;case Vc:t.depthFunc(t.LEQUAL);break;case Dy:t.depthFunc(t.EQUAL);break;case Uy:t.depthFunc(t.GEQUAL);break;case Oy:t.depthFunc(t.GREATER);break;case Fy:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}W=me}},setLocked:function(me){U=me},setClear:function(me){pe!==me&&(t.clearDepth(me),pe=me)},reset:function(){U=!1,G=null,W=null,pe=null}}}function o(){let U=!1,G=null,W=null,pe=null,me=null,Qe=null,ft=null,at=null,Nt=null;return{setTest:function(vt){U||(vt?Be(t.STENCIL_TEST):Ze(t.STENCIL_TEST))},setMask:function(vt){G!==vt&&!U&&(t.stencilMask(vt),G=vt)},setFunc:function(vt,_t,Xt){(W!==vt||pe!==_t||me!==Xt)&&(t.stencilFunc(vt,_t,Xt),W=vt,pe=_t,me=Xt)},setOp:function(vt,_t,Xt){(Qe!==vt||ft!==_t||at!==Xt)&&(t.stencilOp(vt,_t,Xt),Qe=vt,ft=_t,at=Xt)},setLocked:function(vt){U=vt},setClear:function(vt){Nt!==vt&&(t.clearStencil(vt),Nt=vt)},reset:function(){U=!1,G=null,W=null,pe=null,me=null,Qe=null,ft=null,at=null,Nt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,_=[],v=null,m=!1,M=null,y=null,A=null,I=null,D=null,L=null,X=null,b=new Le(0,0,0),w=0,K=!1,se=null,he=null,k=null,q=null,ie=null,ce=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,ae=0,ue=t.getParameter(t.VERSION);ue.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ue)[1]),le=ae>=1):ue.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),le=ae>=2);let ge=null,Te={},J=t.getParameter(t.SCISSOR_BOX),de=t.getParameter(t.VIEWPORT),Ae=new $n().fromArray(J),Ne=new $n().fromArray(de);function Ie(U,G,W,pe){let me=new Uint8Array(4),Qe=t.createTexture();t.bindTexture(U,Qe),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ft=0;ft<W;ft++)i&&(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)?t.texImage3D(G,0,t.RGBA,1,1,pe,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D(G+ft,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return Qe}let Ye={};Ye[t.TEXTURE_2D]=Ie(t.TEXTURE_2D,t.TEXTURE_2D,1),Ye[t.TEXTURE_CUBE_MAP]=Ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[t.TEXTURE_2D_ARRAY]=Ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ye[t.TEXTURE_3D]=Ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Be(t.DEPTH_TEST),l.setFunc(Vc),ct(!1),T($m),Be(t.CULL_FACE),Ue(vs);function Be(U){d[U]!==!0&&(t.enable(U),d[U]=!0)}function Ze(U){d[U]!==!1&&(t.disable(U),d[U]=!1)}function ot(U,G){return p[U]!==G?(t.bindFramebuffer(U,G),p[U]=G,i&&(U===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=G),U===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=G)),!0):!1}function j(U,G){let W=_,pe=!1;if(U)if(W=g.get(G),W===void 0&&(W=[],g.set(G,W)),U.isWebGLMultipleRenderTargets){let me=U.texture;if(W.length!==me.length||W[0]!==t.COLOR_ATTACHMENT0){for(let Qe=0,ft=me.length;Qe<ft;Qe++)W[Qe]=t.COLOR_ATTACHMENT0+Qe;W.length=me.length,pe=!0}}else W[0]!==t.COLOR_ATTACHMENT0&&(W[0]=t.COLOR_ATTACHMENT0,pe=!0);else W[0]!==t.BACK&&(W[0]=t.BACK,pe=!0);pe&&(n.isWebGL2?t.drawBuffers(W):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(W))}function yn(U){return v!==U?(t.useProgram(U),v=U,!0):!1}let ze={[jr]:t.FUNC_ADD,[gy]:t.FUNC_SUBTRACT,[vy]:t.FUNC_REVERSE_SUBTRACT};if(i)ze[jm]=t.MIN,ze[Zm]=t.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(ze[jm]=U.MIN_EXT,ze[Zm]=U.MAX_EXT)}let Ke={[_y]:t.ZERO,[yy]:t.ONE,[xy]:t.SRC_COLOR,[Fd]:t.SRC_ALPHA,[Ty]:t.SRC_ALPHA_SATURATE,[Ey]:t.DST_COLOR,[by]:t.DST_ALPHA,[My]:t.ONE_MINUS_SRC_COLOR,[Bd]:t.ONE_MINUS_SRC_ALPHA,[wy]:t.ONE_MINUS_DST_COLOR,[Sy]:t.ONE_MINUS_DST_ALPHA,[Ay]:t.CONSTANT_COLOR,[Ry]:t.ONE_MINUS_CONSTANT_COLOR,[Cy]:t.CONSTANT_ALPHA,[Py]:t.ONE_MINUS_CONSTANT_ALPHA};function Ue(U,G,W,pe,me,Qe,ft,at,Nt,vt){if(U===vs){m===!0&&(Ze(t.BLEND),m=!1);return}if(m===!1&&(Be(t.BLEND),m=!0),U!==my){if(U!==M||vt!==K){if((y!==jr||D!==jr)&&(t.blendEquation(t.FUNC_ADD),y=jr,D=jr),vt)switch(U){case ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xn:t.blendFunc(t.ONE,t.ONE);break;case qm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ym:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xn:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case qm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ym:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,I=null,L=null,X=null,b.set(0,0,0),w=0,M=U,K=vt}return}me=me||G,Qe=Qe||W,ft=ft||pe,(G!==y||me!==D)&&(t.blendEquationSeparate(ze[G],ze[me]),y=G,D=me),(W!==A||pe!==I||Qe!==L||ft!==X)&&(t.blendFuncSeparate(Ke[W],Ke[pe],Ke[Qe],Ke[ft]),A=W,I=pe,L=Qe,X=ft),(at.equals(b)===!1||Nt!==w)&&(t.blendColor(at.r,at.g,at.b,Nt),b.copy(at),w=Nt),M=U,K=!1}function zt(U,G){U.side===jn?Ze(t.CULL_FACE):Be(t.CULL_FACE);let W=U.side===yi;G&&(W=!W),ct(W),U.blending===ra&&U.transparent===!1?Ue(vs):Ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let pe=U.stencilWrite;c.setTest(pe),pe&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),N(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Be(t.SAMPLE_ALPHA_TO_COVERAGE):Ze(t.SAMPLE_ALPHA_TO_COVERAGE)}function ct(U){se!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),se=U)}function T(U){U!==dy?(Be(t.CULL_FACE),U!==he&&(U===$m?t.cullFace(t.BACK):U===fy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ze(t.CULL_FACE),he=U}function f(U){U!==k&&(le&&t.lineWidth(U),k=U)}function N(U,G,W){U?(Be(t.POLYGON_OFFSET_FILL),(q!==G||ie!==W)&&(t.polygonOffset(G,W),q=G,ie=W)):Ze(t.POLYGON_OFFSET_FILL)}function E(U){U?Be(t.SCISSOR_TEST):Ze(t.SCISSOR_TEST)}function C(U){U===void 0&&(U=t.TEXTURE0+ce-1),ge!==U&&(t.activeTexture(U),ge=U)}function S(U,G,W){W===void 0&&(ge===null?W=t.TEXTURE0+ce-1:W=ge);let pe=Te[W];pe===void 0&&(pe={type:void 0,texture:void 0},Te[W]=pe),(pe.type!==U||pe.texture!==G)&&(ge!==W&&(t.activeTexture(W),ge=W),t.bindTexture(U,G||Ye[U]),pe.type=U,pe.texture=G)}function F(){let U=Te[ge];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function P(){try{t.compressedTexImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{t.compressedTexImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{t.texSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{t.texSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{t.texStorage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{t.texStorage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $e(){try{t.texImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{t.texImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(U){Ae.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Ae.copy(U))}function Lt(U){Ne.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),Ne.copy(U))}function Wt(U,G){let W=u.get(G);W===void 0&&(W=new WeakMap,u.set(G,W));let pe=W.get(U);pe===void 0&&(pe=t.getUniformBlockIndex(G,U.name),W.set(U,pe))}function We(U,G){let pe=u.get(G).get(U);h.get(G)!==pe&&(t.uniformBlockBinding(G,pe,U.__bindingPointIndex),h.set(G,pe))}function fe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},ge=null,Te={},p={},g=new WeakMap,_=[],v=null,m=!1,M=null,y=null,A=null,I=null,D=null,L=null,X=null,b=new Le(0,0,0),w=0,K=!1,se=null,he=null,k=null,q=null,ie=null,Ae.set(0,0,t.canvas.width,t.canvas.height),Ne.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Be,disable:Ze,bindFramebuffer:ot,drawBuffers:j,useProgram:yn,setBlending:Ue,setMaterial:zt,setFlipSided:ct,setCullFace:T,setLineWidth:f,setPolygonOffset:N,setScissorTest:E,activeTexture:C,bindTexture:S,unbindTexture:F,compressedTexImage2D:P,compressedTexImage3D:$,texImage2D:$e,texImage3D:Pe,updateUBOMapping:Wt,uniformBlockBinding:We,texStorage2D:ke,texStorage3D:Je,texSubImage2D:te,texSubImage3D:ye,compressedTexSubImage2D:ne,compressedTexSubImage3D:st,scissor:De,viewport:Lt,reset:fe}}function qS(t,e,n,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,f){return p?new OffscreenCanvas(T,f):gl("canvas")}function _(T,f,N,E){let C=1;if((T.width>E||T.height>E)&&(C=E/Math.max(T.width,T.height)),C<1||f===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let S=f?Xd:Math.floor,F=S(C*T.width),P=S(C*T.height);u===void 0&&(u=g(F,P));let $=N?g(F,P):u;return $.width=F,$.height=P,$.getContext("2d").drawImage(T,0,0,F,P),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+F+"x"+P+")."),$}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function v(T){return R0(T.width)&&R0(T.height)}function m(T){return a?!1:T.wrapS!==Ri||T.wrapT!==Ri||T.minFilter!==ci&&T.minFilter!==ki}function M(T,f){return T.generateMipmaps&&f&&T.minFilter!==ci&&T.minFilter!==ki}function y(T){t.generateMipmap(T)}function A(T,f,N,E,C=!1){if(a===!1)return f;if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let S=f;if(f===t.RED&&(N===t.FLOAT&&(S=t.R32F),N===t.HALF_FLOAT&&(S=t.R16F),N===t.UNSIGNED_BYTE&&(S=t.R8)),f===t.RED_INTEGER&&(N===t.UNSIGNED_BYTE&&(S=t.R8UI),N===t.UNSIGNED_SHORT&&(S=t.R16UI),N===t.UNSIGNED_INT&&(S=t.R32UI),N===t.BYTE&&(S=t.R8I),N===t.SHORT&&(S=t.R16I),N===t.INT&&(S=t.R32I)),f===t.RG&&(N===t.FLOAT&&(S=t.RG32F),N===t.HALF_FLOAT&&(S=t.RG16F),N===t.UNSIGNED_BYTE&&(S=t.RG8)),f===t.RGBA){let F=C?$c:Gt.getTransfer(E);N===t.FLOAT&&(S=t.RGBA32F),N===t.HALF_FLOAT&&(S=t.RGBA16F),N===t.UNSIGNED_BYTE&&(S=F===Zt?t.SRGB8_ALPHA8:t.RGBA8),N===t.UNSIGNED_SHORT_4_4_4_4&&(S=t.RGBA4),N===t.UNSIGNED_SHORT_5_5_5_1&&(S=t.RGB5_A1)}return(S===t.R16F||S===t.R32F||S===t.RG16F||S===t.RG32F||S===t.RGBA16F||S===t.RGBA32F)&&e.get("EXT_color_buffer_float"),S}function I(T,f,N){return M(T,N)===!0||T.isFramebufferTexture&&T.minFilter!==ci&&T.minFilter!==ki?Math.log2(Math.max(f.width,f.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?f.mipmaps.length:1}function D(T){return T===ci||T===Km||T===td?t.NEAREST:t.LINEAR}function L(T){let f=T.target;f.removeEventListener("dispose",L),b(f),f.isVideoTexture&&h.delete(f)}function X(T){let f=T.target;f.removeEventListener("dispose",X),K(f)}function b(T){let f=i.get(T);if(f.__webglInit===void 0)return;let N=T.source,E=d.get(N);if(E){let C=E[f.__cacheKey];C.usedTimes--,C.usedTimes===0&&w(T),Object.keys(E).length===0&&d.delete(N)}i.remove(T)}function w(T){let f=i.get(T);t.deleteTexture(f.__webglTexture);let N=T.source,E=d.get(N);delete E[f.__cacheKey],o.memory.textures--}function K(T){let f=T.texture,N=i.get(T),E=i.get(f);if(E.__webglTexture!==void 0&&(t.deleteTexture(E.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(N.__webglFramebuffer[C]))for(let S=0;S<N.__webglFramebuffer[C].length;S++)t.deleteFramebuffer(N.__webglFramebuffer[C][S]);else t.deleteFramebuffer(N.__webglFramebuffer[C]);N.__webglDepthbuffer&&t.deleteRenderbuffer(N.__webglDepthbuffer[C])}else{if(Array.isArray(N.__webglFramebuffer))for(let C=0;C<N.__webglFramebuffer.length;C++)t.deleteFramebuffer(N.__webglFramebuffer[C]);else t.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&t.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&t.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let C=0;C<N.__webglColorRenderbuffer.length;C++)N.__webglColorRenderbuffer[C]&&t.deleteRenderbuffer(N.__webglColorRenderbuffer[C]);N.__webglDepthRenderbuffer&&t.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let C=0,S=f.length;C<S;C++){let F=i.get(f[C]);F.__webglTexture&&(t.deleteTexture(F.__webglTexture),o.memory.textures--),i.remove(f[C])}i.remove(f),i.remove(T)}let se=0;function he(){se=0}function k(){let T=se;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),se+=1,T}function q(T){let f=[];return f.push(T.wrapS),f.push(T.wrapT),f.push(T.wrapR||0),f.push(T.magFilter),f.push(T.minFilter),f.push(T.anisotropy),f.push(T.internalFormat),f.push(T.format),f.push(T.type),f.push(T.generateMipmaps),f.push(T.premultiplyAlpha),f.push(T.flipY),f.push(T.unpackAlignment),f.push(T.colorSpace),f.join()}function ie(T,f){let N=i.get(T);if(T.isVideoTexture&&zt(T),T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){let E=T.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(N,T,f);return}}n.bindTexture(t.TEXTURE_2D,N.__webglTexture,t.TEXTURE0+f)}function ce(T,f){let N=i.get(T);if(T.version>0&&N.__version!==T.version){Ae(N,T,f);return}n.bindTexture(t.TEXTURE_2D_ARRAY,N.__webglTexture,t.TEXTURE0+f)}function le(T,f){let N=i.get(T);if(T.version>0&&N.__version!==T.version){Ae(N,T,f);return}n.bindTexture(t.TEXTURE_3D,N.__webglTexture,t.TEXTURE0+f)}function ae(T,f){let N=i.get(T);if(T.version>0&&N.__version!==T.version){Ne(N,T,f);return}n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+f)}let ue={[pl]:t.REPEAT,[Ri]:t.CLAMP_TO_EDGE,[Hd]:t.MIRRORED_REPEAT},ge={[ci]:t.NEAREST,[Km]:t.NEAREST_MIPMAP_NEAREST,[td]:t.NEAREST_MIPMAP_LINEAR,[ki]:t.LINEAR,[Hy]:t.LINEAR_MIPMAP_NEAREST,[ml]:t.LINEAR_MIPMAP_LINEAR},Te={[Qy]:t.NEVER,[rx]:t.ALWAYS,[ex]:t.LESS,[Fg]:t.LEQUAL,[tx]:t.EQUAL,[sx]:t.GEQUAL,[nx]:t.GREATER,[ix]:t.NOTEQUAL};function J(T,f,N){if(N?(t.texParameteri(T,t.TEXTURE_WRAP_S,ue[f.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,ue[f.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,ue[f.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,ge[f.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,ge[f.minFilter])):(t.texParameteri(T,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(T,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(f.wrapS!==Ri||f.wrapT!==Ri)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(T,t.TEXTURE_MAG_FILTER,D(f.magFilter)),t.texParameteri(T,t.TEXTURE_MIN_FILTER,D(f.minFilter)),f.minFilter!==ci&&f.minFilter!==ki&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),f.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Te[f.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");if(f.magFilter===ci||f.minFilter!==td&&f.minFilter!==ml||f.type===_r&&e.has("OES_texture_float_linear")===!1||a===!1&&f.type===is&&e.has("OES_texture_half_float_linear")===!1)return;(f.anisotropy>1||i.get(f).__currentAnisotropy)&&(t.texParameterf(T,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,s.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy)}}function de(T,f){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,f.addEventListener("dispose",L));let E=f.source,C=d.get(E);C===void 0&&(C={},d.set(E,C));let S=q(f);if(S!==T.__cacheKey){C[S]===void 0&&(C[S]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,N=!0),C[S].usedTimes++;let F=C[T.__cacheKey];F!==void 0&&(C[T.__cacheKey].usedTimes--,F.usedTimes===0&&w(f)),T.__cacheKey=S,T.__webglTexture=C[S].texture}return N}function Ae(T,f,N){let E=t.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(E=t.TEXTURE_2D_ARRAY),f.isData3DTexture&&(E=t.TEXTURE_3D);let C=de(T,f),S=f.source;n.bindTexture(E,T.__webglTexture,t.TEXTURE0+N);let F=i.get(S);if(S.version!==F.__version||C===!0){n.activeTexture(t.TEXTURE0+N);let P=Gt.getPrimaries(Gt.workingColorSpace),$=f.colorSpace===zi?null:Gt.getPrimaries(f.colorSpace),te=f.colorSpace===zi||P===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=m(f)&&v(f.image)===!1,ne=_(f.image,ye,!1,s.maxTextureSize);ne=ct(f,ne);let st=v(ne)||a,ke=r.convert(f.format,f.colorSpace),Je=r.convert(f.type),$e=A(f.internalFormat,ke,Je,f.colorSpace,f.isVideoTexture);J(E,f,st);let Pe,De=f.mipmaps,Lt=a&&f.isVideoTexture!==!0&&$e!==Ug,Wt=F.__version===void 0||C===!0,We=I(f,ne,st);if(f.isDepthTexture)$e=t.DEPTH_COMPONENT,a?f.type===_r?$e=t.DEPTH_COMPONENT32F:f.type===vr?$e=t.DEPTH_COMPONENT24:f.type===Jr?$e=t.DEPTH24_STENCIL8:$e=t.DEPTH_COMPONENT16:f.type===_r&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),f.format===Qr&&$e===t.DEPTH_COMPONENT&&f.type!==Uf&&f.type!==vr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),f.type=vr,Je=r.convert(f.type)),f.format===ha&&$e===t.DEPTH_COMPONENT&&($e=t.DEPTH_STENCIL,f.type!==Jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),f.type=Jr,Je=r.convert(f.type))),Wt&&(Lt?n.texStorage2D(t.TEXTURE_2D,1,$e,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,$e,ne.width,ne.height,0,ke,Je,null));else if(f.isDataTexture)if(De.length>0&&st){Lt&&Wt&&n.texStorage2D(t.TEXTURE_2D,We,$e,De[0].width,De[0].height);for(let fe=0,U=De.length;fe<U;fe++)Pe=De[fe],Lt?n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,ke,Je,Pe.data):n.texImage2D(t.TEXTURE_2D,fe,$e,Pe.width,Pe.height,0,ke,Je,Pe.data);f.generateMipmaps=!1}else Lt?(Wt&&n.texStorage2D(t.TEXTURE_2D,We,$e,ne.width,ne.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ne.width,ne.height,ke,Je,ne.data)):n.texImage2D(t.TEXTURE_2D,0,$e,ne.width,ne.height,0,ke,Je,ne.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){Lt&&Wt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,$e,De[0].width,De[0].height,ne.depth);for(let fe=0,U=De.length;fe<U;fe++)Pe=De[fe],f.format!==ns?ke!==null?Lt?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,Pe.width,Pe.height,ne.depth,ke,Pe.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,$e,Pe.width,Pe.height,ne.depth,0,Pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,Pe.width,Pe.height,ne.depth,ke,Je,Pe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,$e,Pe.width,Pe.height,ne.depth,0,ke,Je,Pe.data)}else{Lt&&Wt&&n.texStorage2D(t.TEXTURE_2D,We,$e,De[0].width,De[0].height);for(let fe=0,U=De.length;fe<U;fe++)Pe=De[fe],f.format!==ns?ke!==null?Lt?n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,ke,Pe.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,$e,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,ke,Je,Pe.data):n.texImage2D(t.TEXTURE_2D,fe,$e,Pe.width,Pe.height,0,ke,Je,Pe.data)}else if(f.isDataArrayTexture)Lt?(Wt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,$e,ne.width,ne.height,ne.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ke,Je,ne.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,$e,ne.width,ne.height,ne.depth,0,ke,Je,ne.data);else if(f.isData3DTexture)Lt?(Wt&&n.texStorage3D(t.TEXTURE_3D,We,$e,ne.width,ne.height,ne.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ke,Je,ne.data)):n.texImage3D(t.TEXTURE_3D,0,$e,ne.width,ne.height,ne.depth,0,ke,Je,ne.data);else if(f.isFramebufferTexture){if(Wt)if(Lt)n.texStorage2D(t.TEXTURE_2D,We,$e,ne.width,ne.height);else{let fe=ne.width,U=ne.height;for(let G=0;G<We;G++)n.texImage2D(t.TEXTURE_2D,G,$e,fe,U,0,ke,Je,null),fe>>=1,U>>=1}}else if(De.length>0&&st){Lt&&Wt&&n.texStorage2D(t.TEXTURE_2D,We,$e,De[0].width,De[0].height);for(let fe=0,U=De.length;fe<U;fe++)Pe=De[fe],Lt?n.texSubImage2D(t.TEXTURE_2D,fe,0,0,ke,Je,Pe):n.texImage2D(t.TEXTURE_2D,fe,$e,ke,Je,Pe);f.generateMipmaps=!1}else Lt?(Wt&&n.texStorage2D(t.TEXTURE_2D,We,$e,ne.width,ne.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ke,Je,ne)):n.texImage2D(t.TEXTURE_2D,0,$e,ke,Je,ne);M(f,st)&&y(E),F.__version=S.version,f.onUpdate&&f.onUpdate(f)}T.__version=f.version}function Ne(T,f,N){if(f.image.length!==6)return;let E=de(T,f),C=f.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+N);let S=i.get(C);if(C.version!==S.__version||E===!0){n.activeTexture(t.TEXTURE0+N);let F=Gt.getPrimaries(Gt.workingColorSpace),P=f.colorSpace===zi?null:Gt.getPrimaries(f.colorSpace),$=f.colorSpace===zi||F===P?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let te=f.isCompressedTexture||f.image[0].isCompressedTexture,ye=f.image[0]&&f.image[0].isDataTexture,ne=[];for(let fe=0;fe<6;fe++)!te&&!ye?ne[fe]=_(f.image[fe],!1,!0,s.maxCubemapSize):ne[fe]=ye?f.image[fe].image:f.image[fe],ne[fe]=ct(f,ne[fe]);let st=ne[0],ke=v(st)||a,Je=r.convert(f.format,f.colorSpace),$e=r.convert(f.type),Pe=A(f.internalFormat,Je,$e,f.colorSpace),De=a&&f.isVideoTexture!==!0,Lt=S.__version===void 0||E===!0,Wt=I(f,st,ke);J(t.TEXTURE_CUBE_MAP,f,ke);let We;if(te){De&&Lt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Wt,Pe,st.width,st.height);for(let fe=0;fe<6;fe++){We=ne[fe].mipmaps;for(let U=0;U<We.length;U++){let G=We[U];f.format!==ns?Je!==null?De?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,0,0,G.width,G.height,Je,G.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,Pe,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,0,0,G.width,G.height,Je,$e,G.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,Pe,G.width,G.height,0,Je,$e,G.data)}}}else{We=f.mipmaps,De&&Lt&&(We.length>0&&Wt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Wt,Pe,ne[0].width,ne[0].height));for(let fe=0;fe<6;fe++)if(ye){De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ne[fe].width,ne[fe].height,Je,$e,ne[fe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Pe,ne[fe].width,ne[fe].height,0,Je,$e,ne[fe].data);for(let U=0;U<We.length;U++){let W=We[U].image[fe].image;De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,0,0,W.width,W.height,Je,$e,W.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,Pe,W.width,W.height,0,Je,$e,W.data)}}else{De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Je,$e,ne[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Pe,Je,$e,ne[fe]);for(let U=0;U<We.length;U++){let G=We[U];De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,0,0,Je,$e,G.image[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,Pe,Je,$e,G.image[fe])}}}M(f,ke)&&y(t.TEXTURE_CUBE_MAP),S.__version=C.version,f.onUpdate&&f.onUpdate(f)}T.__version=f.version}function Ie(T,f,N,E,C,S){let F=r.convert(N.format,N.colorSpace),P=r.convert(N.type),$=A(N.internalFormat,F,P,N.colorSpace);if(!i.get(f).__hasExternalTextures){let ye=Math.max(1,f.width>>S),ne=Math.max(1,f.height>>S);C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?n.texImage3D(C,S,$,ye,ne,f.depth,0,F,P,null):n.texImage2D(C,S,$,ye,ne,0,F,P,null)}n.bindFramebuffer(t.FRAMEBUFFER,T),Ue(f)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,E,C,i.get(N).__webglTexture,0,Ke(f)):(C===t.TEXTURE_2D||C>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,E,C,i.get(N).__webglTexture,S),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(T,f,N){if(t.bindRenderbuffer(t.RENDERBUFFER,T),f.depthBuffer&&!f.stencilBuffer){let E=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(N||Ue(f)){let C=f.depthTexture;C&&C.isDepthTexture&&(C.type===_r?E=t.DEPTH_COMPONENT32F:C.type===vr&&(E=t.DEPTH_COMPONENT24));let S=Ke(f);Ue(f)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,S,E,f.width,f.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,S,E,f.width,f.height)}else t.renderbufferStorage(t.RENDERBUFFER,E,f.width,f.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,T)}else if(f.depthBuffer&&f.stencilBuffer){let E=Ke(f);N&&Ue(f)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,E,t.DEPTH24_STENCIL8,f.width,f.height):Ue(f)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,E,t.DEPTH24_STENCIL8,f.width,f.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,f.width,f.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,T)}else{let E=f.isWebGLMultipleRenderTargets===!0?f.texture:[f.texture];for(let C=0;C<E.length;C++){let S=E[C],F=r.convert(S.format,S.colorSpace),P=r.convert(S.type),$=A(S.internalFormat,F,P,S.colorSpace),te=Ke(f);N&&Ue(f)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,te,$,f.width,f.height):Ue(f)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,te,$,f.width,f.height):t.renderbufferStorage(t.RENDERBUFFER,$,f.width,f.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(T,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(f.depthTexture).__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),ie(f.depthTexture,0);let E=i.get(f.depthTexture).__webglTexture,C=Ke(f);if(f.depthTexture.format===Qr)Ue(f)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,E,0,C):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,E,0);else if(f.depthTexture.format===ha)Ue(f)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,E,0,C):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,E,0);else throw new Error("Unknown depthTexture format")}function Ze(T){let f=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!f.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Be(f.__webglFramebuffer,T)}else if(N){f.__webglDepthbuffer=[];for(let E=0;E<6;E++)n.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer[E]),f.__webglDepthbuffer[E]=t.createRenderbuffer(),Ye(f.__webglDepthbuffer[E],T,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer=t.createRenderbuffer(),Ye(f.__webglDepthbuffer,T,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(T,f,N){let E=i.get(T);f!==void 0&&Ie(E.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),N!==void 0&&Ze(T)}function j(T){let f=T.texture,N=i.get(T),E=i.get(f);T.addEventListener("dispose",X),T.isWebGLMultipleRenderTargets!==!0&&(E.__webglTexture===void 0&&(E.__webglTexture=t.createTexture()),E.__version=f.version,o.memory.textures++);let C=T.isWebGLCubeRenderTarget===!0,S=T.isWebGLMultipleRenderTargets===!0,F=v(T)||a;if(C){N.__webglFramebuffer=[];for(let P=0;P<6;P++)if(a&&f.mipmaps&&f.mipmaps.length>0){N.__webglFramebuffer[P]=[];for(let $=0;$<f.mipmaps.length;$++)N.__webglFramebuffer[P][$]=t.createFramebuffer()}else N.__webglFramebuffer[P]=t.createFramebuffer()}else{if(a&&f.mipmaps&&f.mipmaps.length>0){N.__webglFramebuffer=[];for(let P=0;P<f.mipmaps.length;P++)N.__webglFramebuffer[P]=t.createFramebuffer()}else N.__webglFramebuffer=t.createFramebuffer();if(S)if(s.drawBuffers){let P=T.texture;for(let $=0,te=P.length;$<te;$++){let ye=i.get(P[$]);ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&Ue(T)===!1){let P=S?f:[f];N.__webglMultisampledFramebuffer=t.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let $=0;$<P.length;$++){let te=P[$];N.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,N.__webglColorRenderbuffer[$]);let ye=r.convert(te.format,te.colorSpace),ne=r.convert(te.type),st=A(te.internalFormat,ye,ne,te.colorSpace,T.isXRRenderTarget===!0),ke=Ke(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,ke,st,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,N.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=t.createRenderbuffer(),Ye(N.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(C){n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture),J(t.TEXTURE_CUBE_MAP,f,F);for(let P=0;P<6;P++)if(a&&f.mipmaps&&f.mipmaps.length>0)for(let $=0;$<f.mipmaps.length;$++)Ie(N.__webglFramebuffer[P][$],T,f,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+P,$);else Ie(N.__webglFramebuffer[P],T,f,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);M(f,F)&&y(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(S){let P=T.texture;for(let $=0,te=P.length;$<te;$++){let ye=P[$],ne=i.get(ye);n.bindTexture(t.TEXTURE_2D,ne.__webglTexture),J(t.TEXTURE_2D,ye,F),Ie(N.__webglFramebuffer,T,ye,t.COLOR_ATTACHMENT0+$,t.TEXTURE_2D,0),M(ye,F)&&y(t.TEXTURE_2D)}n.unbindTexture()}else{let P=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?P=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(P,E.__webglTexture),J(P,f,F),a&&f.mipmaps&&f.mipmaps.length>0)for(let $=0;$<f.mipmaps.length;$++)Ie(N.__webglFramebuffer[$],T,f,t.COLOR_ATTACHMENT0,P,$);else Ie(N.__webglFramebuffer,T,f,t.COLOR_ATTACHMENT0,P,0);M(f,F)&&y(P),n.unbindTexture()}T.depthBuffer&&Ze(T)}function yn(T){let f=v(T)||a,N=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let E=0,C=N.length;E<C;E++){let S=N[E];if(M(S,f)){let F=T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,P=i.get(S).__webglTexture;n.bindTexture(F,P),y(F),n.unbindTexture()}}}function ze(T){if(a&&T.samples>0&&Ue(T)===!1){let f=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],N=T.width,E=T.height,C=t.COLOR_BUFFER_BIT,S=[],F=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,P=i.get(T),$=T.isWebGLMultipleRenderTargets===!0;if($)for(let te=0;te<f.length;te++)n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let te=0;te<f.length;te++){S.push(t.COLOR_ATTACHMENT0+te),T.depthBuffer&&S.push(F);let ye=P.__ignoreDepthValues!==void 0?P.__ignoreDepthValues:!1;if(ye===!1&&(T.depthBuffer&&(C|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&(C|=t.STENCIL_BUFFER_BIT)),$&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,P.__webglColorRenderbuffer[te]),ye===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[F]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[F])),$){let ne=i.get(f[te]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne,0)}t.blitFramebuffer(0,0,N,E,0,0,N,E,C,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,S)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let te=0;te<f.length;te++){n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,P.__webglColorRenderbuffer[te]);let ye=i.get(f[te]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.TEXTURE_2D,ye,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}}function Ke(T){return Math.min(s.maxSamples,T.samples)}function Ue(T){let f=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function zt(T){let f=o.render.frame;h.get(T)!==f&&(h.set(T,f),T.update())}function ct(T,f){let N=T.colorSpace,E=T.format,C=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Vd||N!==Ws&&N!==zi&&(Gt.getTransfer(N)===Zt?a===!1?e.has("EXT_sRGB")===!0&&E===ns?(T.format=Vd,T.minFilter=ki,T.generateMipmaps=!1):f=Zc.sRGBToLinear(f):(E!==ns||C!==xr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),f}this.allocateTextureUnit=k,this.resetTextureUnits=he,this.setTexture2D=ie,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ae,this.rebindTextures=ot,this.setupRenderTarget=j,this.updateRenderTargetMipmap=yn,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Ue}function YS(t,e,n){let i=n.isWebGL2;function s(r,o=zi){let a,l=Gt.getTransfer(o);if(r===xr)return t.UNSIGNED_BYTE;if(r===Pg)return t.UNSIGNED_SHORT_4_4_4_4;if(r===Lg)return t.UNSIGNED_SHORT_5_5_5_1;if(r===Gy)return t.BYTE;if(r===Vy)return t.SHORT;if(r===Uf)return t.UNSIGNED_SHORT;if(r===Cg)return t.INT;if(r===vr)return t.UNSIGNED_INT;if(r===_r)return t.FLOAT;if(r===is)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Wy)return t.ALPHA;if(r===ns)return t.RGBA;if(r===Xy)return t.LUMINANCE;if(r===$y)return t.LUMINANCE_ALPHA;if(r===Qr)return t.DEPTH_COMPONENT;if(r===ha)return t.DEPTH_STENCIL;if(r===Vd)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===qy)return t.RED;if(r===Ig)return t.RED_INTEGER;if(r===Yy)return t.RG;if(r===Ng)return t.RG_INTEGER;if(r===Dg)return t.RGBA_INTEGER;if(r===nd||r===id||r===sd||r===rd)if(l===Zt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===nd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===id)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===sd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===nd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===id)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===sd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jm||r===Qm||r===e0||r===t0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Jm)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qm)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===e0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===t0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ug)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===n0||r===i0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===n0)return l===Zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===i0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===s0||r===r0||r===o0||r===a0||r===l0||r===c0||r===h0||r===u0||r===d0||r===f0||r===p0||r===m0||r===g0||r===v0)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===s0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===r0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===o0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===a0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===l0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===c0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===h0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===u0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===d0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===f0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===p0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===m0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===g0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===v0)return l===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===od||r===_0||r===y0)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===od)return l===Zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===y0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jy||r===x0||r===M0||r===b0)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===od)return a.COMPRESSED_RED_RGTC1_EXT;if(r===x0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===M0)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===b0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Jr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}return{convert:s}}var rf=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Hi=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jS={type:"move"},hl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let v=n.getJointPose(_,i),m=this._getHandJoint(c,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},of=class extends br{constructor(e,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=n.getContextAttributes(),v=null,m=null,M=[],y=[],A=new _e,I=null,D=new Yn;D.layers.enable(1),D.viewport=new $n;let L=new Yn;L.layers.enable(2),L.viewport=new $n;let X=[D,L],b=new rf;b.layers.enable(1),b.layers.enable(2);let w=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=M[J];return de===void 0&&(de=new hl,M[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=M[J];return de===void 0&&(de=new hl,M[J]=de),de.getGripSpace()},this.getHand=function(J){let de=M[J];return de===void 0&&(de=new hl,M[J]=de),de.getHandSpace()};function se(J){let de=y.indexOf(J.inputSource);if(de===-1)return;let Ae=M[de];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,c||o),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function he(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",k);for(let J=0;J<M.length;J++){let de=y[J];de!==null&&(y[J]=null,M[J].disconnect(de))}w=null,K=null,e.setRenderTarget(v),p=null,d=null,u=null,s=null,m=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",he),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let de={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new hi(p.framebufferWidth,p.framebufferHeight,{format:ns,type:xr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let de=null,Ae=null,Ne=null;_.depth&&(Ne=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=_.stencil?ha:Qr,Ae=_.stencil?Jr:vr);let Ie={colorFormat:n.RGBA8,depthFormat:Ne,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new hi(d.textureWidth,d.textureHeight,{format:ns,type:xr,depthTexture:new ah(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Ye=e.properties.get(m);Ye.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(J){for(let de=0;de<J.removed.length;de++){let Ae=J.removed[de],Ne=y.indexOf(Ae);Ne>=0&&(y[Ne]=null,M[Ne].disconnect(Ae))}for(let de=0;de<J.added.length;de++){let Ae=J.added[de],Ne=y.indexOf(Ae);if(Ne===-1){for(let Ye=0;Ye<M.length;Ye++)if(Ye>=y.length){y.push(Ae),Ne=Ye;break}else if(y[Ye]===null){y[Ye]=Ae,Ne=Ye;break}if(Ne===-1)break}let Ie=M[Ne];Ie&&Ie.connect(Ae)}}let q=new O,ie=new O;function ce(J,de,Ae){q.setFromMatrixPosition(de.matrixWorld),ie.setFromMatrixPosition(Ae.matrixWorld);let Ne=q.distanceTo(ie),Ie=de.projectionMatrix.elements,Ye=Ae.projectionMatrix.elements,Be=Ie[14]/(Ie[10]-1),Ze=Ie[14]/(Ie[10]+1),ot=(Ie[9]+1)/Ie[5],j=(Ie[9]-1)/Ie[5],yn=(Ie[8]-1)/Ie[0],ze=(Ye[8]+1)/Ye[0],Ke=Be*yn,Ue=Be*ze,zt=Ne/(-yn+ze),ct=zt*-yn;de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ct),J.translateZ(zt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let T=Be+zt,f=Ze+zt,N=Ke-ct,E=Ue+(Ne-ct),C=ot*Ze/f*T,S=j*Ze/f*T;J.projectionMatrix.makePerspective(N,E,C,S,T,f),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function le(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;b.near=L.near=D.near=J.near,b.far=L.far=D.far=J.far,(w!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,K=b.far);let de=J.parent,Ae=b.cameras;le(b,de);for(let Ne=0;Ne<Ae.length;Ne++)le(Ae[Ne],de);Ae.length===2?ce(b,D,L):b.projectionMatrix.copy(D.projectionMatrix),ae(J,b,de)};function ae(J,de,Ae){Ae===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Wd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)};let ue=null;function ge(J,de){if(h=de.getViewerPose(c||o),g=de,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let Ne=!1;Ae.length!==b.cameras.length&&(b.cameras.length=0,Ne=!0);for(let Ie=0;Ie<Ae.length;Ie++){let Ye=Ae[Ie],Be=null;if(p!==null)Be=p.getViewport(Ye);else{let ot=u.getViewSubImage(d,Ye);Be=ot.viewport,Ie===0&&(e.setRenderTargetTextures(m,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(m))}let Ze=X[Ie];Ze===void 0&&(Ze=new Yn,Ze.layers.enable(Ie),Ze.viewport=new $n,X[Ie]=Ze),Ze.matrix.fromArray(Ye.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ye.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Be.x,Be.y,Be.width,Be.height),Ie===0&&(b.matrix.copy(Ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ne===!0&&b.cameras.push(Ze)}}for(let Ae=0;Ae<M.length;Ae++){let Ne=y[Ae],Ie=M[Ae];Ne!==null&&Ie!==void 0&&Ie.update(Ne,de,c||o)}ue&&ue(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let Te=new Hg;Te.setAnimationLoop(ge),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}};function ZS(t,e){function n(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,zg(t)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,M,y,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&p(v,m,A)):m.isMeshMatcapMaterial?(r(v,m),g(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,M,y):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,n(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===yi&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,n(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===yi&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,n(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,n(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(v.envMap.value=M,v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap){v.lightMap.value=m.lightMap;let y=t._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=m.lightMapIntensity*y,n(m.lightMap,v.lightMapTransform)}m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,M,y){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=y*.5,m.map&&(v.map.value=m.map,n(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,v.roughnessMapTransform)),e.get(m).envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,M){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yi&&v.clearcoatNormalScale.value.negate())),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){let M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function KS(t,e,n,i){let s={},r={},o=[],a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let A=y.program;i.uniformBlockBinding(M,A)}function c(M,y){let A=s[M.id];A===void 0&&(g(M),A=h(M),s[M.id]=A,M.addEventListener("dispose",v));let I=y.program;i.updateUBOMapping(M,I);let D=e.render.frame;r[M.id]!==D&&(d(M),r[M.id]=D)}function h(M){let y=u();M.__bindingPointIndex=y;let A=t.createBuffer(),I=M.__size,D=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,I,D),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,A),A}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],A=M.uniforms,I=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let D=0,L=A.length;D<L;D++){let X=Array.isArray(A[D])?A[D]:[A[D]];for(let b=0,w=X.length;b<w;b++){let K=X[b];if(p(K,D,b,I)===!0){let se=K.__offset,he=Array.isArray(K.value)?K.value:[K.value],k=0;for(let q=0;q<he.length;q++){let ie=he[q],ce=_(ie);typeof ie=="number"||typeof ie=="boolean"?(K.__data[0]=ie,t.bufferSubData(t.UNIFORM_BUFFER,se+k,K.__data)):ie.isMatrix3?(K.__data[0]=ie.elements[0],K.__data[1]=ie.elements[1],K.__data[2]=ie.elements[2],K.__data[3]=0,K.__data[4]=ie.elements[3],K.__data[5]=ie.elements[4],K.__data[6]=ie.elements[5],K.__data[7]=0,K.__data[8]=ie.elements[6],K.__data[9]=ie.elements[7],K.__data[10]=ie.elements[8],K.__data[11]=0):(ie.toArray(K.__data,k),k+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,se,K.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(M,y,A,I){let D=M.value,L=y+"_"+A;if(I[L]===void 0)return typeof D=="number"||typeof D=="boolean"?I[L]=D:I[L]=D.clone(),!0;{let X=I[L];if(typeof D=="number"||typeof D=="boolean"){if(X!==D)return I[L]=D,!0}else if(X.equals(D)===!1)return X.copy(D),!0}return!1}function g(M){let y=M.uniforms,A=0,I=16;for(let L=0,X=y.length;L<X;L++){let b=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,K=b.length;w<K;w++){let se=b[w],he=Array.isArray(se.value)?se.value:[se.value];for(let k=0,q=he.length;k<q;k++){let ie=he[k],ce=_(ie),le=A%I;le!==0&&I-le<ce.boundary&&(A+=I-le),se.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=A,A+=ce.storage}}}let D=A%I;return D>0&&(A+=I-D),M.__size=A,M.__cache={},this}function _(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function v(M){let y=M.target;y.removeEventListener("dispose",v);let A=o.indexOf(y.__bindingPointIndex);o.splice(A,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let M in s)t.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var to=class{constructor(e={}){let{canvas:n=ax(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,m=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this._useLegacyLights=!1,this.toneMapping=yr,this.toneMappingExposure=1;let y=this,A=!1,I=0,D=0,L=null,X=-1,b=null,w=new $n,K=new $n,se=null,he=new Le(0),k=0,q=n.width,ie=n.height,ce=1,le=null,ae=null,ue=new $n(0,0,q,ie),ge=new $n(0,0,q,ie),Te=!1,J=new _l,de=!1,Ae=!1,Ne=null,Ie=new hn,Ye=new _e,Be=new O,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ot(){return L===null?ce:1}let j=i;function yn(x,V){for(let Z=0;Z<x.length;Z++){let Q=x[Z],Y=n.getContext(Q,V);if(Y!==null)return Y}return null}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",fe,!1),n.addEventListener("webglcontextrestored",U,!1),n.addEventListener("webglcontextcreationerror",G,!1),j===null){let V=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&V.shift(),j=yn(V,x),j===null)throw yn(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&j instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),j.getShaderPrecisionFormat===void 0&&(j.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let ze,Ke,Ue,zt,ct,T,f,N,E,C,S,F,P,$,te,ye,ne,st,ke,Je,$e,Pe,De,Lt;function Wt(){ze=new g3(j),Ke=new h3(j,ze,e),ze.init(Ke),Pe=new YS(j,ze,Ke),Ue=new $S(j,ze,Ke),zt=new y3(j),ct=new DS,T=new qS(j,ze,Ue,ct,Ke,Pe,zt),f=new d3(y),N=new m3(y),E=new Ax(j,Ke),De=new l3(j,ze,E,Ke),C=new v3(j,E,zt,De),S=new S3(j,C,E,zt),ke=new b3(j,Ke,T),ye=new u3(ct),F=new NS(y,f,N,ze,Ke,De,ye),P=new ZS(y,ct),$=new OS,te=new GS(ze,Ke),st=new a3(y,f,N,Ue,S,d,l),ne=new XS(y,S,Ke),Lt=new KS(j,zt,Ke,Ue),Je=new c3(j,ze,zt,Ke),$e=new _3(j,ze,zt,Ke),zt.programs=F.programs,y.capabilities=Ke,y.extensions=ze,y.properties=ct,y.renderLists=$,y.shadowMap=ne,y.state=Ue,y.info=zt}Wt();let We=new of(y,j);this.xr=We,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let x=ze.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ze.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(x){x!==void 0&&(ce=x,this.setSize(q,ie,!1))},this.getSize=function(x){return x.set(q,ie)},this.setSize=function(x,V,Z=!0){if(We.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=x,ie=V,n.width=Math.floor(x*ce),n.height=Math.floor(V*ce),Z===!0&&(n.style.width=x+"px",n.style.height=V+"px"),this.setViewport(0,0,x,V)},this.getDrawingBufferSize=function(x){return x.set(q*ce,ie*ce).floor()},this.setDrawingBufferSize=function(x,V,Z){q=x,ie=V,ce=Z,n.width=Math.floor(x*Z),n.height=Math.floor(V*Z),this.setViewport(0,0,x,V)},this.getCurrentViewport=function(x){return x.copy(w)},this.getViewport=function(x){return x.copy(ue)},this.setViewport=function(x,V,Z,Q){x.isVector4?ue.set(x.x,x.y,x.z,x.w):ue.set(x,V,Z,Q),Ue.viewport(w.copy(ue).multiplyScalar(ce).floor())},this.getScissor=function(x){return x.copy(ge)},this.setScissor=function(x,V,Z,Q){x.isVector4?ge.set(x.x,x.y,x.z,x.w):ge.set(x,V,Z,Q),Ue.scissor(K.copy(ge).multiplyScalar(ce).floor())},this.getScissorTest=function(){return Te},this.setScissorTest=function(x){Ue.setScissorTest(Te=x)},this.setOpaqueSort=function(x){le=x},this.setTransparentSort=function(x){ae=x},this.getClearColor=function(x){return x.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(x=!0,V=!0,Z=!0){let Q=0;if(x){let Y=!1;if(L!==null){let Re=L.texture.format;Y=Re===Dg||Re===Ng||Re===Ig}if(Y){let Re=L.texture.type,Ge=Re===xr||Re===vr||Re===Uf||Re===Jr||Re===Pg||Re===Lg,nt=st.getClearColor(),it=st.getClearAlpha(),xt=nt.r,dt=nt.g,mt=nt.b;Ge?(p[0]=xt,p[1]=dt,p[2]=mt,p[3]=it,j.clearBufferuiv(j.COLOR,0,p)):(g[0]=xt,g[1]=dt,g[2]=mt,g[3]=it,j.clearBufferiv(j.COLOR,0,g))}else Q|=j.COLOR_BUFFER_BIT}V&&(Q|=j.DEPTH_BUFFER_BIT),Z&&(Q|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",fe,!1),n.removeEventListener("webglcontextrestored",U,!1),n.removeEventListener("webglcontextcreationerror",G,!1),$.dispose(),te.dispose(),ct.dispose(),f.dispose(),N.dispose(),S.dispose(),De.dispose(),Lt.dispose(),F.dispose(),We.dispose(),We.removeEventListener("sessionstart",Nt),We.removeEventListener("sessionend",vt),Ne&&(Ne.dispose(),Ne=null),_t.stop()};function fe(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let x=zt.autoReset,V=ne.enabled,Z=ne.autoUpdate,Q=ne.needsUpdate,Y=ne.type;Wt(),zt.autoReset=x,ne.enabled=V,ne.autoUpdate=Z,ne.needsUpdate=Q,ne.type=Y}function G(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function W(x){let V=x.target;V.removeEventListener("dispose",W),pe(V)}function pe(x){me(x),ct.remove(x)}function me(x){let V=ct.get(x).programs;V!==void 0&&(V.forEach(function(Z){F.releaseProgram(Z)}),x.isShaderMaterial&&F.releaseShaderCache(x))}this.renderBufferDirect=function(x,V,Z,Q,Y,Re){V===null&&(V=Ze);let Ge=Y.isMesh&&Y.matrixWorld.determinant()<0,nt=ja(x,V,Z,Q,Y);Ue.setMaterial(Q,Ge);let it=Z.index,xt=1;if(Q.wireframe===!0){if(it=C.getWireframeAttribute(Z),it===void 0)return;xt=2}let dt=Z.drawRange,mt=Z.attributes.position,dn=dt.start*xt,oi=(dt.start+dt.count)*xt;Re!==null&&(dn=Math.max(dn,Re.start*xt),oi=Math.min(oi,(Re.start+Re.count)*xt)),it!==null?(dn=Math.max(dn,0),oi=Math.min(oi,it.count)):mt!=null&&(dn=Math.max(dn,0),oi=Math.min(oi,mt.count));let An=oi-dn;if(An<0||An===1/0)return;De.setup(Y,Q,nt,Z,it);let Ji,nn=Je;if(it!==null&&(Ji=E.get(it),nn=$e,nn.setIndex(Ji)),Y.isMesh)Q.wireframe===!0?(Ue.setLineWidth(Q.wireframeLinewidth*ot()),nn.setMode(j.LINES)):nn.setMode(j.TRIANGLES);else if(Y.isLine){let bt=Q.linewidth;bt===void 0&&(bt=1),Ue.setLineWidth(bt*ot()),Y.isLineSegments?nn.setMode(j.LINES):Y.isLineLoop?nn.setMode(j.LINE_LOOP):nn.setMode(j.LINE_STRIP)}else Y.isPoints?nn.setMode(j.POINTS):Y.isSprite&&nn.setMode(j.TRIANGLES);if(Y.isBatchedMesh)nn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)nn.renderInstances(dn,An,Y.count);else if(Z.isInstancedBufferGeometry){let bt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Za=Math.min(Z.instanceCount,bt);nn.renderInstances(dn,An,Za)}else nn.render(dn,An)};function Qe(x,V,Z){x.transparent===!0&&x.side===jn&&x.forceSinglePass===!1?(x.side=yi,x.needsUpdate=!0,pt(x,V,Z),x.side=Mr,x.needsUpdate=!0,pt(x,V,Z),x.side=jn):pt(x,V,Z)}this.compile=function(x,V,Z=null){Z===null&&(Z=x),v=te.get(Z),v.init(),M.push(v),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),x!==Z&&x.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(y._useLegacyLights);let Q=new Set;return x.traverse(function(Y){let Re=Y.material;if(Re)if(Array.isArray(Re))for(let Ge=0;Ge<Re.length;Ge++){let nt=Re[Ge];Qe(nt,Z,Y),Q.add(nt)}else Qe(Re,Z,Y),Q.add(Re)}),M.pop(),v=null,Q},this.compileAsync=function(x,V,Z=null){let Q=this.compile(x,V,Z);return new Promise(Y=>{function Re(){if(Q.forEach(function(Ge){ct.get(Ge).currentProgram.isReady()&&Q.delete(Ge)}),Q.size===0){Y(x);return}setTimeout(Re,10)}ze.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let ft=null;function at(x){ft&&ft(x)}function Nt(){_t.stop()}function vt(){_t.start()}let _t=new Hg;_t.setAnimationLoop(at),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(x){ft=x,We.setAnimationLoop(x),x===null?_t.stop():_t.start()},We.addEventListener("sessionstart",Nt),We.addEventListener("sessionend",vt),this.render=function(x,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(V),V=We.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,V,L),v=te.get(x,M.length),v.init(),M.push(v),Ie.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),J.setFromProjectionMatrix(Ie),Ae=this.localClippingEnabled,de=ye.init(this.clippingPlanes,Ae),_=$.get(x,m.length),_.init(),m.push(_),Xt(x,V,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(le,ae),this.info.render.frame++,de===!0&&ye.beginShadows();let Z=v.state.shadowsArray;if(ne.render(Z,x,V),de===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),st.render(_,x),v.setupLights(y._useLegacyLights),V.isArrayCamera){let Q=V.cameras;for(let Y=0,Re=Q.length;Y<Re;Y++){let Ge=Q[Y];ri(_,x,Ge,Ge.viewport)}}else ri(_,x,V);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(y,x,V),De.resetDefaultState(),X=-1,b=null,M.pop(),M.length>0?v=M[M.length-1]:v=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Xt(x,V,Z,Q){if(x.visible===!1)return;if(x.layers.test(V.layers)){if(x.isGroup)Z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(V);else if(x.isLight)v.pushLight(x),x.castShadow&&v.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||J.intersectsSprite(x)){Q&&Be.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ie);let Ge=S.update(x),nt=x.material;nt.visible&&_.push(x,Ge,nt,Z,Be.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||J.intersectsObject(x))){let Ge=S.update(x),nt=x.material;if(Q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Be.copy(x.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Be.copy(Ge.boundingSphere.center)),Be.applyMatrix4(x.matrixWorld).applyMatrix4(Ie)),Array.isArray(nt)){let it=Ge.groups;for(let xt=0,dt=it.length;xt<dt;xt++){let mt=it[xt],dn=nt[mt.materialIndex];dn&&dn.visible&&_.push(x,Ge,dn,Z,Be.z,mt)}}else nt.visible&&_.push(x,Ge,nt,Z,Be.z,null)}}let Re=x.children;for(let Ge=0,nt=Re.length;Ge<nt;Ge++)Xt(Re[Ge],V,Z,Q)}function ri(x,V,Z,Q){let Y=x.opaque,Re=x.transmissive,Ge=x.transparent;v.setupLightsView(Z),de===!0&&ye.setGlobalState(y.clippingPlanes,Z),Re.length>0&&Ui(Y,Re,V,Z),Q&&Ue.viewport(w.copy(Q)),Y.length>0&&Vn(Y,V,Z),Re.length>0&&Vn(Re,V,Z),Ge.length>0&&Vn(Ge,V,Z),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Ui(x,V,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Re=Ke.isWebGL2;Ne===null&&(Ne=new hi(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")?is:xr,minFilter:ml,samples:Re?4:0})),y.getDrawingBufferSize(Ye),Re?Ne.setSize(Ye.x,Ye.y):Ne.setSize(Xd(Ye.x),Xd(Ye.y));let Ge=y.getRenderTarget();y.setRenderTarget(Ne),y.getClearColor(he),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear();let nt=y.toneMapping;y.toneMapping=yr,Vn(x,Z,Q),T.updateMultisampleRenderTarget(Ne),T.updateRenderTargetMipmap(Ne);let it=!1;for(let xt=0,dt=V.length;xt<dt;xt++){let mt=V[xt],dn=mt.object,oi=mt.geometry,An=mt.material,Ji=mt.group;if(An.side===jn&&dn.layers.test(Q.layers)){let nn=An.side;An.side=yi,An.needsUpdate=!0,lt(dn,Z,Q,oi,An,Ji),An.side=nn,An.needsUpdate=!0,it=!0}}it===!0&&(T.updateMultisampleRenderTarget(Ne),T.updateRenderTargetMipmap(Ne)),y.setRenderTarget(Ge),y.setClearColor(he,k),y.toneMapping=nt}function Vn(x,V,Z){let Q=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Re=x.length;Y<Re;Y++){let Ge=x[Y],nt=Ge.object,it=Ge.geometry,xt=Q===null?Ge.material:Q,dt=Ge.group;nt.layers.test(Z.layers)&&lt(nt,V,Z,it,xt,dt)}}function lt(x,V,Z,Q,Y,Re){x.onBeforeRender(y,V,Z,Q,Y,Re),x.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Y.onBeforeRender(y,V,Z,Q,x,Re),Y.transparent===!0&&Y.side===jn&&Y.forceSinglePass===!1?(Y.side=yi,Y.needsUpdate=!0,y.renderBufferDirect(Z,V,Q,Y,x,Re),Y.side=Mr,Y.needsUpdate=!0,y.renderBufferDirect(Z,V,Q,Y,x,Re),Y.side=jn):y.renderBufferDirect(Z,V,Q,Y,x,Re),x.onAfterRender(y,V,Z,Q,Y,Re)}function pt(x,V,Z){V.isScene!==!0&&(V=Ze);let Q=ct.get(x),Y=v.state.lights,Re=v.state.shadowsArray,Ge=Y.state.version,nt=F.getParameters(x,Y.state,Re,V,Z),it=F.getProgramCacheKey(nt),xt=Q.programs;Q.environment=x.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(x.isMeshStandardMaterial?N:f).get(x.envMap||Q.environment),xt===void 0&&(x.addEventListener("dispose",W),xt=new Map,Q.programs=xt);let dt=xt.get(it);if(dt!==void 0){if(Q.currentProgram===dt&&Q.lightsStateVersion===Ge)return Vr(x,nt),dt}else nt.uniforms=F.getUniforms(x),x.onBuild(Z,nt,y),x.onBeforeCompile(nt,y),dt=F.acquireProgram(nt,it),xt.set(it,dt),Q.uniforms=nt.uniforms;let mt=Q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(mt.clippingPlanes=ye.uniform),Vr(x,nt),Q.needsLights=jt(x),Q.lightsStateVersion=Ge,Q.needsLights&&(mt.ambientLightColor.value=Y.state.ambient,mt.lightProbe.value=Y.state.probe,mt.directionalLights.value=Y.state.directional,mt.directionalLightShadows.value=Y.state.directionalShadow,mt.spotLights.value=Y.state.spot,mt.spotLightShadows.value=Y.state.spotShadow,mt.rectAreaLights.value=Y.state.rectArea,mt.ltc_1.value=Y.state.rectAreaLTC1,mt.ltc_2.value=Y.state.rectAreaLTC2,mt.pointLights.value=Y.state.point,mt.pointLightShadows.value=Y.state.pointShadow,mt.hemisphereLights.value=Y.state.hemi,mt.directionalShadowMap.value=Y.state.directionalShadowMap,mt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,mt.spotShadowMap.value=Y.state.spotShadowMap,mt.spotLightMatrix.value=Y.state.spotLightMatrix,mt.spotLightMap.value=Y.state.spotLightMap,mt.pointShadowMap.value=Y.state.pointShadowMap,mt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=dt,Q.uniformsList=null,dt}function _i(x){if(x.uniformsList===null){let V=x.currentProgram.getUniforms();x.uniformsList=aa.seqWithValue(V.seq,x.uniforms)}return x.uniformsList}function Vr(x,V){let Z=ct.get(x);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function ja(x,V,Z,Q,Y){V.isScene!==!0&&(V=Ze),T.resetTextureUnits();let Re=V.fog,Ge=Q.isMeshStandardMaterial?V.environment:null,nt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ws,it=(Q.isMeshStandardMaterial?N:f).get(Q.envMap||Ge),xt=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,dt=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),mt=!!Z.morphAttributes.position,dn=!!Z.morphAttributes.normal,oi=!!Z.morphAttributes.color,An=yr;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(An=y.toneMapping);let Ji=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,nn=Ji!==void 0?Ji.length:0,bt=ct.get(Q),Za=v.state.lights;if(de===!0&&(Ae===!0||x!==b)){let ee=x===b&&Q.id===X;ye.setState(Q,x,ee)}let an=!1;Q.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Za.state.version||bt.outputColorSpace!==nt||Y.isBatchedMesh&&bt.batching===!1||!Y.isBatchedMesh&&bt.batching===!0||Y.isInstancedMesh&&bt.instancing===!1||!Y.isInstancedMesh&&bt.instancing===!0||Y.isSkinnedMesh&&bt.skinning===!1||!Y.isSkinnedMesh&&bt.skinning===!0||Y.isInstancedMesh&&bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&bt.instancingColor===!1&&Y.instanceColor!==null||bt.envMap!==it||Q.fog===!0&&bt.fog!==Re||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==ye.numPlanes||bt.numIntersection!==ye.numIntersection)||bt.vertexAlphas!==xt||bt.vertexTangents!==dt||bt.morphTargets!==mt||bt.morphNormals!==dn||bt.morphColors!==oi||bt.toneMapping!==An||Ke.isWebGL2===!0&&bt.morphTargetsCount!==nn)&&(an=!0):(an=!0,bt.__version=Q.version);let Is=bt.currentProgram;an===!0&&(Is=pt(Q,V,Y));let No=!1,hr=!1,Ka=!1,Wn=Is.getUniforms(),Ns=bt.uniforms;if(Ue.useProgram(Is.program)&&(No=!0,hr=!0,Ka=!0),Q.id!==X&&(X=Q.id,hr=!0),No||b!==x){Wn.setValue(j,"projectionMatrix",x.projectionMatrix),Wn.setValue(j,"viewMatrix",x.matrixWorldInverse);let ee=Wn.map.cameraPosition;ee!==void 0&&ee.setValue(j,Be.setFromMatrixPosition(x.matrixWorld)),Ke.logarithmicDepthBuffer&&Wn.setValue(j,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Wn.setValue(j,"isOrthographic",x.isOrthographicCamera===!0),b!==x&&(b=x,hr=!0,Ka=!0)}if(Y.isSkinnedMesh){Wn.setOptional(j,Y,"bindMatrix"),Wn.setOptional(j,Y,"bindMatrixInverse");let ee=Y.skeleton;ee&&(Ke.floatVertexTextures?(ee.boneTexture===null&&ee.computeBoneTexture(),Wn.setValue(j,"boneTexture",ee.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Wn.setOptional(j,Y,"batchingTexture"),Wn.setValue(j,"batchingTexture",Y._matricesTexture,T));let z=Z.morphAttributes;if((z.position!==void 0||z.normal!==void 0||z.color!==void 0&&Ke.isWebGL2===!0)&&ke.update(Y,Z,Is),(hr||bt.receiveShadow!==Y.receiveShadow)&&(bt.receiveShadow=Y.receiveShadow,Wn.setValue(j,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ns.envMap.value=it,Ns.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),hr&&(Wn.setValue(j,"toneMappingExposure",y.toneMappingExposure),bt.needsLights&&cr(Ns,Ka),Re&&Q.fog===!0&&P.refreshFogUniforms(Ns,Re),P.refreshMaterialUniforms(Ns,Q,ce,ie,Ne),aa.upload(j,_i(bt),Ns,T)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(aa.upload(j,_i(bt),Ns,T),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Wn.setValue(j,"center",Y.center),Wn.setValue(j,"modelViewMatrix",Y.modelViewMatrix),Wn.setValue(j,"normalMatrix",Y.normalMatrix),Wn.setValue(j,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ee=Q.uniformsGroups;for(let B=0,re=ee.length;B<re;B++)if(Ke.isWebGL2){let ve=ee[B];Lt.update(ve,Is),Lt.bind(ve,Is)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Is}function cr(x,V){x.ambientLightColor.needsUpdate=V,x.lightProbe.needsUpdate=V,x.directionalLights.needsUpdate=V,x.directionalLightShadows.needsUpdate=V,x.pointLights.needsUpdate=V,x.pointLightShadows.needsUpdate=V,x.spotLights.needsUpdate=V,x.spotLightShadows.needsUpdate=V,x.rectAreaLights.needsUpdate=V,x.hemisphereLights.needsUpdate=V}function jt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,V,Z){ct.get(x.texture).__webglTexture=V,ct.get(x.depthTexture).__webglTexture=Z;let Q=ct.get(x);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=Z===void 0,Q.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(x,V){let Z=ct.get(x);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(x,V=0,Z=0){L=x,I=V,D=Z;let Q=!0,Y=null,Re=!1,Ge=!1;if(x){let it=ct.get(x);it.__useDefaultFramebuffer!==void 0?(Ue.bindFramebuffer(j.FRAMEBUFFER,null),Q=!1):it.__webglFramebuffer===void 0?T.setupRenderTarget(x):it.__hasExternalTextures&&T.rebindTextures(x,ct.get(x.texture).__webglTexture,ct.get(x.depthTexture).__webglTexture);let xt=x.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(Ge=!0);let dt=ct.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(dt[V])?Y=dt[V][Z]:Y=dt[V],Re=!0):Ke.isWebGL2&&x.samples>0&&T.useMultisampledRTT(x)===!1?Y=ct.get(x).__webglMultisampledFramebuffer:Array.isArray(dt)?Y=dt[Z]:Y=dt,w.copy(x.viewport),K.copy(x.scissor),se=x.scissorTest}else w.copy(ue).multiplyScalar(ce).floor(),K.copy(ge).multiplyScalar(ce).floor(),se=Te;if(Ue.bindFramebuffer(j.FRAMEBUFFER,Y)&&Ke.drawBuffers&&Q&&Ue.drawBuffers(x,Y),Ue.viewport(w),Ue.scissor(K),Ue.setScissorTest(se),Re){let it=ct.get(x.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+V,it.__webglTexture,Z)}else if(Ge){let it=ct.get(x.texture),xt=V||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.__webglTexture,Z||0,xt)}X=-1},this.readRenderTargetPixels=function(x,V,Z,Q,Y,Re,Ge){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ge!==void 0&&(nt=nt[Ge]),nt){Ue.bindFramebuffer(j.FRAMEBUFFER,nt);try{let it=x.texture,xt=it.format,dt=it.type;if(xt!==ns&&Pe.convert(xt)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let mt=dt===is&&(ze.has("EXT_color_buffer_half_float")||Ke.isWebGL2&&ze.has("EXT_color_buffer_float"));if(dt!==xr&&Pe.convert(dt)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_TYPE)&&!(dt===_r&&(Ke.isWebGL2||ze.has("OES_texture_float")||ze.has("WEBGL_color_buffer_float")))&&!mt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=x.width-Q&&Z>=0&&Z<=x.height-Y&&j.readPixels(V,Z,Q,Y,Pe.convert(xt),Pe.convert(dt),Re)}finally{let it=L!==null?ct.get(L).__webglFramebuffer:null;Ue.bindFramebuffer(j.FRAMEBUFFER,it)}}},this.copyFramebufferToTexture=function(x,V,Z=0){let Q=Math.pow(2,-Z),Y=Math.floor(V.image.width*Q),Re=Math.floor(V.image.height*Q);T.setTexture2D(V,0),j.copyTexSubImage2D(j.TEXTURE_2D,Z,0,0,x.x,x.y,Y,Re),Ue.unbindTexture()},this.copyTextureToTexture=function(x,V,Z,Q=0){let Y=V.image.width,Re=V.image.height,Ge=Pe.convert(Z.format),nt=Pe.convert(Z.type);T.setTexture2D(Z,0),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Z.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Q,x.x,x.y,Y,Re,Ge,nt,V.image.data):V.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Q,x.x,x.y,V.mipmaps[0].width,V.mipmaps[0].height,Ge,V.mipmaps[0].data):j.texSubImage2D(j.TEXTURE_2D,Q,x.x,x.y,Ge,nt,V.image),Q===0&&Z.generateMipmaps&&j.generateMipmap(j.TEXTURE_2D),Ue.unbindTexture()},this.copyTextureToTexture3D=function(x,V,Z,Q,Y=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Re=x.max.x-x.min.x+1,Ge=x.max.y-x.min.y+1,nt=x.max.z-x.min.z+1,it=Pe.convert(Q.format),xt=Pe.convert(Q.type),dt;if(Q.isData3DTexture)T.setTexture3D(Q,0),dt=j.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)T.setTexture2DArray(Q,0),dt=j.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Q.unpackAlignment);let mt=j.getParameter(j.UNPACK_ROW_LENGTH),dn=j.getParameter(j.UNPACK_IMAGE_HEIGHT),oi=j.getParameter(j.UNPACK_SKIP_PIXELS),An=j.getParameter(j.UNPACK_SKIP_ROWS),Ji=j.getParameter(j.UNPACK_SKIP_IMAGES),nn=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;j.pixelStorei(j.UNPACK_ROW_LENGTH,nn.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,nn.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,x.min.x),j.pixelStorei(j.UNPACK_SKIP_ROWS,x.min.y),j.pixelStorei(j.UNPACK_SKIP_IMAGES,x.min.z),Z.isDataTexture||Z.isData3DTexture?j.texSubImage3D(dt,Y,V.x,V.y,V.z,Re,Ge,nt,it,xt,nn.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),j.compressedTexSubImage3D(dt,Y,V.x,V.y,V.z,Re,Ge,nt,it,nn.data)):j.texSubImage3D(dt,Y,V.x,V.y,V.z,Re,Ge,nt,it,xt,nn),j.pixelStorei(j.UNPACK_ROW_LENGTH,mt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,dn),j.pixelStorei(j.UNPACK_SKIP_PIXELS,oi),j.pixelStorei(j.UNPACK_SKIP_ROWS,An),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Ji),Y===0&&Q.generateMipmaps&&j.generateMipmap(dt),Ue.unbindTexture()},this.initTexture=function(x){x.isCubeTexture?T.setTextureCube(x,0):x.isData3DTexture?T.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?T.setTexture2DArray(x,0):T.setTexture2D(x,0),Ue.unbindTexture()},this.resetState=function(){I=0,D=0,L=null,Ue.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===Ff?"display-p3":"srgb",n.unpackColorSpace=Gt.workingColorSpace===wh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$t?eo:Og}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===eo?$t:Ws}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},af=class extends to{};af.prototype.isWebGL1Renderer=!0;var fa=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},lf=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Gd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ai=new O,lh=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)ai.fromBufferAttribute(this,n),ai.applyMatrix4(e),this.setXYZ(n,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)ai.fromBufferAttribute(this,n),ai.applyNormalMatrix(e),this.setXYZ(n,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)ai.fromBufferAttribute(this,n),ai.transformDirection(e),this.setXYZ(n,ai.x,ai.y,ai.z);return this}setX(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Hs(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Hs(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Hs(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Hs(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Mt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends _s{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ko,sl=new O,Jo=new O,Qo=new O,ea=new _e,rl=new _e,qg=new hn,Nc=new O,ol=new O,Dc=new O,dg=new _e,Id=new _e,fg=new _e,no=class extends Fn{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",Ko===void 0){Ko=new Jt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lf(n,5);Ko.setIndex([0,1,2,0,2,3]),Ko.setAttribute("position",new lh(i,3,0,!1)),Ko.setAttribute("uv",new lh(i,2,3,!1))}this.geometry=Ko,this.material=e,this.center=new _e(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jo.setFromMatrixScale(this.matrixWorld),qg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jo.multiplyScalar(-Qo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Uc(Nc.set(-.5,-.5,0),Qo,o,Jo,s,r),Uc(ol.set(.5,-.5,0),Qo,o,Jo,s,r),Uc(Dc.set(.5,.5,0),Qo,o,Jo,s,r),dg.set(0,0),Id.set(1,0),fg.set(1,1);let a=e.ray.intersectTriangle(Nc,ol,Dc,!1,sl);if(a===null&&(Uc(ol.set(-.5,.5,0),Qo,o,Jo,s,r),Id.set(0,1),a=e.ray.intersectTriangle(Nc,Dc,ol,!1,sl),a===null))return;let l=e.ray.origin.distanceTo(sl);l<e.near||l>e.far||n.push({distance:l,point:sl.clone(),uv:Kr.getInterpolation(sl,Nc,ol,Dc,dg,Id,fg,new _e),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Uc(t,e,n,i,s,r){ea.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(rl.x=r*ea.x-s*ea.y,rl.y=s*ea.x+r*ea.y):rl.copy(ea),t.copy(e),t.x+=rl.x,t.y+=rl.y,t.applyMatrix4(qg)}var ch=class extends Mt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new hn,pg=new hn,Oc=[],mg=new Xs,JS=new hn,al=new qt,ll=new Zn,Er=class extends qt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ch(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,JS)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ta),mg.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(mg)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ta),ll.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(ll)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){let i=this.matrixWorld,s=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),e.ray.intersectsSphere(ll)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),pg.multiplyMatrices(i,ta),al.matrixWorld=pg,al.raycast(e,Oc);for(let o=0,a=Oc.length;o<a;o++){let l=Oc[o];l.instanceId=r,l.object=this,n.push(l)}Oc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ch(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var cf=class extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gg=new hn,hf=new Qc,Fc=new Zn,Bc=new O,rs=class extends Fn{constructor(e=new Jt,n=new cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(s),Fc.radius+=r,e.ray.intersectsSphere(Fc)===!1)return;gg.copy(s).invert(),hf.copy(e.ray).applyMatrix4(gg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){let v=c.getX(g);Bc.fromBufferAttribute(u,v),vg(Bc,v,l,s,e,n,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Bc.fromBufferAttribute(u,g),vg(Bc,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vg(t,e,n,i,s,r,o){let a=hf.distanceSqToPoint(t);if(a<n){let l=new O;hf.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var $s=class extends Ci{constructor(e,n,i,s,r,o,a,l,c){super(e,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new _e:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new O,s=[],r=[],o=[],a=new O,l=new hn;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos(qn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yl=class extends ui{constructor(e=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n){let i=n||new _e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uf=class extends yl{constructor(e,n,i,s,r,o){super(e,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kf(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var kc=new O,Nd=new kf,Dd=new kf,Ud=new kf,xl=class extends ui{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new O){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(kc.subVectors(s[0],s[1]).add(s[0]),c=kc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),v<1e-4&&(v=_),Nd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,v),Dd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,v),Ud.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,v)}else this.curveType==="catmullrom"&&(Nd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Dd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ud.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Nd.calc(l),Dd.calc(l),Ud.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _g(t,e,n,i,s){let r=(i-e)*.5,o=(s-n)*.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function QS(t,e){let n=1-t;return n*n*e}function eE(t,e){return 2*(1-t)*t*e}function tE(t,e){return t*t*e}function ul(t,e,n,i){return QS(t,e)+eE(t,n)+tE(t,i)}function nE(t,e){let n=1-t;return n*n*n*e}function iE(t,e){let n=1-t;return 3*n*n*t*e}function sE(t,e){return 3*(1-t)*t*t*e}function rE(t,e){return t*t*t*e}function dl(t,e,n,i,s){return nE(t,e)+iE(t,n)+sE(t,i)+rE(t,s)}var hh=class extends ui{constructor(e=new _e,n=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new _e){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dl(e,s.x,r.x,o.x,a.x),dl(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},df=class extends ui{constructor(e=new O,n=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new O){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dl(e,s.x,r.x,o.x,a.x),dl(e,s.y,r.y,o.y,a.y),dl(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uh=class extends ui{constructor(e=new _e,n=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new _e){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new _e){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends ui{constructor(e=new O,n=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new O){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends ui{constructor(e=new _e,n=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new _e){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(ul(e,s.x,r.x,o.x),ul(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pf=class extends ui{constructor(e=new O,n=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new O){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(ul(e,s.x,r.x,o.x),ul(e,s.y,r.y,o.y),ul(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new _e){let i=n,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(_g(a,l.x,c.x,h.x,u.x),_g(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new _e().fromArray(s))}return this}},yg=Object.freeze({__proto__:null,ArcCurve:uf,CatmullRomCurve3:xl,CubicBezierCurve:hh,CubicBezierCurve3:df,EllipseCurve:yl,LineCurve:uh,LineCurve3:ff,QuadraticBezierCurve:dh,QuadraticBezierCurve3:pf,SplineCurve:fh}),mf=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yg[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new yg[s.type]().fromJSON(s))}return this}},ph=class extends mf{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new uh(this.currentPoint.clone(),new _e(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new dh(this.currentPoint.clone(),new _e(e,n),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,o){let a=new hh(this.currentPoint.clone(),new _e(e,n),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new fh(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,s,r,o),this}absarc(e,n,i,s,r,o){return this.absellipse(e,n,i,i,s,r,o),this}ellipse(e,n,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,s,r,o,a,l),this}absellipse(e,n,i,s,r,o,a,l){let c=new yl(e,n,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mh=class t extends Jt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=qn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/n,u=new O,d=new _e,p=new O,g=new O,_=new O,v=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:v=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-v,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:v=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-v,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=n;M++){let y=i+M*h*s,A=Math.sin(y),I=Math.cos(y);for(let D=0;D<=e.length-1;D++){u.x=e[D].x*A,u.y=e[D].y,u.z=e[D].x*I,o.push(u.x,u.y,u.z),d.x=M/n,d.y=D/(e.length-1),a.push(d.x,d.y);let L=l[3*D+0]*A,X=l[3*D+1],b=l[3*D+0]*I;c.push(L,X,b)}}for(let M=0;M<n;M++)for(let y=0;y<e.length-1;y++){let A=y+M*e.length,I=A,D=A+e.length,L=A+e.length+1,X=A+1;r.push(I,D,X),r.push(L,X,D)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var wr=class t extends Jt{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],v=i/2,m=0;M(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function M(){let A=new O,I=new O,D=0,L=(n-e)/i;for(let X=0;X<=r;X++){let b=[],w=X/r,K=w*(n-e)+e;for(let se=0;se<=s;se++){let he=se/s,k=he*l+a,q=Math.sin(k),ie=Math.cos(k);I.x=K*q,I.y=-w*i+v,I.z=K*ie,u.push(I.x,I.y,I.z),A.set(q,L,ie).normalize(),d.push(A.x,A.y,A.z),p.push(he,1-w),b.push(g++)}_.push(b)}for(let X=0;X<s;X++)for(let b=0;b<r;b++){let w=_[b][X],K=_[b+1][X],se=_[b+1][X+1],he=_[b][X+1];h.push(w,K,he),h.push(K,se,he),D+=6}c.addGroup(m,D,0),m+=D}function y(A){let I=g,D=new _e,L=new O,X=0,b=A===!0?e:n,w=A===!0?1:-1;for(let se=1;se<=s;se++)u.push(0,v*w,0),d.push(0,w,0),p.push(.5,.5),g++;let K=g;for(let se=0;se<=s;se++){let k=se/s*l+a,q=Math.cos(k),ie=Math.sin(k);L.x=b*ie,L.y=v*w,L.z=b*q,u.push(L.x,L.y,L.z),d.push(0,w,0),D.x=q*.5+.5,D.y=ie*.5*w+.5,p.push(D.x,D.y),g++}for(let se=0;se<s;se++){let he=I+se,k=K+se;A===!0?h.push(k,k+1,he):h.push(k+1,k,he),X+=3}c.addGroup(m,X,A===!0?1:2),m+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gh=class t extends wr{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ml=class extends ph{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new ph().fromJSON(s))}return this}},oE={triangulate:function(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Yg(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(i&&(r=uE(t,e,r,n)),t.length>80*n){a=c=t[0],l=h=t[1];for(let g=n;g<s;g+=n)u=t[g],d=t[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return bl(r,o,n,a,l,p,0),o}};function Yg(t,e,n,i,s){let r,o;if(s===bE(t,e,n,i)>0)for(r=e;r<n;r+=i)o=xg(r,t[r],t[r+1],o);else for(r=n-i;r>=e;r-=i)o=xg(r,t[r],t[r+1],o);return o&&Rh(o,o.next)&&(El(o),o=o.next),o}function io(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Rh(n,n.next)||pn(n.prev,n,n.next)===0)){if(El(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function bl(t,e,n,i,s,r,o){if(!t)return;!o&&r&&gE(t,i,s,r);let a=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,r?lE(t,i,s,r):aE(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),El(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=cE(io(t),e,n),bl(t,e,n,i,s,r,2)):o===2&&hE(t,e,n,i,s,r):bl(io(t),e,n,i,s,r,1);break}}}function aE(t){let e=t.prev,n=t,i=t.next;if(pn(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&sa(s,a,r,l,o,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lE(t,e,n,i){let s=t.prev,r=t,o=t.next;if(pn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,v=h>u?h>d?h:d:u>d?u:d,m=gf(p,g,e,n,i),M=gf(_,v,e,n,i),y=t.prevZ,A=t.nextZ;for(;y&&y.z>=m&&A&&A.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=v&&y!==s&&y!==o&&sa(a,h,l,u,c,d,y.x,y.y)&&pn(y.prev,y,y.next)>=0||(y=y.prevZ,A.x>=p&&A.x<=_&&A.y>=g&&A.y<=v&&A!==s&&A!==o&&sa(a,h,l,u,c,d,A.x,A.y)&&pn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=v&&y!==s&&y!==o&&sa(a,h,l,u,c,d,y.x,y.y)&&pn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;A&&A.z<=M;){if(A.x>=p&&A.x<=_&&A.y>=g&&A.y<=v&&A!==s&&A!==o&&sa(a,h,l,u,c,d,A.x,A.y)&&pn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function cE(t,e,n){let i=t;do{let s=i.prev,r=i.next.next;!Rh(s,r)&&jg(s,i,i.next,r)&&Sl(s,r)&&Sl(r,s)&&(e.push(s.i/n|0),e.push(i.i/n|0),e.push(r.i/n|0),El(i),El(i.next),i=t=r),i=i.next}while(i!==t);return io(i)}function hE(t,e,n,i,s,r){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yE(o,a)){let l=Zg(o,a);o=io(o,o.next),l=io(l,l.next),bl(o,e,n,i,s,r,0),bl(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function uE(t,e,n,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Yg(t,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(_E(c));for(s.sort(dE),r=0;r<s.length;r++)n=fE(s[r],n);return n}function dE(t,e){return t.x-e.x}function fE(t,e){let n=pE(t,e);if(!n)return e;let i=Zg(n,t);return io(i,i.next),io(n,n.next)}function pE(t,e){let n=e,i=-1/0,s,r=t.x,o=t.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let d=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=r&&d>i&&(i=d,s=n.x<n.next.x?n:n.next,d===r))return s}n=n.next}while(n!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;n=s;do r>=n.x&&n.x>=l&&r!==n.x&&sa(o<c?r:i,o,l,c,o<c?i:r,o,n.x,n.y)&&(u=Math.abs(o-n.y)/(r-n.x),Sl(n,t)&&(u<h||u===h&&(n.x>s.x||n.x===s.x&&mE(s,n)))&&(s=n,h=u)),n=n.next;while(n!==a);return s}function mE(t,e){return pn(t.prev,t,e.prev)<0&&pn(e.next,t,t.next)<0}function gE(t,e,n,i){let s=t;do s.z===0&&(s.z=gf(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,vE(s)}function vE(t){let e,n,i,s,r,o,a,l,c=1;do{for(n=t,t=null,r=null,o=0;n;){for(o++,i=n,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;n=i}r.nextZ=null,c*=2}while(o>1);return t}function gf(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function _E(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function sa(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function yE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!xE(t,e)&&(Sl(t,e)&&Sl(e,t)&&ME(t,e)&&(pn(t.prev,t,e.prev)||pn(t,e.prev,e))||Rh(t,e)&&pn(t.prev,t,t.next)>0&&pn(e.prev,e,e.next)>0)}function pn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Rh(t,e){return t.x===e.x&&t.y===e.y}function jg(t,e,n,i){let s=Hc(pn(t,e,n)),r=Hc(pn(t,e,i)),o=Hc(pn(n,i,t)),a=Hc(pn(n,i,e));return!!(s!==r&&o!==a||s===0&&zc(t,n,e)||r===0&&zc(t,i,e)||o===0&&zc(n,t,i)||a===0&&zc(n,e,i))}function zc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Hc(t){return t>0?1:t<0?-1:0}function xE(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&jg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Sl(t,e){return pn(t.prev,t,t.next)<0?pn(t,e,t.next)>=0&&pn(t,t.prev,e)>=0:pn(t,e,t.prev)<0||pn(t,t.next,e)<0}function ME(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Zg(t,e){let n=new vf(t.i,t.x,t.y),i=new vf(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function xg(t,e,n,i){let s=new vf(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function El(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function vf(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bE(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}var fl=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];Mg(e),bg(i,e);let o=e.length;n.forEach(Mg);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,bg(i,n[l]);let a=oE.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mg(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function bg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var vh=class t extends Jt{constructor(e=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(n-e)/s,p=new O,g=new _e;for(let _=0;_<=s;_++){for(let v=0;v<=i;v++){let m=r+v/i*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let v=_*(i+1);for(let m=0;m<i;m++){let M=m+v,y=M,A=M+i+1,I=M+i+2,D=M+1;a.push(y,A,D),a.push(A,I,D)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wl=class t extends Jt{constructor(e=new Ml([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function c(h){let u=s.length/3,d=h.extractPoints(n),p=d.shape,g=d.holes;fl.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,m=g.length;v<m;v++){let M=g[v];fl.isClockWise(M)===!0&&(g[v]=M.reverse())}let _=fl.triangulateShape(p,g);for(let v=0,m=g.length;v<m;v++){let M=g[v];p=p.concat(M)}for(let v=0,m=p.length;v<m;v++){let M=p[v];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let v=0,m=_.length;v<m;v++){let M=_[v],y=M[0]+u,A=M[1]+u,I=M[2]+u;i.push(y,A,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return SE(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=n[e.shapes[s]];i.push(o)}return new t(i,e.curveSegments)}};function SE(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var _h=class t extends Jt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,p=[],g=[],_=[],v=[];for(let m=0;m<=i;m++){let M=[],y=m/i,A=0;m===0&&o===0?A=.5/n:m===i&&l===Math.PI&&(A=-.5/n);for(let I=0;I<=n;I++){let D=I/n;u.x=-e*Math.cos(s+D*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+D*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),v.push(D+A,1-y),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let y=h[m][M+1],A=h[m][M],I=h[m+1][M],D=h[m+1][M+1];(m!==0||o>0)&&p.push(y,A,D),(m!==i-1||l<Math.PI)&&p.push(A,I,D)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yh=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},so=class extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Of,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pa=class extends _s{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Of,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Gc(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function EE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ma=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],e<s)break t}o=n.length;break n}if(!(e>=r)){let a=n[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_f=class extends ma{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:S0,endingEnd:S0}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case E0:r=e,a=2*n-i;break;case w0:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case E0:o=e,l=2*i-n;break;case w0:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),_=g*g,v=_*g,m=-d*v+2*d*_-d*g,M=(1+d)*v+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-p)*v+(1.5+p)*_+.5*g,A=p*v-p*_;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+M*o[c+I]+y*o[l+I]+A*o[u+I];return r}},yf=class extends ma{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xf=class extends ma{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},os=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gc(n,this.TimeBufferType),this.values=Gc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Gc(e.times,Array),values:Gc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Wc:n=this.InterpolantFactoryMethodDiscrete;break;case Xc:n=this.InterpolantFactoryMethodLinear;break;case ad:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wc;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&EE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ad,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let _=n[u+g];if(_!==n[d+g]||_!==n[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};os.prototype.TimeBufferType=Float32Array;os.prototype.ValueBufferType=Float32Array;os.prototype.DefaultInterpolation=Xc;var ro=class extends os{};ro.prototype.ValueTypeName="bool";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=Wc;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Mf=class extends os{};Mf.prototype.ValueTypeName="color";var bf=class extends os{};bf.prototype.ValueTypeName="number";var Sf=class extends ma{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=e*a;for(let h=c+a;c!==h;c+=4)ss.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tl=class extends os{InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.DefaultInterpolation=Xc;Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends os{};oo.prototype.ValueTypeName="string";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=Wc;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends os{};Ef.prototype.ValueTypeName="vector";var Sg={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},wf=class{constructor(e,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},wE=new wf,Al=class{constructor(e){this.manager=e!==void 0?e:wE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tf=class extends Al{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sg.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(o),r.manager.itemEnd(e)},0),o;let a=gl("img");function l(){h(),Sg.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var xh=class extends Al{constructor(e){super(e)}load(e,n,i,s){let r=new Ci,o=new Tf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}},Mh=class extends Fn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},bh=class extends Mh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Od=new hn,Eg=new O,wg=new O,Af=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new $n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;Eg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eg),wg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(wg),n.updateMatrixWorld(),Od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Rf=class extends Af{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends Mh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Sh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=Tg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function Tg(){return(typeof performance>"u"?Date:performance).now()}var zf="\\[\\]\\.:\\/",TE=new RegExp("["+zf+"]","g"),Hf="[^"+zf+"]",AE="[^"+zf.replace("\\.","")+"]",RE=/((?:WC+[\/:])*)/.source.replace("WC",Hf),CE=/(WCOD+)?/.source.replace("WCOD",AE),PE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),LE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),IE=new RegExp("^"+RE+CE+PE+LE+"$"),NE=["material","materials","bones","map"],Cf=class{constructor(e,n,i){let s=i||cn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},cn=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(TE,"")}static parseTrackName(e){let n=IE.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);NE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Cf;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x4=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ch={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},DE=new da(-1,1,1,-1,0,1),Gf=class extends Jt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},UE=new Gf,Ar=class{constructor(e){this._mesh=new qt(UE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,DE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ph=class extends Pi{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tr.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ar(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Rl=class extends Pi{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lh=class extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ih=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new _e);this._width=i.width,this._height=i.height,n=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:is}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ph(Ch),this.copyPass.material.blending=vs,this.clock=new Sh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Rl!==void 0&&(o instanceof Rl?i=!0:o instanceof Lh&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nh=class extends Pi{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Jg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _a=class t extends Pi{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(r,o,{type:is}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new hi(r,o,{type:is});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new hi(r,o,{type:is});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Jg;this.highPassUniforms=Tr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _e(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ch;this.copyUniforms=Tr.clone(h.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Le,this.oldClearAlpha=1,this.basic=new Kn,this.fsQuad=new Ar(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_a.BlurDirectionX=new _e(1,0);_a.BlurDirectionY=new _e(0,1);var Qg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Dh=class extends Pi{constructor(){super();let e=Qg;this.uniforms=Tr.clone(e.uniforms),this.material=new yh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===Zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===If?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Df&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var di=Math.PI*2,OE=(t,e,n)=>Math.min(n,Math.max(e,t)),as=(t,e,n)=>t+(e-t)*n;function Vf(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ya(t){return t=OE(t,0,1),2.28*Math.pow(1-t,.88)+.085}var FE=`
  uniform float uTime, uPixelRatio;
  attribute float aSize, aSeed;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.68 + 0.32 * sin(uTime * (1.1 + aSeed * 2.6) + aSeed * 60.0);
    gl_PointSize = clamp(aSize * (250.0 / max(1.0, -mv.z)) * uPixelRatio * (0.9 + 0.18 * tw), 1.0, 48.0 * uPixelRatio);
    vColor = aCol;
    vAlpha = 0.68 + 0.32 * tw;
  }
`,BE=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = pow(max(0.0, 1.0 - d * 2.0), 5.0);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 1.7) * 0.42;
    float a = (core * 1.25 + halo) * vAlpha;
    gl_FragColor = vec4(vColor * a, a);
  }
`;function kE(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createRadialGradient(512/2,512/2,512*.03,512/2,512/2,512*.505);s.addColorStop(0,"rgba(203,232,247,.96)"),s.addColorStop(.22,"rgba(168,213,237,.91)"),s.addColorStop(.47,"rgba(107,164,201,.74)"),s.addColorStop(.71,"rgba(55,112,151,.46)"),s.addColorStop(.9,"rgba(20,64,93,.16)"),s.addColorStop(1,"rgba(4,24,36,0)"),i.fillStyle=s,i.beginPath(),i.arc(512/2,512/2,512*.505,0,di),i.fill(),i.save(),i.globalCompositeOperation="screen";for(let o=0;o<46;o++){let a=t()*di,l=Math.sqrt(t())*512*.38,c=512/2+Math.cos(a)*l,h=512/2+Math.sin(a)*l*.92,u=18+t()*40,d=i.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,`rgba(224,244,255,${.035+t()*.07})`),d.addColorStop(1,"rgba(224,244,255,0)"),i.fillStyle=d,i.fillRect(c-u,h-u,u*2,u*2)}i.restore();for(let o=0;o<1500;o++){let a=t()*di,l=Math.pow(t(),.62)*512*.415,c=512/2+Math.cos(a)*l,h=512/2+Math.sin(a)*l,u=.25+t()*.62,d=.6+Math.pow(t(),2.3)*2.2;i.fillStyle=t()<.24?`rgba(255,231,180,${u})`:`rgba(225,247,255,${u})`,i.beginPath(),i.arc(c,h,d,0,di),i.fill()}i.save(),i.globalCompositeOperation="lighter";for(let o=0;o<34;o++){let a=t()*di,l=Math.sqrt(t())*512*.36,c=512/2+Math.cos(a)*l,h=512/2+Math.sin(a)*l,u=3+t()*7;i.strokeStyle=`rgba(238,248,255,${.3+t()*.45})`,i.lineWidth=.9+t(),i.beginPath(),i.moveTo(c-u,h),i.lineTo(c+u,h),i.moveTo(c,h-u),i.lineTo(c,h+u),i.stroke()}i.restore();let r=new $s(n);return r.colorSpace=$t,r.anisotropy=4,r}function zE(){let n=document.createElement("canvas");n.width=128,n.height=256;let i=n.getContext("2d"),s=Vf(627);i.fillStyle="#2a1a12",i.fillRect(0,0,128,256);for(let o=0;o<150;o++){let a=s()*128,l=s()*256,c=16+s()*74;i.strokeStyle=s()<.5?`rgba(10,6,4,${.24+s()*.32})`:`rgba(112,73,45,${.12+s()*.2})`,i.lineWidth=1+s()*2.2,i.beginPath(),i.moveTo(a,l),i.bezierCurveTo(a+(s()-.5)*9,l+c*.3,a+(s()-.5)*10,l+c*.7,a+(s()-.5)*8,l+c),i.stroke()}let r=new $s(n);return r.colorSpace=$t,r.wrapS=r.wrapT=pl,r.repeat.set(2,3),r}function HE(t=8675309,e=19){let n=Vf(t),i=[],s=[],r=[.055,.155,.075],o=[.085,.235,.105],a=[.27,.55,.26];function l(u,d,p){return[as(u[0],d[0],p),as(u[1],d[1],p),as(u[2],d[2],p)]}function c(u,d){i.push(u[0],u[1],u[2]),s.push(d[0],d[1],d[2])}for(let u=0;u<e;u++){let d=u/e,p=d*.3,g=[(n()-.5)*.085,(n()-.5)*.085,p+(n()-.5)*.035],_=n()*di,v=.25+(.63-.23*d)*Math.pow(n(),.72),m=Math.sin(v)*Math.cos(_),M=Math.sin(v)*Math.sin(_)*.86,y=Math.cos(v),A=(.22+.34*n())*(1-.24*d),I=[m,M,y],D=-y,L=.05+.2*n(),X=m,b=Math.hypot(D,L,X)||1;D/=b,L/=b,X/=b;let w=(.011+.012*n())*(.85+.2*n()),K=[g[0]+I[0]*A*.38+D*w,g[1]+I[1]*A*.38+L*w,g[2]+I[2]*A*.38+X*w],se=[g[0]+I[0]*A*.6-D*w,g[1]+I[1]*A*.6-L*w,g[2]+I[2]*A*.6-X*w],he=[g[0]+I[0]*A,g[1]+I[1]*A,g[2]+I[2]*A],k=l(r,o,.2+.45*n()),q=l(o,a,.35+.5*n());c(g,k),c(K,q),c(he,l(q,a,.65)),c(g,k),c(he,l(q,a,.65)),c(se,q)}let h=new Jt;return h.setAttribute("position",new Ct(i,3)),h.setAttribute("color",new Ct(s,3)),h.computeVertexNormals(),h.boundingSphere=new Zn(new O(0,0,.2),.8),h}function e1(t,e={}){let n=e.bottom??-3.3,i=e.top??3.25,s=e.starY??3.64,r=i-n,o=Vf(20261225),a=new to({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.setClearColor(0,0),a.outputColorSpace=$t,a.toneMapping=ao,a.toneMappingExposure=1.12;let l=new fa,c=new Yn(34,1,.1,100);c.position.set(0,.05,15.4);let h=new bh(12115442,860440,1.05);l.add(h);let u=new ga(13100031,3);u.position.set(-5.5,7.5,8.5),l.add(u);let d=new ga(6480056,1.9);d.position.set(6.5,3,-5),l.add(d);let p=new ga(16759154,1.05);p.position.set(1.5,-4.5,6),l.add(p);let g=new Hi;l.add(g);let _=kE(o),v=new Kn({map:_,transparent:!0,opacity:.94,depthWrite:!1,toneMapped:!1}),m=new qt(new ys(8.2,8.2),v);m.rotation.x=-Math.PI/2,m.position.y=n-.075,m.renderOrder=2,g.add(m);let M=zE(),y=new qt(new wr(.075,.23,r-.08,12,1,!0),new so({map:M,color:11836034,roughness:.96,metalness:0}));y.position.y=n+.04+(r-.08)/2,g.add(y);let A=new qt(new wr(.075,.36,.44,12,1,!1),new so({map:M,color:10717812,roughness:.98}));A.position.y=n-.02,g.add(A);let I=[];for(let G=0;G<=22;G++){let W=G/22;I.push(new _e(Math.max(.02,ya(W)*.56),n+W*r))}let D=new qt(new mh(I,20),new pa({color:new Le(.018,.062,.03)}));D.scale.z=.92,D.position.y=0,g.add(D);let L=new gh(1,1,18,1,!0),X=new pa({color:new Le(.025,.095,.045),side:jn}),b=new Er(L,X,16),w=new Fn;for(let G=0;G<16;G++){let W=.075+G*.057,pe=ya(W)*(.63+.03*Math.sin(G*2.1)),me=r/16*2.1;w.position.set(0,n+W*r-me*.15,0),w.scale.set(pe,me,pe*.93),w.rotation.set(0,G*1.37,0),w.updateMatrix(),b.setMatrixAt(G,w.matrix)}g.add(b);let K=HE(12172026,19),se=new pa({vertexColors:!0,side:jn}),he=[],k=new ss,q=new ss,ie=new O(0,0,1),ce=25;for(let G=0;G<ce;G++){let W=as(.055,.988,Math.pow(G/(ce-1),.96)),pe=n+W*r,me=ya(W),Qe=Math.round(as(25,7.5,Math.pow(W,.86))),ft=G*2.399963+.4*Math.sin(G*1.3);for(let at=0;at<Qe;at++){let Nt=ft+at/Qe*di+(o()-.5)*.15,vt=me*(.8+.22*o())*(.95+.07*Math.sin(Nt*3+G)),_t=as(.055,.018,W),Xt=(.18+.38*Math.pow(1-W,1.05))*(.72+.55*o()),ri=Math.max(4,Math.round(as(10,4.2,W)*(.85+.32*o()))),Ui=(o()-.5)*.12,Vn=Math.cos(Nt),lt=Math.sin(Nt);for(let pt=0;pt<ri;pt++){let _i=as(.12,1,Math.pow((pt+o()*.4)/ri,.9)),Vr=as(_t,vt,_i),ja=pe-Xt*Math.pow(_i,1.55)+(o()-.5)*.055,cr=Nt+Ui*_i,jt=Math.cos(cr),x=Math.sin(cr),V=new O(jt*Vr,ja,x*Vr),Z=vt-_t,Q=-Xt*1.55*Math.pow(Math.max(_i,.02),.55),Y=new O(jt*Z,Q,x*Z).normalize();Y.y+=as(.22,-.1,W)*(_i-.4)+(o()-.5)*.14,Y.x+=(o()-.5)*.12,Y.z+=(o()-.5)*.12,Y.normalize(),k.setFromUnitVectors(ie,Y),q.setFromAxisAngle(ie,o()*di),k.multiply(q);let Re=(.82+.4*o())*(.82+.3*(1-_i)*.4);he.push({p:V,q:k.clone(),s:Re})}}for(let at=0;at<Math.round(Qe*.55);at++){let Nt=ft+1.57+at/Math.max(1,Math.round(Qe*.55))*di+(o()-.5)*.3,vt=me*(.48+.25*o()),_t=(.1+.25*(1-W))*(.7+.5*o());for(let Xt=0;Xt<2;Xt++){let ri=Xt===0?.35+o()*.2:.7+o()*.25,Ui=vt*ri,Vn=pe-_t*ri-.01,lt=new O(Math.cos(Nt)*Ui,Vn,Math.sin(Nt)*Ui),pt=new O(Math.cos(Nt),-_t/Math.max(.1,vt)+.1,Math.sin(Nt)).normalize();k.setFromUnitVectors(ie,pt),q.setFromAxisAngle(ie,o()*di),k.multiply(q),he.push({p:lt,q:k.clone(),s:.7+.26*o()})}}}let le=new Er(K,se,he.length);le.frustumCulled=!1;let ae=new Le;for(let G=0;G<he.length;G++){let W=he[G];w.position.copy(W.p),w.quaternion.copy(W.q),w.scale.set(W.s,W.s,W.s),w.updateMatrix(),le.setMatrixAt(G,w.matrix);let pe=o()<.24,me=pe?.46+o()*.05:.34+o()*.07,Qe=.44+o()*.27,ft=(.31+o()*.27)*(pe?.9:1.04);ae.setHSL(me,Qe,ft),ae.r*=.75+o()*.27,ae.g*=.92+o()*.2,ae.b*=.74+o()*.36,le.setColorAt(G,ae)}le.instanceMatrix.needsUpdate=!0,le.instanceColor&&(le.instanceColor.needsUpdate=!0),g.add(le);let ue=new _h(1,16,12),ge=new so({color:16777215,roughness:.2,metalness:.5,emissive:new Le(.055,.035,.02),emissiveIntensity:.5}),Te=[[.95,.12,.13],[.82,.06,.1],[.9,.22,.18],[.94,.66,.2],[.95,.78,.39],[1,.88,.62],[.82,.91,.94],[.55,.79,.76]],J=[],de=58,Ae=0;for(;J.length<de&&Ae++<500;){let G=.065+o()*.865;if(G>.31&&G<.39&&o()<.45)continue;let W=o()*di,pe=n+G*r-.05-o()*.16,me=ya(G)*(.87+o()*.115),Qe=(.09+Math.pow(o(),1.8)*.085)*(1-.22*G),ft=Math.floor(o()*Te.length);if(o()<.45&&J.push({x:Math.cos(W)*me,y:pe,z:Math.sin(W)*me,r:Qe}),o()<.2){let at=W+.14+o()*.8;J.push({x:Math.cos(at)*me*.96,y:pe-.12-o()*.2,z:Math.sin(at)*me*.96,r:Qe*(.72+o()*.2)})}}let Ne=new Er(ue,ge,J.length),Ie=[],Ye=[];for(let G=0;G<J.length;G++){let W=J[G];w.position.set(W.x,W.y,W.z),w.quaternion.identity(),w.scale.setScalar(W.r),w.updateMatrix(),Ne.setMatrixAt(G,w.matrix);let pe=Te[(G*7+3)%Te.length],me=new Le(pe[0],pe[1],pe[2]);Ne.setColorAt(G,me),Ie.push(me),Ye.push({x:W.x,y:W.y,z:W.z,r:W.r,col:me})}Ne.instanceColor.needsUpdate=!0,Ne.frustumCulled=!1,g.add(Ne);let Be=new wr(.22,.3,.38,8),Ze=new so({color:new Le(.7,.5,.22),roughness:.3,metalness:.8}),ot=new Er(Be,Ze,J.length);for(let G=0;G<J.length;G++){let W=J[G];w.position.set(W.x,W.y+W.r*.94,W.z),w.quaternion.identity(),w.scale.setScalar(W.r),w.updateMatrix(),ot.setMatrixAt(G,w.matrix)}ot.frustumCulled=!1,g.add(ot);let j=new Kn({color:new Le(.8,.65,.36),transparent:!0,opacity:.55,depthWrite:!1}),yn=new wr(.012,.012,1,4),ze=new Er(yn,j,J.length);for(let G=0;G<J.length;G++){let W=J[G],pe=.12+o()*.15;w.position.set(W.x,W.y+W.r+pe/2-.01,W.z),w.quaternion.identity(),w.scale.set(1,pe,1),w.updateMatrix(),ze.setMatrixAt(G,w.matrix)}ze.frustumCulled=!1,g.add(ze);let Ke=[],Ue=[],zt=[],ct=[],T=[[1,.82,.48],[1,.72,.36],[1,.93,.76],[1,.86,.61],[1,.64,.37]];function f(G,W,pe,me,Qe){Ke.push(G,W,pe),Ue.push(me[0],me[1],me[2]),zt.push(Qe),ct.push(o())}function N(G,W,pe,me,Qe,ft,at,Nt,vt=1){for(let _t=0;_t<me;_t++){if(_t%vt!==0)continue;let Xt=_t/(me-1),ri=as(Qe,ft,Xt),Ui=W+pe*Xt*G*di+.18*Math.sin(Xt*29+W),Vn=ya(ri)*at*(.955+.1*Math.sin(Xt*di*7+W)),lt=n+ri*r-.03+.055*Math.sin(Xt*41+W),pt=T[Math.floor(o()*T.length)],_i=.88+o()*.26;f(Math.cos(Ui)*Vn,lt,Math.sin(Ui)*Vn,[pt[0]*_i,pt[1]*_i,pt[2]*_i],Nt*(.72+.6*o()))}}N(4.6,.45,1,150,.075,.965,1.015,.72,1),N(3.3,2.2,-1,105,.06,.955,.985,.6,1),N(2.6,4,1,80,.085,.955,.9,.48,1);for(let G=0;G<85;G++){let W=.08+o()*.86,pe=o()*di,me=ya(W)*(.63+.36*o()),Qe=T[Math.floor(o()*T.length)];f(Math.cos(pe)*me,n+W*r-o()*.16,Math.sin(pe)*me,Qe,.36+o()*.33)}for(let G of Ye){let W=G.col;f(G.x,G.y+G.r*.12,G.z,[W.r*1.35+.08,W.g*1.15+.03,W.b*1.1+.02],G.r*(4.2+o()*1.3))}let E=new Jt;E.setAttribute("position",new Ct(Ke,3)),E.setAttribute("aCol",new Ct(Ue,3)),E.setAttribute("aSize",new Ct(zt,1)),E.setAttribute("aSeed",new Ct(ct,1));let C=new Qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:FE,fragmentShader:BE,transparent:!0,depthWrite:!1,depthTest:!0,blending:xn,toneMapped:!1}),S=new rs(E,C);S.frustumCulled=!1,S.renderOrder=5,g.add(S);let F=[],P=[],$=[],te=[];for(let G=0;G<190;G++){let W=o()*di,pe=Math.sqrt(o())*3.4;F.push(Math.cos(W)*pe,n-.055+o()*.025,Math.sin(W)*pe*.62+.15);let me=o()<.2;P.push(me?1:.72,me?.86:.9,me?.58:1),$.push(.22+o()*.68),te.push(o())}let ye=new Jt;ye.setAttribute("position",new Ct(F,3)),ye.setAttribute("aCol",new Ct(P,3)),ye.setAttribute("aSize",new Ct($,1)),ye.setAttribute("aSeed",new Ct(te,1));let ne=C.clone();ne.uniforms={uTime:{value:0},uPixelRatio:{value:1}};let st=new rs(ye,ne);st.frustumCulled=!1,st.renderOrder=3,g.add(st);let ke=0,Je=0,$e=0,Pe=0,De=0,Lt=0,Wt=(G,W,pe,me,Qe)=>G.map((ft,at)=>ft+(W[at]-ft)*me+(pe[at]-ft)*Qe);function We(G,W,pe){a.setPixelRatio(pe),a.setSize(G,W,!1),c.aspect=G/W,c.updateProjectionMatrix(),C.uniforms.uPixelRatio.value=pe,ne.uniforms.uPixelRatio.value=pe}function fe(G,W,pe){W=Math.min(Math.max(W,1e-4),.05),$e=G;let me=0;pe.introT!=null||pe.mode==="greeting"?me=0:pe.theme==="pine"&&(me=1),Je=me;let Qe=me<ke?4.2:pe.introT!=null?3:5;if(ke+=(me-ke)*(1-Math.exp(-W*Qe)),ke<.0012&&(ke=0),ke>.9988&&(ke=1),t.style.opacity!==String(ke)&&(t.style.opacity=String(ke)),ke<=.002)return;let ft=pe.theme==="rose"?1:0,at=pe.theme==="pine"?1:0;Pe+=(ft-Pe)*(1-Math.exp(-W*2.6)),De+=(at-De)*(1-Math.exp(-W*2.6));let Nt=Wt([.78,.89,1],[1,.72,.85],[1,.86,.61],Pe,De),vt=Wt([.38,.88,.72],[.95,.46,.76],[.55,.95,.6],Pe,De),_t=Wt([1,.73,.45],[1,.56,.6],[1,.6,.24],Pe,De),Xt=Wt([1,1,1],[1,.87,.94],[.94,.86,.7],Pe,De);u.color.setRGB(Nt[0],Nt[1],Nt[2]),d.color.setRGB(vt[0],vt[1],vt[2]),p.color.setRGB(_t[0],_t[1],_t[2]),v.color.setRGB(Xt[0],Xt[1],Xt[2]),pe.introT==null&&(Lt+=W*pe.spin*(pe.mode==="galaxy"?.42:.145)*De),g.rotation.y=Lt,g.rotation.z=Math.sin(G*.31)*.01+Math.sin(G*.19+1)*.006,g.scale.setScalar(1+.006*Math.sin(G*.86)),C.uniforms.uTime.value=G,ne.uniforms.uTime.value=G}function U(G){ke<=.002||(c.position.copy(G.position),c.quaternion.copy(G.quaternion),c.fov=G.fov,c.aspect=G.aspect,c.updateProjectionMatrix(),a.render(l,c))}return{renderer:a,scene:l,camera:c,group:g,update:fe,render:U,resize:We,get strength(){return ke},get instances(){return he.length},get ornaments(){return J.length},get lights(){return Ke.length/3}}}var GE=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS|Windows Phone|BlackBerry/i;function Cl(t=window,e=navigator){let n=t.innerWidth||1280,i=t.innerHeight||720,s=n/i,r=e.userAgent||"",o=GE.test(r),a=/Macintosh/.test(r)&&(e.maxTouchPoints||0)>1,l=!1;try{l=!!(t.matchMedia&&t.matchMedia("(pointer: coarse)").matches)}catch{}let c=(e.maxTouchPoints||0)>0||l,h=l&&c&&Math.min(n,i)<=820,u=o||a||h?"phone":"desktop",d=u==="phone"&&s<1.15&&n<=1024;return{kind:u,touch:c,uaMobile:o,portraitPhone:d,width:n,height:i,aspect:s}}function Uh(t,e=34){let n=Math.max(.3,t.aspect||1),s=4.95/(2*Math.tan(e*Math.PI/360)*n*.77),r=15.4*Math.max(1,1.55/n);return{mobile:t.portraitPhone,compactZ:t.portraitPhone?Math.min(25,Math.max(21.2,s)):r,introWideZ:t.portraitPhone?Math.min(31,Math.max(17,15.2*Math.max(1,1.58/n))):15.4*Math.max(1,1.58/n),galaxyZ:t.portraitPhone?18.6/n:(15.4+.75)*Math.max(1,1.58/n),memoryZ:t.portraitPhone?11.8/n:(15.4+.32)*Math.max(1,1.58/n),greetingZ:t.portraitPhone?13.8/n:(15.4+.05)*Math.max(1,1.58/n),label:`${t.kind} \xB7 ${t.width}\xD7${t.height}`}}function Oh(t=Cl()){let e=document.documentElement;return e.dataset.device=t.kind,e.dataset.framing=t.portraitPhone?"portrait":"landscape",t}var qs=Math.PI*2,Rr=-3.3,VE=3.25,Bh=VE-Rr,Pl=3.64,WE=4.55,si=(t,e,n)=>Math.min(n,Math.max(e,t)),ii=(t,e,n)=>t+(e-t)*n,ls=(t,e,n)=>{let i=si((n-t)/(e-t),0,1);return i*i*(3-2*i)},XE=t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2);function $E(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Wf(t){t=si(t,0,1);let e=2.28*Math.pow(1-t,.93)+.13,n=((t*5.15+.08)%1+1)%1,i=.86+.19*Math.pow(n,.72);return e*i}var Fh=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float halo = smoothstep(0.5, 0.10, d) * 0.26;
    float a = (pow(core, 2.3) * 0.96 + halo) * vAlpha;
    vec3 col = vColor * (0.55 + 0.95 * core);
    gl_FragColor = vec4(col * a, a);
  }
`,qE=`
  uniform float uTime, uExpansion, uSpin, uAssemble, uPulse, uPixelRatio, uTreeDim;
  uniform vec3 uTint;
  attribute vec3 aGal, aCol, aRand;
  attribute float aSize, aSeed;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (uAssemble < 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    float h = clamp((position.y - (${Rr.toFixed(3)})) / ${Bh.toFixed(3)}, 0.0, 1.0);

    // organic breathing of the tree
    vec3 treePos = position;
    treePos.x += sin(uTime * 0.62 + aSeed * 5.0 + h * 5.0) * 0.035;
    treePos.y += cos(uTime * 0.55 + aSeed * 7.0) * 0.025;
    treePos.z += cos(uTime * 0.58 + aSeed * 4.0) * 0.030;

    // galaxy/orbit position, rotating at a radius-dependent speed
    vec3 gp = aGal;
    float r = length(gp.xz);
    float ang = uTime * (0.055 + 0.06 * r) * uSpin;
    float c = cos(ang), s = sin(ang);
    gp.xz = vec2(c * gp.x - s * gp.z, s * gp.x + c * gp.z);
    gp.y += sin(uTime * 0.7 + atan(gp.z, gp.x) * 3.0 + aSeed * 2.0) * 0.18;
    gp *= 1.0 + 0.035 * sin(uTime * 0.8 + aSeed * 3.0);

    float e = uExpansion;
    vec3 pos = mix(treePos, gp, e);

    // intro: burst out of a swirling cloud and condense into the tree
    float reveal = 1.0;
    if (uAssemble < 0.9999) {
      float asm1 = clamp(uAssemble, 0.0, 1.0);
      vec3 cloud = vec3(aRand.x * 3.9, aRand.y * 2.6 + 0.25, aRand.z * 1.6);
      float sw = uTime * 0.9 + asm1 * 4.0;
      cloud.xz = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * cloud.xz;
      vec3 q = mix(cloud, pos, smoothstep(0.12, 1.0, asm1));
      q += normalize(vec3(aRand.x, aRand.y + 0.001, aRand.z)) * sin(asm1 * 3.14159) * 0.62;
      pos = q;
      reveal = smoothstep(0.0, 0.06, asm1);
    }

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float tw = 0.62 + 0.38 * sin(uTime * 1.8 + aSeed * 24.0);
    float ps = aSize * (300.0 / max(1.0, -mv.z)) * (0.8 + 0.32 * tw)
      * (1.0 + 0.30 * e) * (1.0 + uPulse * 1.5) * uPixelRatio;
    gl_PointSize = clamp(ps, 1.0, 46.0 * uPixelRatio);

    vColor = aCol * uTint * (1.04 + 0.30 * e);
    vAlpha = reveal * (0.58 + 0.42 * tw) * (1.0 - 0.12 * e) * uTreeDim * 0.50;
  }
`,YE=`
  uniform float uTime, uExpansion, uSpin;
  attribute vec3 aGal, aCol;
  attribute vec2 aUv;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    vec3 b = position;
    b.y += sin(uTime * 1.25 + aUv.y * 22.0) * 0.028;
    b.x += sin(uTime * 0.5 + aUv.y * 9.0) * 0.020;
    b.z += cos(uTime * 0.45 + aUv.y * 7.0) * 0.018;

    vec3 gp = aGal;
    float r = length(gp.xz);
    float ang = uTime * (0.055 + 0.06 * r) * uSpin;
    float c = cos(ang), s = sin(ang);
    gp.xz = vec2(c * gp.x - s * gp.z, s * gp.x + c * gp.z);
    gp.y += sin(uTime * 0.7 + atan(gp.z, gp.x) * 3.0 + aUv.y * 12.0) * 0.16;
    gp *= 1.0 + 0.035 * sin(uTime * 0.8 + aUv.y * 9.0);

    vec3 pos = mix(b, gp, uExpansion);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vUv = aUv;
    vColor = aCol;
  }
`,jE=`
  uniform float uTime, uRibbonAlpha;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float x = vUv.x;
    float edge = smoothstep(0.0, 0.34, x) * smoothstep(1.0, 0.66, x);
    float core = pow(edge, 3.0);
    float flow = 0.74 + 0.26 * sin(vUv.y * 80.0 - uTime * 3.2);
    vec3 col = vColor * uTint * (0.58 + 0.92 * core) * flow;
    float a = edge * (0.55 + 0.45 * core) * uRibbonAlpha;
    gl_FragColor = vec4(col * a, a);
  }
`,ZE=`
  uniform float uProgress, uFade, uTime, uPixelRatio;
  uniform vec3 uTint;
  attribute float aOffset, aSize;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (aOffset > uProgress || uFade <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    vec3 pos = position + vec3(
      sin(uTime * 2.1 + aOffset * 220.0),
      cos(uTime * 1.7 + aOffset * 160.0),
      sin(uTime * 1.3 + aOffset * 90.0)
    ) * 0.014;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float head = smoothstep(uProgress - 0.05, uProgress, aOffset);
    float tw = 0.64 + 0.36 * sin(uTime * 4.0 + aOffset * 640.0);
    gl_PointSize = clamp(aSize * (290.0 / max(1.0, -mv.z)) * (1.0 + head * 0.7) * uPixelRatio, 1.0, 30.0 * uPixelRatio);
    vColor = mix(aCol, vec3(1.0), head * 0.55) * uTint;
    // \u661F\u5C51\u5C3E\u8FF9\u53EA\u4FDD\u7559\u661F\u706B\u8EAB\u540E\u77ED\u77ED\u4E00\u6BB5\uFF1A\u8FDC\u5904\u7684\u65E7\u5F27\u7EBF\u4F1A\u81EA\u7136\u6697\u4E0B\u53BB\uFF0C
    // \u8FD9\u6837\u5F39\u8DF3\u770B\u8D77\u6765\u662F\u4E00\u9897\u4F1A\u547C\u5438\u7684\u6D41\u661F\uFF0C\u800C\u4E0D\u662F\u4E00\u5E45\u7559\u5728\u5C4F\u4E0A\u7684\u4EAE\u7EBF\u753B\u3002
    float tailVis = 1.0 - smoothstep(0.025, 0.235, max(0.0, uProgress - aOffset));
    vAlpha = uFade * (0.62 + 0.38 * tw) * (0.7 + head * 0.6) * tailVis;
  }
`,KE=`
  uniform float uTime, uPixelRatio, uSizeMul, uSpreadX;
  uniform vec3 uTint;
  attribute float aSize, aSeed, aShape;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShape;
  void main() {
    float fall = mod(position.y - uTime * (0.30 + aSeed * 0.48) + 6.2, 12.4) - 6.2;
    float baseX = position.x * uSpreadX;
    float x = baseX + sin(uTime * (0.18 + aSeed * 0.25) + aSeed * 40.0) * 0.85
      + sin(uTime * 0.11 + aSeed * 6.0) * 0.35;
    float z = position.z + cos(uTime * 0.21 + aSeed * 30.0) * 0.35;
    vec4 mv = modelViewMatrix * vec4(x, fall, z, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (170.0 / max(1.0, -mv.z)) * uPixelRatio * uSizeMul, 1.0, 16.0 * uPixelRatio);
    float tw = 0.55 + 0.45 * sin(uTime * (1.2 + aSeed * 2.0) + aSeed * 60.0);
    vColor = aCol * uTint;
    vAlpha = (0.28 + 0.5 * aSeed) * tw;
    vShape = aShape;
  }
`,JE=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShape;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    if (vShape > 0.72) {
      float m = max(abs(p.x), abs(p.y));
      if (m > 0.44) discard;
      float core = smoothstep(0.44, 0.12, m);
      gl_FragColor = vec4(vColor * vAlpha * core, vAlpha * core);
    } else {
      float d = length(p);
      if (d > 0.5) discard;
      float core = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(vColor * vAlpha * core, vAlpha * core);
    }
  }
`,QE=`
  uniform float uTime, uPixelRatio;
  uniform vec3 uTint;
  attribute float aSize, aSeed;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (92.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 4.0 * uPixelRatio);
    float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 1.8) + aSeed * 55.0);
    vColor = aCol * uTint;
    vAlpha = (0.25 + 0.55 * aSeed) * tw;
  }
`,ew=`
  uniform float uPixelRatio;
  uniform vec3 uTint;
  attribute vec3 aCol;
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (300.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 42.0 * uPixelRatio);
    vColor = aCol * uTint;
    vAlpha = 1.0;
  }
`;function tw(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.85)"),n.addColorStop(.4,"rgba(255,255,255,.28)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new $s(t);return i.colorSpace=$t,i}function nw(){let n=document.createElement("canvas");n.width=1024,n.height=772;let i=n.getContext("2d"),s=24;function r(l,c,h,u,d){i.beginPath(),i.moveTo(l+d,c),i.arcTo(l+h,c,l+h,c+u,d),i.arcTo(l+h,c+u,l,c+u,d),i.arcTo(l,c+u,l,c,d),i.arcTo(l,c,l+h,c,d),i.closePath()}r(4,4,1016,764,s);let o=i.createLinearGradient(0,0,1024,772);o.addColorStop(0,"#fbf2dd"),o.addColorStop(.5,"#f4e8cd"),o.addColorStop(1,"#e7d7b6"),i.fillStyle=o,i.fill(),i.lineWidth=5,i.strokeStyle="rgba(132,105,58,.42)",i.stroke(),r(17,17,990,738,s-8),i.lineWidth=2,i.strokeStyle="rgba(255,255,255,.55)",i.stroke();let a=new $s(n);return a.colorSpace=$t,a.anisotropy=8,a}function iw(t,e=!1){let s=document.createElement("canvas");s.width=1024,s.height=128;let r=s.getContext("2d"),o=e?64:62,a=e?`${o}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${o}px Georgia,"Times New Roman",serif`;for(r.font=a,r.textAlign="center",r.textBaseline="middle";r.measureText(t).width>940&&o>30;)o-=4,r.font=e?`${o}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${o}px Georgia,"Times New Roman",serif`;r.fillStyle="#58482e",r.fillText(t,1024/2,128/2+4);let l=new $s(s);return l.colorSpace=$t,l.anisotropy=8,l}function t1(t,e={}){let n=new to({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=ao,n.toneMappingExposure=1,n.outputColorSpace=$t;let i=1.55,s=document.getElementById("evergreenCanvas")||e.evergreenCanvas||null,r=null;if(s)try{r=e1(s)}catch(z){console.warn("NOEL evergreen unavailable:",z)}let o=new fa,a=new Yn(34,1,.1,90);a.position.set(0,.05,15.2);let l=new Ih(n);l.setPixelRatio(1);let c=new Nh(o,a);l.addPass(c);let h=new _a(new _e(1280,720),.42,.34,.8);l.addPass(h),l.addPass(new Dh);let u=tw(),d=nw(),p=new xh,g=$E(20251225),_={value:new Le(1,1,1)},v=new Le(1,1,1),m=new Le(1.26,.56,1.08),M=new Le(1,1,1),y=new Le(1.3,1.04,.7);function A(){let ee=new Float32Array(12600),B=new Float32Array(4200),re=new Float32Array(4200),ve=new Float32Array(4200),Xe=new Float32Array(4200*3),be=[[.78,.9,1],[1,1,1],[.66,.88,1],[.88,.96,1],[.78,.96,.94]];for(let St=0;St<4200;St++){ee[St*3]=(g()-.5)*23,ee[St*3+1]=(g()-.5)*12.4,ee[St*3+2]=-4+g()*6.2,B[St]=.36+Math.pow(g(),2.4)*2.2,re[St]=g(),ve[St]=g()<.45?.76+g()*.2:0;let Dt=be[Math.floor(g()*be.length)];Xe[St*3]=Dt[0],Xe[St*3+1]=Dt[1],Xe[St*3+2]=Dt[2]}let xe=new Jt;xe.setAttribute("position",new Mt(ee,3)),xe.setAttribute("aSize",new Mt(B,1)),xe.setAttribute("aSeed",new Mt(re,1)),xe.setAttribute("aShape",new Mt(ve,1)),xe.setAttribute("aCol",new Mt(Xe,3)),xe.boundingSphere=new Zn(new O(0,0,0),50);let et=new Qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_,uSizeMul:{value:1},uSpreadX:{value:1}},vertexShader:KE,fragmentShader:JE,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn}),At=new rs(xe,et);return At.frustumCulled=!1,At.renderOrder=2,o.add(At),{pts:At,mat:et}}let I=A();function D(){let ee=new Float32Array(5100),B=new Float32Array(1700),re=new Float32Array(1700),ve=new Float32Array(1700*3),Xe=[[.75,.87,1],[1,1,1],[1,.9,.72],[.62,.85,1],[.72,1,.9]];for(let At=0;At<1700;At++){ee[At*3]=(g()-.5)*28,ee[At*3+1]=(g()-.5)*11.5,ee[At*3+2]=-12+g()*9,B[At]=.35+Math.pow(g(),3)*1.2,re[At]=g();let St=Xe[Math.floor(g()*Xe.length)];ve[At*3]=St[0],ve[At*3+1]=St[1],ve[At*3+2]=St[2]}let be=new Jt;be.setAttribute("position",new Mt(ee,3)),be.setAttribute("aSize",new Mt(B,1)),be.setAttribute("aSeed",new Mt(re,1)),be.setAttribute("aCol",new Mt(ve,3)),be.boundingSphere=new Zn(new O(0,0,0),60);let xe=new Qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_},vertexShader:QE,fragmentShader:Fh,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn}),et=new rs(be,xe);return et.frustumCulled=!1,et.renderOrder=1,o.add(et),{pts:et,mat:xe}}let L=D(),X={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uAssemble:{value:1},uPulse:{value:0},uPixelRatio:{value:1},uTint:_,uTreeDim:{value:1}},b=new Qt({uniforms:X,vertexShader:qE,fragmentShader:Fh,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn});function w(){let ve=new Float32Array(76500),Xe=new Float32Array(25500*3),be=new Float32Array(25500*3),xe=new Float32Array(25500*3),et=new Float32Array(25500),At=new Float32Array(25500),St=[[.78,.94,1],[.52,.8,1],[.93,.98,1],[.6,.95,.92],[.74,.86,1],[.86,.93,1]],Dt=[[1,.86,.62],[1,.78,.48],[1,.93,.78],[1,.66,.52],[1,.76,.84]],ht=0;function fn(Ht,ln,oe){let Se=.95+(1-ln)*4.55+Math.pow(g(),2)*.9,rt=oe+(g()-.5)*.32;Xe[Ht*3]=Math.cos(rt)*Se,Xe[Ht*3+1]=(ln-.52)*1.95+Math.sin(rt*3+ln*6)*.24+(g()-.5)*.45,Xe[Ht*3+2]=Math.sin(rt)*Se*.55}function Dn(Ht){xe[Ht*3]=g()*2-1,xe[Ht*3+1]=g()*2-1,xe[Ht*3+2]=g()*2-1}for(let Ht=0;Ht<24e3;Ht++,ht++){let ln=Math.pow(g(),1.5),oe=g()*qs,Se=Wf(ln),rt=.22+.8*Math.pow(g(),.42),Ot=Se*rt,wt=Rr+ln*Bh+(g()-.5)*.07;ve[ht*3]=Math.cos(oe)*Ot,ve[ht*3+1]=wt,ve[ht*3+2]=Math.sin(oe)*Ot*.92,fn(ht,ln,oe),Dn(ht);let Rn=g()<.09,On=(Rn?Dt:St)[Math.floor(g()*(Rn?Dt.length:St.length))],Oi=.62+g()*.5;be[ht*3]=On[0]*Oi,be[ht*3+1]=On[1]*Oi,be[ht*3+2]=On[2]*Oi,et[ht]=.12+Math.pow(g(),2.1)*.32,At[ht]=g()}for(let Ht=0;Ht<1500;Ht++,ht++){let ln=.05+g()*.86,oe=g()*qs,Se=Wf(ln)*(.95+g()*.07),rt=Rr+ln*Bh+(g()-.5)*.05;ve[ht*3]=Math.cos(oe)*Se,ve[ht*3+1]=rt,ve[ht*3+2]=Math.sin(oe)*Se*.92,fn(ht,ln,oe),Dn(ht);let Ot=Dt[Math.floor(g()*Dt.length)],wt=.82+g()*.5;be[ht*3]=Ot[0]*wt,be[ht*3+1]=Ot[1]*wt,be[ht*3+2]=Ot[2]*wt,et[ht]=.4+Math.pow(g(),1.8)*.78,At[ht]=g()}let tn=new Jt;tn.setAttribute("position",new Mt(ve,3)),tn.setAttribute("aGal",new Mt(Xe,3)),tn.setAttribute("aCol",new Mt(be,3)),tn.setAttribute("aRand",new Mt(xe,3)),tn.setAttribute("aSize",new Mt(et,1)),tn.setAttribute("aSeed",new Mt(At,1)),tn.boundingSphere=new Zn(new O(0,0,0),30);let Un=new rs(tn,b);return Un.frustumCulled=!1,Un.renderOrder=10,o.add(Un),Un}let K=w(),se={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uRibbonAlpha:{value:1},uTint:_},he=new Qt({uniforms:se,vertexShader:YE,fragmentShader:jE,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn,side:jn}),k=[{turns:4.5,dir:1,bottom:-3.24,top:3.12,phase:.5,width:.06,a:[.78,.94,1],b:[.55,.84,1]},{turns:3.25,dir:-1,bottom:-3.28,top:3.1,phase:2.2,width:.046,a:[.72,.94,1],b:[.8,.98,.92]},{turns:5.2,dir:1,bottom:-3.2,top:3.06,phase:4.1,width:.034,a:[1,.86,.62],b:[1,.76,.5]},{turns:2.45,dir:-1,bottom:-3.25,top:3.08,phase:5.2,width:.031,a:[.78,.78,1],b:[.9,.8,1]}];function q(z){let re=new Float32Array(2646),ve=new Float32Array(882*3),Xe=new Float32Array(882*3),be=new Float32Array(882*2),xe=[];for(let St=0;St<=440;St++){let Dt=St/440,ht=ii(z.bottom,z.top,Dt),fn=si((ht-Rr)/Bh,0,1),Dn=Math.max(Wf(fn)*1.012,.085),tn=z.phase+z.dir*Dt*z.turns*qs+.13*Math.sin(Dt*11+z.phase*1.7),Un=Math.cos(tn)*Dn,Ht=Math.sin(tn)*Dn*.93,ln=ht+Math.sin(Dt*26+z.phase)*.035,oe=z.width*.5,Se=St*2,rt=St*2+1;re[Se*3]=Un,re[Se*3+1]=ln-oe,re[Se*3+2]=Ht,re[rt*3]=Un,re[rt*3+1]=ln+oe,re[rt*3+2]=Ht;let Ot=.95+(1-fn)*4.55,wt=tn*.94+.25;for(let ms of[Se,rt])ve[ms*3]=Math.cos(wt)*Ot,ve[ms*3+1]=(fn-.52)*1.95+Math.sin(wt*3+fn*6)*.24,ve[ms*3+2]=Math.sin(wt)*Ot*.55;let Rn=.5+.5*Math.sin(Dt*qs*2.2+z.phase*2),On=z.a,Oi=z.b,Do=[ii(On[0],Oi[0],Rn),ii(On[1],Oi[1],Rn),ii(On[2],Oi[2],Rn)];for(let ms of[Se,rt])Xe[ms*3]=Do[0],Xe[ms*3+1]=Do[1],Xe[ms*3+2]=Do[2];be[Se*2]=0,be[Se*2+1]=Dt,be[rt*2]=1,be[rt*2+1]=Dt,St<440&&xe.push(Se,rt,Se+2,rt,rt+2,Se+2)}let et=new Jt;et.setAttribute("position",new Mt(re,3)),et.setAttribute("aGal",new Mt(ve,3)),et.setAttribute("aCol",new Mt(Xe,3)),et.setAttribute("aUv",new Mt(be,2)),et.setIndex(xe),et.boundingSphere=new Zn(new O(0,0,0),30);let At=new qt(et,he);return At.frustumCulled=!1,At.renderOrder=11,o.add(At),At}let ie=k.map(q),ce=new Hi;function le(z,ee){let B=new Ml;for(let re=0;re<10;re++){let ve=re%2===0?z:ee,Xe=Math.PI/2+re*Math.PI/5,be=Math.cos(Xe)*ve,xe=Math.sin(Xe)*ve;re===0?B.moveTo(be,xe):B.lineTo(be,xe)}return B.closePath(),B}{let z=new wl(le(.55,.225)),ee=new Kn({color:new Le(1.25,1.05,.68),transparent:!0,opacity:.92,side:jn,depthTest:!1,depthWrite:!1,blending:xn}),B=new qt(z,ee);B.renderOrder=14,ce.add(B);let re=new wl(le(.68,.28)),ve=new Kn({color:new Le(.48,.42,.28),transparent:!0,opacity:.32,side:jn,depthTest:!1,depthWrite:!1,blending:xn}),Xe=new qt(re,ve);Xe.rotation.z=Math.PI/5,Xe.renderOrder=14,ce.add(Xe);let be=new no(new Sr({map:u,color:new Le(1,.86,.6),transparent:!0,opacity:.36,depthWrite:!1,depthTest:!1,blending:xn}));be.scale.set(2.7,2.7,1),be.renderOrder=13,ce.add(be),ce.position.set(0,Pl,.12),o.add(ce)}let ae=[];function ue(z,ee,B,re){let ve=new vh(z,z+ee,140,1),Xe=new Kn({color:new Le(re[0],re[1],re[2]),transparent:!0,opacity:B,side:jn,depthTest:!1,depthWrite:!1,blending:xn}),be=new qt(ve,Xe);return be.rotation.x=-Math.PI/2,be.position.y=-3.72,be.renderOrder=3,o.add(be),be}let ge=[ue(1.65,.012,.24,[.55,.88,1]),ue(2.25,.01,.13,[.7,.85,1]),ue(2.95,.008,.08,[.8,.78,1])],Te=[1.65,2.25,2.95],J=1,de=2/3,Ae=1.17,Ne=.882,Ie=.0475,Ye=-.36,Be=[],Ze=new Hi;o.add(Ze);let ot=[{caption:"Winter at the cabin",src:"assets/photos/photo-1.jpg",x:-2.3,y:.34,rot:.1,s:.86},{caption:"Christmas market",src:"assets/photos/photo-2.jpg",x:1.66,y:1.63,rot:-.1,s:.8},{caption:"By the fireplace",src:"assets/photos/photo-3.jpg",x:2.02,y:-.87,rot:.09,s:.85},{caption:"First snow wish",src:"assets/photos/photo-4.jpg",x:-2.26,y:-1.62,rot:-.11,s:.88},{caption:"Christmas Eve feast",src:"assets/photos/photo-5.jpg",x:-.3,y:-2.37,rot:.06,s:.83},{caption:"Reindeer in the pines",src:"assets/photos/photo-6.jpg",x:2.2,y:-2.24,rot:-.08,s:.85},{caption:"A walk in the snow",src:"assets/photos/photo-7.jpg",x:-1.52,y:2.13,rot:-.07,s:.76},{caption:"Gifts & wonder",src:"assets/photos/photo-8.jpg",x:2.26,y:.42,rot:.11,s:.82},{caption:"Snowlight",src:"assets/photos/photo-7.jpg",x:-3.08,y:1.3,rot:-.05,s:.72},{caption:"Golden hour",src:"assets/photos/photo-2.jpg",x:3.08,y:1.3,rot:.05,s:.72},{caption:"Warm wishes",src:"assets/photos/photo-3.jpg",x:-3.08,y:-.78,rot:.05,s:.72},{caption:"Winter glow",src:"assets/photos/photo-6.jpg",x:3.08,y:-1.56,rot:-.05,s:.72}],yn=(Array.isArray(e.photos)&&e.photos.length?e.photos.slice(0,12):ot.map(z=>({src:z.src,caption:z.caption,isCn:!1}))).map((z,ee)=>({...ot[ee],src:z.src||ot[ee].src,caption:z.caption||ot[ee].caption,isCn:!!z.isCn})),ze=[[.7,.9,1],[1,.88,.62],[.8,.9,1],[1,.86,.66]];function Ke({src:z,caption:ee,cn:B="",compact:re,gal:ve,isCn:Xe=!1}){let be=Be.length,xe=new Hi,et=ze[be%ze.length],At=new Kn({map:u,color:new Le(...et),transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,blending:xn}),St=new qt(new ys(2.5,2.5),At);St.position.z=-.035,xe.add(St);let Dt=new Kn({map:d,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),ht=new qt(new ys(Ae,Ne),Dt);ht.position.z=0,xe.add(ht);let fn=new Kn({color:1846324,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Dn=new qt(new ys(J,de),fn);Dn.position.set(0,Ie,.005),xe.add(Dn);let tn=iw(ee||"A memory to keep",Xe),Un=new Kn({map:tn,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Ht=new qt(new ys(.92,.115),Un);Ht.position.set(0,Ye,.007),xe.add(Ht),xe.visible=!1,xe.scale.setScalar(re.s),Ze.add(xe);let ln=!1,oe=p.load(z,()=>{ln=!0,oe.colorSpace=$t,fn.map=oe,fn.color.set(16777215),fn.needsUpdate=!0},void 0,()=>{});oe.colorSpace=$t,oe.repeat.set(1,.8889),oe.offset.set(0,.0556),oe.wrapS=oe.wrapT=Ri,oe.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let Se=100+be*6;St.renderOrder=Se,ht.renderOrder=Se+1,Dn.renderOrder=Se+2,Ht.renderOrder=Se+3;let rt={index:be,group:xe,halo:St,bg:ht,photoMesh:Dn,capMesh:Ht,haloMat:At,bgMat:Dt,photoMat:fn,capMat:Un,tex:oe,meta:{src:z,caption:ee,cn:B},compact:re,gal:ve,alpha:0,targetAlpha:0,curPos:new O(re.x,re.y,.55),curScale:re.s,curRot:re.rot,order:Se,isSelected:!1,loaded:!1};return Be.push(rt),rt}function Ue(){yn.forEach((z,ee)=>{let B={r:2.9+(ee*7+3)%5*.4,ang:.75+ee*2.399,y:(ee%2===0?-1:1)*(.35+ee%4*.32),phase:ee*1.37};Ke({src:z.src,caption:z.caption,isCn:z.isCn,compact:{x:z.x,y:z.y,rot:z.rot,s:z.s},gal:B})})}Ue();function zt(z){let ee=ot[z%ot.length];return{x:ee.x,y:ee.y,rot:ee.rot,s:ee.s}}function ct({src:z,caption:ee,cn:B="",isCn:re=!1}){if(Be.length>=ot.length)return null;let ve=Be.length,Xe=zt(ve),be={r:2.8+ve*3%5*.42,ang:ve*2.399+.5,y:(ve*.618%1-.5)*2.2,phase:ve*1.13};return Ke({src:z,caption:ee,cn:B,compact:Xe,gal:be,isCn:re})}let T=.122,f=.62;function N(z){let ee=Math.sin(z),B=Math.cos(z),re=16*ee*ee*ee,ve=13*B-5*Math.cos(2*z)-2*Math.cos(3*z)-Math.cos(4*z);return{x:-re*T,y:ve*T+f}}function E(z,ee,B){let re=new Float32Array(ee*3),ve=new Float32Array(ee),Xe=new Float32Array(ee),be=new Float32Array(ee*3),xe=B.palette;for(let Dt=0;Dt<ee;Dt++){let ht=g(),fn=z.getPointAt(ht),Dn=z.getPointAt(Math.min(1,ht+.004)),tn=Dn.x-fn.x,Un=Dn.y-fn.y,Ht=Math.hypot(tn,Un)||1,ln=-Un/Ht,oe=tn/Ht,Se=(g()+g()+g()-1.5)/1.5,rt=(g()-.5)*.14;re[Dt*3]=fn.x+ln*Se*B.thickness+(g()-.5)*.025,re[Dt*3+1]=fn.y+oe*Se*B.thickness+(g()-.5)*.025,re[Dt*3+2]=rt,ve[Dt]=si(ht+(g()-.5)*.006,0,1),Xe[Dt]=B.size*(.5+Math.pow(g(),2)*1.5);let Ot=xe[Math.floor(g()*xe.length)],wt=.68+g()*.5;be[Dt*3]=Ot[0]*wt,be[Dt*3+1]=Ot[1]*wt,be[Dt*3+2]=Ot[2]*wt}let et=new Jt;et.setAttribute("position",new Mt(re,3)),et.setAttribute("aOffset",new Mt(ve,1)),et.setAttribute("aSize",new Mt(Xe,1)),et.setAttribute("aCol",new Mt(be,3)),et.boundingSphere=new Zn(new O(0,0,0),30);let At=new Qt({uniforms:{uProgress:{value:0},uFade:{value:1},uTime:{value:0},uPixelRatio:{value:1},uTint:{value:new Le(1,1,1)}},vertexShader:ZE,fragmentShader:Fh,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn}),St=new rs(et,At);return St.frustumCulled=!1,St.renderOrder=15,o.add(St),{pts:St,mat:At}}class C extends ui{getPoint(ee,B=new O){let re=N(ee*qs);return B.set(re.x,re.y,.15)}}let S=new C,P=E(S,5600,{thickness:.095,size:.85,palette:[[.72,.92,1],[.92,.98,1],[.58,.8,1],[.8,1,.97],[.85,.82,1]]}),$=.12,te=4.22,ye=-1.55,ne=[.12,.86,1.575,2.272,2.969,3.646,4.22],st=[-3.05,-1.55,-.05,1.5,3.05],ke=[0,2.7,2.95,2.65,3,0];function Je(z,ee=new O){let B=si(z,$,te),re=0;for(;re<ne.length-2&&B>ne[re+1];)re++;let ve=ne[re],Xe=ne[re+1],be=si((B-ve)/(Xe-ve),0,1),xe,et;if(re===0)xe=ii(-4.05,-3.05,be),et=ii(3.25,ye,be*be);else if(re<=4)xe=ii(st[re-1],st[re],be),et=ye+ke[re]*Math.sin(Math.PI*be);else{let At=be*be*(3-2*be);xe=ii(3.05,0,At),et=ii(ye,2.65,be)+1.3*Math.sin(Math.PI*be)}return ee.set(xe,et,.12)}class $e extends ui{getPoint(ee,B=new O){return Je($+si(ee,0,1)*(te-$),B)}getPointAt(ee,B=new O){return this.getPoint(ee,B)}}let Pe=new $e,De=E(Pe,2600,{thickness:.043,size:1.05,palette:[[1,.96,.82],[1,.82,.47],[.7,.94,1],[.84,.89,1],[1,.9,.63],[.74,1,.94]]}),Lt=[];for(let z=0;z<=22;z++){let ee=z/22,B=Math.PI*.22+ee*qs*2.55,re=ii(2.42,.26,Math.pow(ee,.8));Lt.push(new O(Math.cos(B)*re,ii(2.72,Rr+.1,ee),Math.sin(B)*re*.62))}let Wt=new xl(Lt,!1,"catmullrom",.4),We=E(Wt,2600,{thickness:.06,size:.94,palette:[[1,.92,.7],[.78,.95,1],[.7,.9,1],[1,.79,.46]]});We.pts.visible=!1,De.pts.visible=!1;let fe=new no(new Sr({map:u,color:new Le(1.8,1.9,2),transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,blending:xn}));fe.scale.set(1.15,1.15,1),fe.renderOrder=17,fe.visible=!1,o.add(fe);let U=new no(new Sr({map:u,color:new Le(3,3,3.2),transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,blending:xn}));U.scale.set(.42,.42,1),U.renderOrder=18,U.visible=!1,fe.add(U);let G=new no(new Sr({map:u,color:new Le(1,1,1),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:xn}));G.scale.set(1,1,1),G.visible=!1,G.renderOrder=20,o.add(G);let W={life:0,max:1,size:5,r:1,g:1,b:1},pe=9e3,me=new Float32Array(pe*3),Qe=new Float32Array(pe*3),ft=new Float32Array(pe),at=new Jt;at.setAttribute("position",new Mt(me,3).setUsage(Th)),at.setAttribute("aCol",new Mt(Qe,3).setUsage(Th)),at.setAttribute("aSize",new Mt(ft,1).setUsage(Th)),at.boundingSphere=new Zn(new O(0,0,0),40);let Nt=new Qt({uniforms:{uPixelRatio:{value:1},uTint:_},vertexShader:ew,fragmentShader:Fh,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn}),vt=new rs(at,Nt);vt.frustumCulled=!1,vt.renderOrder=16,o.add(vt);let _t=[],Xt=["#9fe8ff","#ffffff","#ffe2a0","#c6b1ff","#8fdfff"],ri=["#ffe1a4","#ffd07a","#fff3d4","#ffbf86"],Ui=["#ffa7d6","#ffd0e8","#ffe5c2","#c7b2ff"],Vn=z=>z.map(ee=>new Le(ee)),lt={ice:Vn(["#9fe8ff","#e8f8ff","#74d8ff","#b8edff"]),white:Vn(["#ffffff","#e8f4ff","#d6e6ff"]),gold:Vn(ri),rose:Vn(Ui),lilac:Vn(["#c7b1ff","#e5d0ff","#9fb8ff","#ffffff"]),teal:Vn(["#8fffe3","#c9fff4","#6fdfff","#ffffff"])};function pt(z){let{x:ee=0,y:B=0,z:re=0,count:ve=400,speed:Xe=2.2,colors:be=lt.ice,life:xe=1.8,gravity:et=.45,drag:At=1.1,size:St=.22,ring:Dt=0,spread:ht=.3}=z;for(let fn=0;fn<ve&&!(_t.length>=pe);fn++){let Dn,tn,Un;if(Math.random()<Dt){let rt=Math.random()*qs,Ot=Math.random()*.9+.25,wt=Math.random()*qs,Rn=Math.cos(rt),On=Math.sin(rt)*Ot;Dn=Rn*Math.cos(wt)-On*Math.sin(wt),tn=Rn*Math.sin(wt)+On*Math.cos(wt),Un=(Math.random()-.5)*.18}else{let rt=Math.random()*qs,Ot=Math.acos(2*Math.random()-1),wt=Math.sin(Ot);Dn=wt*Math.cos(rt),tn=Math.cos(Ot)*.92,Un=wt*Math.sin(rt)*.62}let Ht=Xe*(.28+Math.pow(Math.random(),.62)*.78),ln=be[Math.floor(Math.random()*be.length)],oe=.72+Math.random()*.6,Se=xe*(.62+Math.random()*.44);_t.push({x:ee+(Math.random()-.5)*ht,y:B+(Math.random()-.5)*ht,z:re+(Math.random()-.5)*ht*.8,vx:Dn*Ht,vy:tn*Ht,vz:Un*Ht,life:Se,maxLife:Se,gravity:et,drag:At,r:ln.r*oe,g:ln.g*oe,b:ln.b*oe,size:St*(.5+Math.pow(Math.random(),1.5)*1.35)})}}let _i=1.2;function Vr(){let z=this.theme==="rose",ee=this.theme==="pine",B=this.mode==="greeting",re=B?lt.gold:z?Ui:ee||Math.random()<.5?ri:["#9fe8ff","#d8f2ff","#ffe2a0"],Xe=(Math.random()<.5?-1:1)*(2.8+Math.random()*2.2),be=1.35+Math.random()*1.85;pt({x:Xe,y:be,z:-.4-Math.random(),count:300+Math.floor(Math.random()*120),speed:1.35+Math.random()*.75,colors:B?re:Vn(re),life:1.7+Math.random()*.5,gravity:.32,drag:1.25,size:.17,ring:.18})}function ja(z){let ee=_t.length;for(let B=ee-1;B>=0;B--){let re=_t[B];if(re.life-=z,re.life<=0){_t[B]=_t[ee-1],_t.pop(),ee--;continue}let ve=Math.exp(-re.drag*z);re.vx*=ve,re.vy*=ve,re.vz*=ve,re.vy-=re.gravity*z,re.x+=re.vx*z,re.y+=re.vy*z,re.z+=re.vz*z}ee=_t.length;for(let B=0;B<ee;B++){let re=_t[B],ve=si(re.life/re.maxLife,0,1),Xe=Math.pow(ve,.72),be=.86+.14*Math.sin(re.life*40+B*1.7);me[B*3]=re.x,me[B*3+1]=re.y,me[B*3+2]=re.z,Qe[B*3]=re.r*Xe*be,Qe[B*3+1]=re.g*Xe*be,Qe[B*3+2]=re.b*Xe*be,ft[B]=re.size*(.45+.55*ve)}at.setDrawRange(0,ee),at.attributes.position.needsUpdate=!0,at.attributes.aCol.needsUpdate=!0,at.attributes.aSize.needsUpdate=!0}function cr(){_t.length=0,at.setDrawRange(0,0)}function jt(z,ee,B,re,ve,Xe,be,xe=.6){G.position.set(z,ee,B),W.life=xe,W.max=xe,W.size=re,W.r=ve,W.g=Xe,W.b=be,G.visible=!0}let x={mode:"intro",introT:null,introPrev:-1,expansion:0,expansionTarget:0,spin:1,spinTarget:1,selected:-1,theme:"aurora",turbo:!1,memoryZoom:1,pointerX:0,pointerY:0,hoverIndex:-1,time:0,greetDim:1,startTime:0,ambientTimer:1.2,introEventIdx:0,distanceScale:1,viewAspect:1.777,width:1280,height:720,dpr:1,phone:!1,device:"desktop",touch:!1,frame:null},V=[{t:.86,x:-3.05,colors:lt.gold.concat(lt.white,lt.ice)},{t:1.575,x:-1.55,colors:lt.white.concat(lt.teal,lt.gold)},{t:2.272,x:-.05,colors:lt.ice.concat(lt.lilac,lt.white)},{t:2.969,x:1.5,colors:lt.white.concat(lt.gold,lt.rose)},{t:3.646,x:3.05,colors:lt.gold.concat(lt.white,lt.teal)}],Z=[{t:$,x:-4.05,y:3.25,z:.25,count:70,speed:.72,colors:lt.white.concat(lt.gold),life:.8,gravity:.015,drag:1.8,size:.15,ring:.05,spread:.03},...V.map((z,ee)=>({t:z.t,x:z.x,y:ye,z:.25-ee*.02,count:230+ee*35,speed:1.55+ee*.1,colors:z.colors,life:1.12,gravity:.12,drag:1.6,size:.17,ring:.74,spread:.04})),{t:te,x:0,y:2.65,z:.25,count:1150,speed:3.05,colors:lt.gold.concat(lt.white,lt.ice,lt.teal),life:1.85,gravity:.1,drag:1.32,size:.2,ring:.44,spread:.08},{t:4.38,x:0,y:2.65,z:.1,count:600,speed:2.2,colors:lt.lilac.concat(lt.ice,lt.white),life:1.8,gravity:.11,drag:1.36,size:.18,ring:.68,spread:.05},{t:5.32,x:0,y:Rr+.16,z:.3,count:560,speed:1.65,colors:lt.gold.concat(lt.white,lt.teal),life:1.7,gravity:.16,drag:1.3,size:.18,ring:.55,spread:.35},{t:6.58,x:0,y:Pl,z:.6,count:400,speed:1.45,colors:lt.gold.concat(lt.white,lt.teal),life:1.45,gravity:.04,drag:1.5,size:.19,ring:.16}],Q=[{t:$,x:-4.05,y:3.25,z:.2,size:1.9,r:.93,g:.97,b:1,dur:.38},...V.map((z,ee)=>({t:z.t,x:z.x,y:ye,z:.15,size:2.8,r:1,g:.93-ee*.015,b:.72+ee*.04,dur:.25})),{t:te,x:0,y:2.65,z:.2,size:8.2,r:1,g:.91,b:.68,dur:.62},{t:4.38,x:0,y:2.65,z:.1,size:5,r:.65,g:.92,b:1,dur:.5},{t:5.32,x:0,y:Rr+.4,z:.2,size:5.8,r:1,g:.86,b:.6,dur:.7},{t:6.58,x:0,y:Pl,z:.8,size:3.8,r:1,g:.9,b:.65,dur:.65}];function Y(){x.introT=0,x.introPrev=-1,x.introEventIdx=0,x.expansion=0,x.expansionTarget=0,x.spin=1,x.spinTarget=1,x.selected=-1,x.mode="intro",x.ambientTimer=1.2,cr(),W.life=0,G.visible=!1,P.mat.uniforms.uProgress.value=0,P.mat.uniforms.uFade.value=0,De.mat.uniforms.uProgress.value=0,De.mat.uniforms.uFade.value=0,De.pts.visible=!1,fe.visible=!1,U.visible=!1,We.mat.uniforms.uProgress.value=0,We.mat.uniforms.uFade.value=0,We.pts.visible=!1,X.uAssemble.value=-1,se.uRibbonAlpha.value=0,ge.forEach(z=>{z.visible=!1}),Be.forEach(z=>{z.alpha=0,z.targetAlpha=0,z.group.visible=!1})}function Re(z){x.mode=z,z==="memory"&&x.selected<0&&(x.selected=Be.length?0:-1),z!=="memory"&&z!=="greeting"&&z!=="galaxy"&&(x.selected=-1)}function Ge(z){if(z===x.selected)return;if(x.selected=z,z<0){Be.forEach(B=>{B.isSelected=!1});return}Be.forEach(B=>{B.isSelected=B.index===z});let ee=Be[z];ee&&(ee.halo.renderOrder=2e3,ee.bg.renderOrder=2001,ee.photoMesh.renderOrder=2002,ee.capMesh.renderOrder=2003)}function nt(z){if(z===Be[x.selected])return;let ee=z.order;z.halo.renderOrder=ee,z.bg.renderOrder=ee+1,z.photoMesh.renderOrder=ee+2,z.capMesh.renderOrder=ee+3}function it(){let z=window.innerWidth,ee=window.innerHeight,B=Math.min(window.devicePixelRatio||1,i);x.width=z,x.height=ee,x.dpr=B,x.viewAspect=z/ee;let re=Oh(Cl());x.profile=re,x.device=re.kind,x.touch=re.touch,x.phone=re.portraitPhone,x.frame=Uh(re),x.distanceScale=Math.max(1,1.58/x.viewAspect),n.setPixelRatio(B),n.setSize(z,ee,!1),l.setPixelRatio(B),l.setSize(z,ee),a.aspect=z/ee,a.updateProjectionMatrix(),r&&r.resize(z,ee,B),[b,he].forEach(ve=>{ve.uniforms.uPixelRatio&&(ve.uniforms.uPixelRatio.value=B)}),I.mat.uniforms.uPixelRatio.value=B,L.mat.uniforms.uPixelRatio.value=B,Nt.uniforms.uPixelRatio.value=B,P.mat.uniforms.uPixelRatio.value=B,De.mat.uniforms.uPixelRatio.value=B,We.mat.uniforms.uPixelRatio.value=B,h.strength=x.viewAspect<1?.34:.42}window.addEventListener("resize",it),it();function xt(z){x.theme=z,v.copy(z==="rose"?m:z==="pine"?y:M)}function dt(z,ee){x.pointerX=z,x.pointerY=ee}function mt(z){x.introT=z}function dn(){x.introT=null,x.mode="compact",P.mat.uniforms.uFade.value=0,P.pts.visible=!1,De.pts.visible=!1,De.mat.uniforms.uFade.value=0,fe.visible=!1,U.visible=!1,We.pts.visible=!1,We.mat.uniforms.uFade.value=0,X.uAssemble.value=1,se.uRibbonAlpha.value=1,x.expansion=0,x.expansionTarget=0,cr()}function oi(z){x.expansionTarget=si(z,0,1)}function An(z){x.expansion=si(z,0,1),x.expansionTarget=x.expansion}function Ji(z){x.spinTarget=z}function nn(){return x.expansion}function bt(z=.25){x.pulse=Math.max(x.pulse||0,z)}function Za(){return Be.length}function an(z){return Be[z]?Be[z].meta:null}function Is(){return Be.map(z=>({index:z.index,caption:z.meta.caption,cn:z.meta.cn,src:z.meta.src}))}let No=new O,hr=new O(0,.05,15.2);function Ka(z,ee){let B=x;B.time=z,ee=Math.min(Math.max(ee,1e-4),.05);let re=B.expansionTarget,ve=B.spinTarget;B.mode==="intro"?(re=0,ve=1):B.mode==="galaxy"?(re=1,ve=B.turbo?3.9:1):B.mode==="memory"?(re=1,ve=.55):B.mode==="greeting"?(re=0,ve=.35):(re=0,ve=1),B.expansionTarget=re,B.spinTarget=ve;let Xe=B.mode==="greeting"?4.5:B.mode==="memory"||B.mode==="galaxy"?4.4:4.8;B.expansion+=(re-B.expansion)*(1-Math.exp(-ee*Xe)),Math.abs(re-B.expansion)<6e-4&&(B.expansion=re),B.spin+=(ve-B.spin)*(1-Math.exp(-ee*3.2)),_.value.lerp(v,1-Math.exp(-ee*3.6));let be=B.mode==="greeting"?.28:1;B.greetDim+=(be-B.greetDim)*(1-Math.exp(-ee*3));let xe=B.introT,et=1,At=1;if(xe!=null){et=xe<4.08?-1:si((xe-4.08)/3,0,1),et=et<0?-1:ls(0,1,et),At=ls(5.55,7.25,xe),B.introPrev<0&&(B.introPrev=-.001);for(let Se of Z)B.introPrev<Se.t&&xe>=Se.t&&pt(Se);for(let Se of Q)B.introPrev<Se.t&&xe>=Se.t&&jt(Se.x,Se.y,Se.z,Se.size,Se.r,Se.g,Se.b,Se.dur);B.introPrev=xe,P.pts.visible=!1,P.mat.uniforms.uProgress.value=0,P.mat.uniforms.uFade.value=0;let oe=si((xe-$)/(te-$),0,1);if(De.mat.uniforms.uProgress.value=oe,De.mat.uniforms.uFade.value=1-ls(4.3,5.68,xe),De.pts.visible=xe>=$&&xe<5.68,We.mat.uniforms.uProgress.value=0,We.mat.uniforms.uFade.value=0,We.pts.visible=!1,xe>=$&&xe<6.95){let Se=new O,rt;if(xe<=te){Je(xe,Se);let wt=0;for(let Rn of V){let On=(xe-Rn.t)/.07;wt=Math.max(wt,Math.exp(-On*On))}rt=1.03+.07*Math.sin(z*12)+.46*wt}else{let wt=ls(5.52,6.58,xe);Se.set(0,2.65+.09*Math.sin((xe-te)*2.8)+wt*(Pl-2.65),.14),rt=(1.16+.09*Math.sin(z*9))*(1-.55*ls(6.3,6.95,xe))}let Ot=1-ls(6.45,6.95,xe);fe.position.copy(Se),fe.visible=!0,U.visible=!0,fe.scale.setScalar(Math.max(.06,rt)),fe.material.opacity=.95*Ot,U.material.opacity=.9*Ot}else fe.visible=!1,U.visible=!1}else P.pts.visible&&(P.pts.visible=!1,P.mat.uniforms.uFade.value=0),De.pts.visible&&(De.pts.visible=!1,De.mat.uniforms.uFade.value=0),We.pts.visible&&(We.pts.visible=!1,We.mat.uniforms.uFade.value=0),fe.visible&&(fe.visible=!1,U.visible=!1);X.uAssemble.value=xe==null?1:et<0?-1:et,r&&r.update(z,ee,B);let St=r?r.strength:0;xe==null&&(At=B.mode==="greeting"?1:ls(.02,.45,B.expansion));let Dt=B.theme==="pine"&&xe==null&&B.mode!=="greeting";if(se.uRibbonAlpha.value=Dt?1:At*(1-ls(0,.6,St)*(xe==null?1:.25)),xe==null&&B.mode!=="memory"&&(B.ambientTimer-=ee,B.ambientTimer<=0)){let oe=B.mode==="galaxy"?1.9:B.mode==="greeting"?2.5:3.2;B.ambientTimer=oe+Math.random()*2.3,_t.length<3500&&Vr.call(B)}B.pulse=Math.max(0,(B.pulse||0)-ee*3);let ht;if(B.phone){let oe=B.frame.compactZ;if(B.mode==="intro"){let Se=B.frame.introWideZ,rt=ls(4.6,6.2,B.introT==null?99:B.introT);ht=ii(Se,oe,rt)}else B.mode==="galaxy"?ht=B.frame.galaxyZ:B.mode==="memory"?ht=B.frame.memoryZ:B.mode==="greeting"?ht=B.frame.greetingZ:ht=oe}else{let oe=B.distanceScale,Se=0;B.mode==="galaxy"?Se=.75:B.mode==="memory"?Se=.32:B.mode==="greeting"&&(Se=.05),ht=B.frame.compactZ+Se*oe}a.position.z+=(ht-a.position.z)*(1-Math.exp(-ee*2.6));let fn=B.pointerX*.34,Dn=B.pointerY*.22;if(a.position.x+=(fn-a.position.x)*(1-Math.exp(-ee*2)),a.position.y+=(.05+Dn-a.position.y)*(1-Math.exp(-ee*2)),hr.set(0,.05,0),a.lookAt(hr),X.uTime.value=z,X.uExpansion.value=B.expansion,X.uSpin.value=B.spin,X.uPulse.value=B.pulse||0,X.uTreeDim.value=B.greetDim*(1-St),se.uTime.value=z,se.uExpansion.value=B.expansion,se.uSpin.value=B.spin,I.mat.uniforms.uTime.value=z,B.phone){let oe=2*Math.tan(Math.PI/180*17)*B.viewAspect*a.position.z,Se=B.frame.compactZ;I.mat.uniforms.uSpreadX.value=si(oe/23*1.04,.2,.78),I.mat.uniforms.uSizeMul.value=.36*(a.position.z/Se)}else I.mat.uniforms.uSpreadX.value=1,I.mat.uniforms.uSizeMul.value=1;L.mat.uniforms.uTime.value=z,P.mat.uniforms.uTime.value=z,De.mat.uniforms.uTime.value=z,We.mat.uniforms.uTime.value=z,P.mat.uniforms.uTint.value.copy(_.value),De.mat.uniforms.uTint.value.copy(_.value),We.mat.uniforms.uTint.value.copy(_.value);let tn;if(xe!=null){let oe=si((xe-6.42)/.85,0,1);tn=oe<=0?0:XE(oe)}else tn=1+.045*Math.sin(z*1.9);ce.visible=tn>.002,ce.scale.setScalar(Math.max(1e-4,tn)),ce.rotation.z=.04*Math.sin(z*.55)+(xe!=null?(1-si((xe-6.42)/.85,0,1))*1.5:0),ce.position.y=Pl+.025*Math.sin(z*.9),ge.forEach((oe,Se)=>{let rt=Te[Se],Ot=rt*(1+1.25*B.expansion)*(.95+.04*Math.sin(z*.7+Se));oe.scale.setScalar(Ot/rt);let wt=xe!=null?ls(5.55,6.8,xe):1;oe.visible=wt>.01,oe.material.opacity=(Se===0?.22:Se===1?.12:.07)*wt*(1-.45*B.expansion),oe.rotation.z=z*(.05+Se*.02)});let Un=B.mode==="greeting",Ht=xe!=null?ls(6.5,7.95,xe):Un?0:1;for(let oe of Be){let Se=oe.index,rt,Ot,wt,Rn,On,Oi=Ht,Do=B.phone&&Se>=8?oe.compact.x*.86:oe.compact.x,ms=oe.compact.y,Wm=B.phone&&Se>=8?oe.compact.s*.88:oe.compact.s,ed=B.hoverIndex===Se&&(B.mode==="compact"||B.mode==="galaxy");if(B.mode==="memory"&&Se===B.selected)rt=0,Ot=.06,wt=1.6,Rn=WE*(B.memoryZoom||1),On=0,Oi=1;else if(B.mode==="memory"){let Fi=oe.gal.r,ur=oe.gal.ang+z*(.055+.06*Fi)*B.spin;rt=Math.cos(ur)*Fi,Ot=oe.gal.y+Math.sin(z*.7+ur*3+oe.gal.phase)*.2,wt=Math.sin(ur)*Fi*.55,Rn=.8+.07*Math.sin(z*.8+Se),On=oe.compact.rot*.6,Oi=1}else if(B.expansion>.02&&B.mode!=="greeting"){let Fi=oe.gal.r,ur=oe.gal.ang+z*(.055+.06*Fi)*B.spin,cy=Math.cos(ur)*Fi,hy=oe.gal.y+Math.sin(z*.7+ur*3+oe.gal.phase)*.2,uy=Math.sin(ur)*Fi*.55,Qa=B.expansion;rt=ii(Do,cy,Qa),Ot=ii(ms,hy,Qa),wt=ii(.55,uy,Qa),Rn=ii(Wm,.84+.07*Math.sin(z*.8+Se),Qa)*(ed?1.07:1),On=oe.compact.rot*(1-Qa)}else rt=Do,Ot=ms+Math.sin(z*.8+Se*1.7)*.028,wt=.55,Rn=Wm*(ed?1.09:1)+.006*Math.sin(z*.9+Se),On=oe.compact.rot+.012*Math.sin(z*.7+Se*1.1);let ly=1-Math.exp(-ee*(Oi>oe.alpha?2.6:3.8));oe.alpha+=(Oi-oe.alpha)*ly;let Ja=B.mode==="memory"&&Se===B.selected?1-Math.exp(-ee*5.2):1-Math.exp(-ee*4.2);oe.curPos.x+=(rt-oe.curPos.x)*Ja,oe.curPos.y+=(Ot-oe.curPos.y)*Ja,oe.curPos.z+=(wt-oe.curPos.z)*Ja,oe.curScale+=(Rn-oe.curScale)*Ja,oe.curRot+=(On-oe.curRot)*Ja,oe.group.position.copy(oe.curPos),oe.group.scale.setScalar(oe.curScale),oe.group.rotation.z=oe.curRot;let Xm=oe.alpha>.006;if(oe.group.visible=Xm,Xm){oe.bgMat.opacity=oe.alpha,oe.photoMat.opacity=oe.alpha,oe.capMat.opacity=oe.alpha;let Fi=B.mode==="memory"&&Se===B.selected;oe.haloMat.opacity=oe.alpha*(Fi?.16:ed?.62:.44)*(.85+.15*Math.sin(z*1.7+Se)),!Fi&&oe.halo.renderOrder>=2e3?(oe.halo.renderOrder=oe.order,oe.bg.renderOrder=oe.order+1,oe.photoMesh.renderOrder=oe.order+2,oe.capMesh.renderOrder=oe.order+3):Fi&&oe.halo.renderOrder<2e3&&(oe.halo.renderOrder=2e3,oe.bg.renderOrder=2001,oe.photoMesh.renderOrder=2002,oe.capMesh.renderOrder=2003),oe.bgMat.color.setRGB(1,1,1),oe.photoMat.color.setRGB(1,1,1),oe.capMat.color.setRGB(1,1,1)}}if(xe==null&&(B.mode==="compact"||B.mode==="galaxy")){let oe=-1,Se=.055*.055*(16/9)/B.viewAspect;for(let rt of Be){if(rt.alpha<.4)continue;No.copy(rt.group.position).project(a);let Ot=No.x-B.pointerX,wt=No.y-B.pointerY,Rn=Ot*Ot+wt*wt*.56;Rn<Se&&(Se=Rn,oe=rt.index)}B.hoverIndex=oe}else B.hoverIndex=-1;if(W.life>0){W.life-=ee;let oe=si(W.life/W.max,0,1);G.visible=W.life>0;let Se=W.size*(1.15-.55*oe+.08*Math.sin((1-oe)*10));G.scale.set(Se,Se,1),G.material.color.setRGB(W.r,W.g,W.b),G.material.opacity=.62*Math.pow(oe,1.2)*(.85+.15*Math.sin(z*30))}else G.visible=!1;ja(ee);let ln=B.mode==="greeting"?.5:B.mode==="galaxy"?.46:.42;h.strength+=(ln-h.strength)*(1-Math.exp(-ee*2))}function Wn(){r&&r.render(a),l.render()}function Ns(z,ee={}){if(!z||!lt)return;let B=ee.dir||1,re=lt.gold,ve=lt.white,Xe=lt.ice,be=lt.teal,xe=lt.lilac,et=lt.rose;x.theme==="rose"?z==="OPEN_PALM"?(pt({x:0,y:.12,z:.4,count:660,speed:3.5,colors:et.concat(re,ve),life:2,gravity:.18,drag:1.42,size:.19,ring:.24,spread:.7}),jt(0,.25,.6,6.8,1,.62,.78,.7)):z==="FIST"?(pt({x:0,y:.2,z:.3,count:380,speed:1.9,colors:et.concat(re),life:1.55,gravity:-.03,drag:1.75,size:.18,ring:.32,spread:.75}),jt(0,.3,.6,3.2,1,.55,.72,.5)):z==="BACK"?pt({x:0,y:.2,z:-.2,count:520,speed:2.7,colors:et.concat(re,ve),life:1.9,gravity:.08,drag:1.02,size:.18,ring:.78,spread:1.3}):z==="V"?(pt({x:-1.55,y:1.05,z:.25,count:360,speed:1.95,colors:et.concat(re),life:1.95,gravity:.1,drag:1.3,size:.18,ring:.28}),pt({x:1.55,y:1.05,z:.25,count:360,speed:1.95,colors:et.concat(re),life:1.95,gravity:.1,drag:1.3,size:.18,ring:.28}),jt(0,.55,.6,5.6,1,.6,.76,.7)):z==="PINCH"?(pt({x:0,y:.1,z:1.2,count:360,speed:1.55,colors:et.concat(re,ve),life:1.75,gravity:.18,drag:1.35,size:.18,ring:.25}),jt(0,.25,1.2,4.2,1,.66,.8,.55)):z==="SWIPE"?(pt({x:B*2.8,y:.5,z:-.2,count:460,speed:2.1,colors:et.concat(re,ve),life:1.75,gravity:.08,drag:1.18,size:.19,ring:.4,spread:.9}),jt(B*2.1,.95,.5,3.2,1,.66,.8,.5)):z==="THEME"&&(pt({x:0,y:.2,z:.2,count:520,speed:2.7,colors:et.concat(re),life:1.8,gravity:.1,drag:1.32,size:.18,ring:.55}),jt(0,.35,.5,4.8,1,.68,.8,.6)):x.theme==="pine"?z==="OPEN_PALM"?(pt({x:0,y:.12,z:.35,count:720,speed:3.35,colors:re.concat(ve,be),life:2.15,gravity:.24,drag:1.35,size:.2,ring:.3,spread:.75}),jt(0,.25,.6,6.8,1,.86,.58,.75)):z==="FIST"?(pt({x:0,y:2.55,z:.15,count:560,speed:1.62,colors:re.concat(ve),life:2.15,gravity:.7,drag:1.3,size:.19,ring:.08,spread:2.5}),jt(0,1.98,.4,2.8,1,.84,.58,.5)):z==="BACK"?(pt({x:0,y:.25,z:-.2,count:680,speed:2.55,colors:re.concat(ve,be),life:1.95,gravity:.12,drag:1.1,size:.19,ring:.8,spread:1}),jt(0,.6,.5,3.6,1,.86,.55,.6)):z==="V"?(pt({x:0,y:.8,z:.2,count:680,speed:2.35,colors:re.concat(ve,be),life:2.25,gravity:-.18,drag:1.02,size:.2,ring:.12,spread:1.4}),jt(0,1.25,.7,5.2,1,.85,.55,.7)):z==="PINCH"?(pt({x:0,y:.1,z:1.2,count:330,speed:1.5,colors:re.concat(ve),life:1.85,gravity:.16,drag:1.32,size:.19,ring:.22}),jt(0,.25,1.2,4.4,1,.86,.56,.55)):z==="SWIPE"?(pt({x:B*2.7,y:.3,z:-.2,count:540,speed:2.2,colors:re.concat(ve),life:1.8,gravity:.1,drag:1.2,size:.2,ring:.36,spread:1}),jt(B*2.1,.8,.55,3.4,1,.85,.55,.5)):z==="THEME"&&(pt({x:0,y:.2,z:.2,count:560,speed:2.6,colors:re.concat(ve),life:1.85,gravity:.14,drag:1.3,size:.19,ring:.5}),jt(0,.35,.5,4.8,1,.86,.56,.6)):z==="OPEN_PALM"?(pt({x:0,y:.2,z:.25,count:820,speed:3.8,colors:be.concat(xe,Xe,ve),life:2.3,gravity:.05,drag:1.68,size:.19,ring:.66,spread:.55}),pt({x:0,y:.2,z:.25,count:240,speed:2.1,colors:ve.concat(be),life:2,gravity:.02,drag:1.55,size:.17,ring:.86,spread:.3}),jt(0,.3,.5,7.4,.58,.96,1,.8)):z==="FIST"?(pt({x:0,y:.2,z:.2,count:560,speed:2.85,colors:Xe.concat(be,xe),life:1.7,gravity:.08,drag:1.7,size:.18,ring:.68,spread:.45}),jt(0,.3,.5,3.4,.56,.94,1,.5)):z==="BACK"?(pt({x:0,y:.2,z:-.1,count:800,speed:3.15,colors:be.concat(xe,Xe,ve),life:1.95,gravity:.03,drag:1.03,size:.18,ring:.9,spread:1.1}),jt(0,.35,.5,4.2,.5,.92,1,.55)):z==="V"?(pt({x:-1.85,y:1.35,z:.1,count:380,speed:2.2,colors:be.concat(Xe),life:1.95,gravity:.15,drag:1.42,size:.18,ring:.28}),pt({x:1.85,y:1.35,z:.1,count:360,speed:2.15,colors:xe.concat(re,ve),life:1.95,gravity:.15,drag:1.42,size:.18,ring:.28}),jt(0,1.25,.5,4.6,.68,.88,1,.65)):z==="PINCH"?(pt({x:0,y:.1,z:1.2,count:380,speed:1.65,colors:Xe.concat(be,xe,ve),life:1.8,gravity:.1,drag:1.42,size:.18,ring:.42}),jt(0,.3,1.2,5.2,.6,.92,1,.55)):z==="SWIPE"?(pt({x:B*2.5,y:.4,z:-.2,count:540,speed:2.35,colors:be.concat(xe,Xe),life:1.95,gravity:.04,drag:1.24,size:.18,ring:.72,spread:.6}),pt({x:B*3.4,y:1,z:-.5,count:180,speed:1.75,colors:Xe.concat(ve),life:1.5,gravity:-.06,drag:1.5,size:.16,ring:.25,spread:.4}),jt(B*2.2,.8,.5,3.8,.6,.93,1,.55)):z==="THEME"&&(pt({x:0,y:.2,z:.2,count:600,speed:2.9,colors:be.concat(xe,Xe,ve),life:1.95,gravity:.06,drag:1.45,size:.19,ring:.58}),jt(0,.35,.5,4.8,.58,.94,1,.6))}return Y(),{scene:o,camera:a,renderer:n,composer:l,bloomPass:h,state:x,treeUniforms:X,ribbonUniforms:se,resetIntro:Y,setMode:Re,setSelected:Ge,setIntroTime:mt,skipIntro:dn,setExpansionTarget:oi,snapExpansion:An,setSpin:Ji,getExpansion:nn,setTheme:xt,setPointer:dt,pulse:bt,addPhoto:ct,getPhotoCount:Za,getPhotoMeta:an,getPhotos:Is,update:Ka,render:Wn,resize:it,spawnBurst:pt,spawnFlash:jt,playThemeGesture:Ns,photos:Be,evergreen:r,_clearFireworks:cr}}var Ta=typeof self<"u"?self:{};function vv(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Ta,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function rn(t,e){t=t.split(".");for(var n,i=Ta;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function lo(){throw Error("Invalid UTF8")}function n1(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Xf,sw,kh=void 0,rw=typeof TextDecoder<"u",ow=typeof TextEncoder<"u";function _v(t){if(ow)t=(sw||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var i1=vv(748402147,!0),aw=vv(1904398745,!1);function s1(){var t=Ta.navigator;return t&&(t=t.userAgent)?t:""}function _u(t){return _u[" "](t),t}_u[" "]=function(){};var yv={},Bl=null;function lw(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(c){for(;l<r.length;){let h=r.charAt(l++),u=Bl[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}xv();for(var l=0;;){let c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function xv(){if(!Bl){Bl={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));yv[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Bl[r]===void 0&&(Bl[r]=s)}}}}var cw=typeof Uint8Array<"u",Mv=!(s1().indexOf("Trident")!=-1||s1().indexOf("MSIE")!=-1)&&typeof btoa=="function",r1=/[-_.]/g,hw={"-":"+",_:"/",".":"="};function uw(t){return hw[t]||""}function bv(t){if(!Mv)return lw(t);t=r1.test(t)?t.replace(r1,uw):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Tp(t){return cw&&t!=null&&t instanceof Uint8Array}var Aa={};function Ap(t){Sv(Aa);var e=t.h;return(e=e==null||Tp(e)?e:typeof e=="string"?bv(e):null)==null?e:t.h=e}var dw,bs=class{i(){return new Uint8Array(Ap(this)||0)}constructor(t,e){if(Sv(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function vo(){return dw||=new bs(null,Aa)}function Sv(t){if(t!==Aa)throw Error("illegal external caller")}function Ev(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var fw=void 0;function Vl(t){return Ev(t=Error(t),"warning"),t}function Ra(t,e){if(t!=null){var n=fw??={},i=n[t]||0;i>=e||(n[t]=i+1,Ev(t=Error(),"incident"),(function(s){Ta.setTimeout(()=>{throw s},0)})(t))}}function xo(){return typeof BigInt=="function"}var Ua=typeof Symbol=="function"&&typeof Symbol()=="symbol";function ir(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var Dr,pw=ir("jas",void 0,!0),o1=ir(void 0,"0di"),Ll=ir(void 0,"1oa"),Ss=ir(void 0,Symbol()),mw=ir(void 0,"0ub"),gw=ir(void 0,"0ubs"),tp=ir(void 0,"0ubsb"),vw=ir(void 0,"0actk"),wv=ir("m_m","Ka",!0),Tv={Ba:{value:0,configurable:!0,writable:!0,enumerable:!1}},Av=Object.defineProperties,Fe=Ua?pw:"Ba",a1=[];function Yl(t,e){Ua||Fe in t||Av(t,Tv),t[Fe]|=e}function In(t,e){Ua||Fe in t||Av(t,Tv),t[Fe]=e}function Oa(t){return Yl(t,34),t}function Wl(t){return Yl(t,8192),t}function Rp(t,e){return 2&e&&(t|=2),1|t}In(a1,7),Dr=Object.freeze(a1);var Rv={};function Ca(t){return t!=null&&t[wv]===Rv}function pi(t,e){return e===void 0?t.i!==_o&&!!(2&t.B[Fe]):!!(2&e)&&t.i!==_o}var _o={};function yu(t,e){if(t!=null){if(typeof t=="string")t=t?new bs(t,Aa):vo();else if(!(t instanceof bs))if(Tp(t))t=t.length?new bs(new Uint8Array(t),Aa):vo();else{if(!e)throw Error();t=void 0}}return t}var Kh=class{constructor(e,n,i){this.h=e,this.i=n,this.m=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.m,e.value)),e}[Symbol.iterator](){return this}};function Cv(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var o=r+(i?-1:0);for(e=128&e?1:0;e<o;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let a in t)!isNaN(a)&&n(+a,t[a])}}Object.freeze({});var _w={};function Ur(t){return 128&t?_w:void 0}function xu(t){return t.Ja=!0,t}var yw=xu(t=>typeof t=="number"),l1=xu(t=>typeof t=="string"),xw=xu(t=>typeof t=="boolean"),Mu=typeof Ta.BigInt=="function"&&typeof Ta.BigInt(0)=="bigint";function Mn(t){var e=t;if(l1(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(yw(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Mu?BigInt(t):t=xw(t)?t?"1":"0":l1(t)?t.trim()||"0":String(t)}var np=xu(t=>Mu?t>=bw&&t<=Ew:t[0]==="-"?c1(t,Mw):c1(t,Sw)),Mw=Number.MIN_SAFE_INTEGER.toString(),bw=Mu?BigInt(Number.MIN_SAFE_INTEGER):void 0,Sw=Number.MAX_SAFE_INTEGER.toString(),Ew=Mu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function c1(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var Pv,ww=typeof Uint8Array.prototype.slice=="function";function Mo(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?Pp(s,t,e,n):e.call(n,s,t)}function Cp(t){var e=Pv||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function Lv(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:yo(t,e)}function Tw(t,e){return Mn(xo()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):yo(t,e))}function Aw(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=Lv(t,e))=="number"?n?-t:t:n?"-"+t:t}function Iv(t,e){return xo()?Mn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Mn(bu(t,e))}function yo(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else xo()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+h1(n)+h1(t));return n}function h1(t){return t=String(t),"0000000".slice(t.length)+t}function bu(t,e){return 2147483648&e?xo()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+Pp(t,e,yo):yo(t,e)}function bo(t,e,n){if(t.length<16)return Mo(Number(t),e,n);if(xo())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,o=t.length;for(let a=0+i,l=(o-i)%6+i;l<=o;a=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(a,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?Pp(s,r,e,n):e.call(n,s,r)}function Pp(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function cs(t){return Array.prototype.slice.call(t)}var uo=typeof BigInt=="function"?BigInt.asIntN:void 0,ip=typeof BigInt=="function"?BigInt.asUintN:void 0,hs=Number.isSafeInteger,jl=Number.isFinite,Lr=Math.trunc,Rw=Mn(0);function sp(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Ii(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Jh(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var Cw=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Fa(t){switch(typeof t){case"bigint":return!0;case"number":return jl(t);case"string":return Cw.test(t);default:return!1}}function er(t){if(t!=null){if(!jl(t))throw Vl("enum");t|=0}return t}function So(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return jl(t)?0|t:void 0}function Nv(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return jl(t)?t>>>0:void 0}function Dv(t,e){if(e??=1024,!Fa(t))throw Vl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return Qh(t);case"bigint":return String(uo(64,t));default:return rp(t)}case 1024:switch(n){case"string":return Fv(t);case"bigint":return Mn(uo(64,t));default:return Mn(hs(t)?t:rp(t))}case 0:switch(n){case"string":return Qh(t);case"bigint":return Mn(uo(64,t));default:return Lp(t)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(e,"Unknown format requested type for int64")}}function Uv(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function Ov(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Lp(t){return t=Lr(t),hs(t)?t:Mo(t,Aw)}function rp(t){return t=Lr(t),hs(t)?String(t):Mo(t,bu)}function Qh(t){var e=Lr(Number(t));return hs(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Ov(t)?t:bo(t,bu))}function Fv(t){var e=Lr(Number(t));return hs(e)?Mn(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),xo()?Mn(uo(64,BigInt(t))):Mn(Ov(t)?t:bo(t,bu)))}function eu(t){var e=typeof t;return t==null?t:e==="bigint"?Mn(uo(64,t)):Fa(t)?e==="string"?Fv(t):Mn(hs(t)?t:rp(t)):void 0}function Ip(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Mn(uo(64,t));if(Fa(t)){if(e==="string")return Qh(t);if(e==="number")return Lp(t)}}function Pw(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Mn(ip(64,t));if(Fa(t)){if(e==="string")return e=Lr(Number(t)),hs(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=Uv(t)?t:bo(t,yo)),t;if(e==="number")return(function(n){return(n=Lr(n))>=0&&hs(n)?n:Mo(n,Lv)})(t)}}function Bv(t){if(t==null||typeof t=="string"||t instanceof bs)return t}function kv(t){if(typeof t!="string")throw Error();return t}function Ks(t){if(t!=null&&typeof t!="string")throw Error();return t}function ei(t){return t==null||typeof t=="string"?t:void 0}function Np(t,e,n,i){return Ca(t)?t:Array.isArray(t)?((i=(n=0|t[Fe])|32&i|2&i)!==n&&In(t,i),new e(t)):(n?2&i?((t=e[o1])||(Oa((t=new e).B),t=e[o1]=t),e=t):e=new e:e=void 0,e)}function Lw(t,e,n){return e?Dv(t,1024):eu(t)??(n?Rw:void 0)}function Iw(t){return t}var Nw={},Dw=(function(){try{return _u(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),zl=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},Uw=Dw?(Object.setPrototypeOf(zl.prototype,Map.prototype),Object.defineProperties(zl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),zl):class extends Map{constructor(){super()}};function u1(t){return t}function $f(t){if(2&t.M)throw Error("Cannot mutate an immutable Map")}var Ow,tr=class extends Uw{constructor(t,e,n=u1,i=u1){super(),this.M=0|t[Fe],this.N=e,this.Y=n,this.ga=this.N?Fw:i;for(let s=0;s<t.length;s++){let r=t[s],o=n(r[0],!1,!0),a=r[1];e?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.M),super.set(o,a)}}ba(t){return Wl(Array.from(super.entries(),t))}clear(){$f(this),super.clear()}delete(t){return $f(this),super.delete(this.Y(t,!0,!1))}entries(){if(this.N){var t=super.keys();t=new Kh(t,Bw,this)}else t=super.entries();return t}values(){if(this.N){var t=super.keys();t=new Kh(t,tr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.N?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return $f(this),(t=this.Y(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.ga(e,!0,!0,this.N,!1,this.M))}Ga(t){var e=this.Y(t[0],!1,!0);t=t[1],t=this.N?t===void 0?null:t:this.ga(t,!1,!0,void 0,!1,this.M),super.set(e,t)}has(t){return super.has(this.Y(t,!1,!1))}get(t){t=this.Y(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.N;return n?((n=this.ga(e,!1,!0,n,this.ya,this.M))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function Fw(t,e,n,i,s,r){return t=Np(t,i,n,r),s&&(t=Up(t)),t}function Bw(t){return[t,this.get(t)]}function d1(){return Ow||=new tr(Oa([]),void 0,void 0,void 0,Nw)}function Su(t){return Ss?t[Ss]:void 0}function tu(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}tr.prototype.toJSON=void 0;var kw,zw,Hw,op=class{};function Gw(t,e){e<100||Ra(gw,1)}function Eu(t,e,n,i){var s=i!==void 0;i=!!i;var r,o=Ss;!s&&Ua&&o&&(r=t[o])&&tu(r,Gw),o=[];var a=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=a&&t[a-1];u!=null&&typeof u=="object"&&u.constructor===Object?r=--a:u=void 0,!c||128&e||s||(l=!0,r=(kw??Iw)(r-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<a;d++){let p=t[d];if(p!=null&&(p=n(p,i))!=null)if(c&&d>=r){let g=d-h;(e??={})[g]=p}else o[d]=p}if(u)for(let p in u){if((a=u[p])==null||(a=n(a,i))==null)continue;let g;d=+p,c&&!Number.isNaN(d)&&(g=d+h)<r?o[g]=a:(e??={})[p]=a}return e&&(l?o.push(e):o[r]=e),s&&(n=Ss)&&(t=Su(t))&&t instanceof op&&(o[n]=(function(p){var g=new op;return tu(p,(_,v,m)=>{g[v]=cs(m)}),g.h=p.h,g})(t)),o}function Vw(t){return t[0]=Xl(t[0]),t[1]=Xl(t[1]),t}function Xl(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return np(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Fe];return t.length===0&&1&e?void 0:Eu(t,e,Xl)}if(Ca(t))return zv(t);if(t instanceof bs){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(Mv){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),xv(),n=yv[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],o=e[c+1],a=e[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,e.length-c){case 2:a=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+a+s}e=i.join("")}t=t.h=e}return t}return t instanceof tr?t=t.size!==0?t.ba(Vw):void 0:void 0}return t}function zv(t){return Eu(t=t.B,0|t[Fe],Xl)}function fo(t,e){return Hv(t,e[0],e[1])}function Hv(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Fe],i1&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(i1)throw Error("carr");Ra(vw,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&In(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var o=r-1;let l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+e]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break e}}if(e){if((a=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return In(t,64|s|i),t}function Ww(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Fe];return t.length===0&&1&n?void 0:f1(t,n,e)}if(Ca(t))return p1(t);if(t instanceof tr){if(2&(e=t.M))return t;if(!t.size)return;if(n=Oa(t.ba()),t.N)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:Ca(s)?p1(s):Array.isArray(s)?f1(s,0|s[Fe],!!(32&e)):void 0,i[1]=s}return n}return t instanceof bs?t:void 0}function f1(t,e,n){return 2&e||(!n||4096&e||16&e?t=Ba(t,e,!1,n&&!(16&e)):(Yl(t,34),4&e&&Object.freeze(t))),t}function Dp(t,e,n){return t=new t.constructor(e),n&&(t.i=_o),t.u=_o,t}function p1(t){var e=t.B,n=0|e[Fe];return pi(t,n)?t:Op(t,e,n)?Dp(t,e):Ba(e,n)}function Gv(t){var e=t.B,n=0|e[Fe];return Op(t,e,n)?Dp(t,e,!0):new t.constructor(Ba(e,n,!1))}function Ba(t,e,n,i){return i??=!!(34&e),t=Eu(t,e,Ww,i),i=32,n&&(i|=2),In(t,e=16769217&e|i),t}function Up(t){var e=t.B,n=0|e[Fe];return pi(t,n)?Op(t,e,n)?Dp(t,e,!0):new t.constructor(Ba(e,n,!1)):t}function ka(t){if(t.i!==_o)return!1;var e=t.B;return Yl(e=Ba(e,0|e[Fe]),2048),t.B=e,t.i=void 0,t.u=void 0,!0}function Eo(t){if(!ka(t)&&pi(t,0|t.B[Fe]))throw Error()}function Or(t,e){e===void 0&&(e=0|t[Fe]),32&e&&!(4096&e)&&In(t,4096|e)}function Op(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(In(e,2|n),t.i=_o,!0)}var Vv=Mn(0),Cr={};function un(t,e,n,i){if((e=Es(t.B,e,void 0,i))!==null||n&&t.u!==_o)return e}function Es(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var o=t[r];if(o!=null&&typeof o=="object"&&o.constructor===Object){n=o[e];var a=!0}else{if(s!==r)return;n=o}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[e]=i:t[s]=i,i}return n}}function gt(t,e,n,i){Eo(t);var s=t.B;return Ln(s,0|s[Fe],e,n,i),t}function Ln(t,e,n,i,s){var r=n+(s?0:-1),o=t.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=t[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,e}return r<=o?(t[r]=i,e):(i!==void 0&&(n>=(o=(e??=0|t[Fe])>>14&1023||536870912)?i!=null&&(t[o+(s?0:-1)]={[n]:i}):t[r]=i),e)}function Wv(t,e){return Ca(t=Es(t.B,e))||Array.isArray(t)}function Xv(t,e,n){return Wv(t,e=jv(t,n)===e?e:-1)}function co(t,e,n,i,s){var r=t.B,o=0|r[Fe];i=i&&i!==4?i!==1&&(t?pi(t,o):2&o)?1:i:4,s=!!s||i===3,i===2&&ka(t)&&(o=0|(r=t.B)[Fe]);var a=(t=Fp(r,e))===Dr?7:0|t[Fe],l=Rp(a,o),c=!(4&l);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==a&&(In(t,l),2&l&&Object.freeze(t)),$v(t,l,r,o,e,i,c,s)}function $v(t,e,n,i,s,r,o,a){var l=e,c=Pa(e);return c&&r===2&&(t=cs(t),l=0,e=po(e,i),i=Ln(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||o&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&In(t,e),Object.freeze(t)):(a||(e|=16),e!==l&&In(t,e))),2&e||!(4096&e||16&e)||Or(n,i),t}function Fp(t,e,n){return t=Es(t,e,n),Array.isArray(t)?t:Dr}function Pa(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function qv(t){return yu(t,!0)}function Yv(t){t=cs(t);for(let e=0;e<t.length;e++){let n=t[e]=cs(t[e]);Array.isArray(n[1])&&(n[1]=Oa(n[1]))}return Wl(t)}function ba(t,e,n,i){Eo(t),Ln(t=t.B,0|t[Fe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Fr(t,e,n){if(2&e)throw Error();var i=Ur(e),s=Fp(t,n,i),r=s===Dr?7:0|s[Fe],o=Rp(r,e);return(2&o||Pa(o)||16&o)&&(o===r||Pa(o)||In(s,o),s=cs(s),r=0,o=po(o,e),Ln(t,e,n,s,i)),(o&=-13)!==r&&In(s,o),s}function jv(t,e){return kp(Bp(t=t.B),t,void 0,e)}function Bp(t){if(Ua)return t[Ll]??(t[Ll]=new Map);if(Ll in t)return t[Ll];var e=new Map;return Object.defineProperty(t,Ll,{value:e}),e}function Zv(t,e,n,i,s){var r=Bp(t),o=kp(r,t,e,n,s);return o!==i&&(o&&(e=Ln(t,e,o,void 0,s)),r.set(n,i)),e}function kp(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];Es(e,a,s)!=null&&(r!==0&&(n=Ln(e,n,r,void 0,s)),r=a)}return t.set(i,r),r}function zp(t,e,n){var i=0|t[Fe],s=Ur(i),r=Es(t,n,s);if(Ca(r)){if(!pi(r))return ka(r),r.B;var o=r.B}else Array.isArray(r)&&(o=r,2&i&&Oa(o));if(o){let a=0|o[Fe];2&a&&(o=Ba(o,a))}return(o=fo(o,e))!==r&&Ln(t,i,n,o,s),o}function Xw(t,e,n,i,s){var r=!1;if(i=(function(o,a,l,c){return Es(o,a,l,c)})(t,i,s,o=>{var a=Np(o,n,!1,e);return r=a!==o&&a!=null,a}),i!=null)return r&&!pi(i)&&Or(t,e),i}function kt(t,e,n,i){var s=t.B,r=0|s[Fe];if((e=Xw(s,r,e,n,i))==null)return e;if(!pi(t,r=0|s[Fe])){let o=Up(e);o!==e&&(ka(t)&&(r=0|(s=t.B)[Fe]),Or(s,r=Ln(s,r,n,e=o,i)))}return e}function Kv(t,e,n,i,s,r,o,a){r=r&&r!==4?r!==1&&(t?pi(t,n):2&n)?1:r:4,o=!!o||r===3;var l=!!a&&!(t?pi(t,n):2&n);(r===2||l)&&t&&ka(t)&&(n=0|(e=t.B)[Fe]);var c=(t=Fp(e,s))===Dr?7:0|t[Fe],h=Rp(c,n);if(a=!(4&h)){var u=t,d=n;let p=!!(2&h);p&&(d|=2);let g=!p,_=!0,v=0,m=0;for(;v<u.length;v++){let M=Np(u[v],i,!1,d);if(M instanceof i){if(!p){let y=pi(M);g&&=!y,_&&=y}u[m++]=M}}m<v&&(u.length=m),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(In(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Pa(h)&&(t=cs(t),h=po(h,n),n=Ln(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Up(u))&&(i[c]=h);l|=8,In(t,h=l=i.length?4096|l:-4097&l)}return $v(t,h,e,n,s,r,a,o)}function wo(t,e,n){var i=t.B;return Kv(t,i,0|i[Fe],e,n,void 0,!1,!0)}function Jv(t){return t==null&&(t=void 0),t}function je(t,e,n,i,s){return gt(t,n,i=Jv(i),s),i&&!pi(i)&&Or(t.B),t}function Js(t,e,n,i){e:{var s=i=Jv(i);Eo(t);let r=t.B,o=0|r[Fe];if(s==null){let a=Bp(r);if(kp(a,r,o,n)!==e)break e;a.set(n,0)}else o=Zv(r,o,n,e);Ln(r,o,e,s)}return i&&!pi(i)&&Or(t.B),t}function ap(t,e,n){Eo(t);var i=t.B,s=0|i[Fe];if(n==null)Ln(i,s,e);else{var r=n===Dr?7:0|n[Fe],o=r,a=Pa(r),l=a||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];a||(u=pi(u),c&&=!u,h&&=u)}a||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===o||(n=cs(n),o=0,r=po(r,s)),r!==o&&In(n,r),s=Ln(i,s,e,n),2&r||!(4096&r||16&r)||Or(i,s)}return t}function po(t,e){return-273&(2&e?2|t:-3&t)}function nu(t,e,n,i){Eo(t);var s=t.B;t=Kv(t,s,0|s[Fe],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Dr?7:0|t[Fe],(i=pi(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&In(t,n),i||Or(s)}function Xi(t,e,n){return So(un(t,e,n))}function fi(t,e){return un(t,e,void 0,Ii)??0}function lp(t,e,n,i){return kt(t,e,n=jv(t,i)===n?n:-1,void 0)}function ws(t,e,n){if(n!=null){if(typeof n!="number"||!jl(n))throw Vl("int32");n|=0}gt(t,e,n)}function qf(t,e,n){return gt(t,e,n==null?n:Dv(n))}function Vh(t,e,n){return gt(t,e,n==null?n:(function(i){if(!Fa(i))throw Vl("uint64");switch(typeof i){case"string":var s=Lr(Number(i));return hs(s)&&s>=0?i=Mn(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=xo()?Mn(ip(64,BigInt(i))):Mn(Uv(i)?i:bo(i,yo))),i;case"bigint":return Mn(ip(64,i));default:return i>=0&&hs(i)||(i=(i=Lr(i))>=0&&hs(i)?String(i):Mo(i,yo)),Mn(i)}})(n))}function qe(t,e,n){gt(t,e,n==null?n:sp(n))}function $i(t,e,n){ba(t,e,Ks(n),"")}function iu(t,e,n){{Eo(t);let o=t.B,a=0|o[Fe];if(n==null)Ln(o,a,e);else{var i=t=n===Dr?7:0|n[Fe],s=Pa(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=cs(n),i=0,t=po(t,a),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=kv(l);Object.is(l,c)||(r&&(n=cs(n),i=0,t=po(t,a),r=!1),n[s]=c)}t!==i&&(r&&(n=cs(n),t=po(t,a)),In(n,t)),Ln(o,a,e,n)}}}function wu(t,e,n){Eo(t),co(t,e,ei,2,!0).push(kv(n))}var xa=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function Tu(t,e){if(typeof t=="string")return new xa(bv(t),e);if(Array.isArray(t))return new xa(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new xa(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new xa(t,!1);if(t.constructor===bs)return e=Ap(t)||new Uint8Array(0),new xa(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new xa(t,!1);throw Error()}function Hp(t,e){var n=0,i=0,s=0,r=t.i,o=t.h;do{var a=r[o++];n|=(127&a)<<s,s+=7}while(s<32&&128&a);if(s>32)for(i|=(127&a)>>4,s=3;s<32&&128&a;s+=7)i|=(127&(a=r[o++]))<<s;if(mo(t,o),!(128&a))return e(n>>>0,i>>>0);throw Error()}function Gp(t){for(var e=0,n=t.h,i=n+10,s=t.i;n<i;){let r=s[n++];if(e|=r,!(128&r))return mo(t,n),!!(127&e)}throw Error()}function nr(t){return Qv(t,!1)}function Qv(t,e){var n=t.i,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return mo(t,i),r}function Ts(t){return nr(t)>>>0}function su(t){return Hp(t,Iv)}function cp(t){var e=t.i,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],mo(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function ru(t){var e=cp(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function $w(t){return nr(t)}function mo(t,e){if(t.h=e,e>t.m)throw Error()}function e_(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.m)throw Error();return t.h=e,n}function t_(t,e){if(e==0)return vo();var n=e_(t,e);return t.ca&&t.v?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):ww?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?vo():new bs(n,Aa)}var qw=class{constructor(t,e,n,i){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.init(t,e,n,i)}init(t,e,n,{ca:i=!1,fa:s=!1}={}){this.ca=i,this.fa=s,t&&(t=Tu(t,this.fa),this.i=t.buffer,this.v=t.h,this.u=e||0,this.m=n!==void 0?this.u+n:this.i.length,this.h=this.u)}clear(){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.ca=!1}},m1=[],La=0;function n_(t,e,n,i){if(ou.length){let s=ou.pop();return s.C(i),s.h.init(t,e,n,i),s}return new Yw(t,e,n,i)}function i_(t){t.h.clear(),t.m=-1,t.i=-1,ou.length<100&&ou.push(t)}function s_(t){var e=t.h;if(e.h==e.m)return!1;t.u=t.h.h;var n=aw?Qv(t.h,!0)>>>0:Ts(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.m=e,t.i=n,!0}function Wh(t){try{switch(t.i){case 0:t.i!=0?Wh(t):Gp(t.h);break;case 1:var e=t.h;mo(e,e.h+8);break;case 2:if(t.i!=2)Wh(t);else{var n=Ts(t.h),i=t.h;mo(i,i.h+n)}break;case 5:var s=t.h;mo(s,s.h+4);break;case 3:r_();let r=t.m;try{for(;;){if(!s_(t))throw Error();if(t.i==4){if(t.m!=r)throw Error();break}Wh(t)}}catch(o){throw o instanceof RangeError?new SyntaxError:o}finally{La>0&&La--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function r_(){if(La>=100)throw new SyntaxError;La++}function Zl(t,e,n){var i=t.h.m,s=Ts(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.m=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.m=i,e}function Vp(t){var e=Ts(t.h),n=e_(t=t.h,e);if(t=t.i,rw){var i,s=t;(i=Xf)||(i=Xf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(a){if(kh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),kh=!0}catch{kh=!1}}throw!kh&&(Xf=void 0),a}}else{e=(r=n)+e,n=[];let a,l=null;for(;r<e;){var o=t[r++];o<128?n.push(o):o<224?r>=e?lo():(a=t[r++],o<194||(192&a)!=128?(r--,lo()):n.push((31&o)<<6|63&a)):o<240?r>=e-1?lo():(a=t[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=t[r++]))!=128?(r--,lo()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=e-2?lo():(a=t[r++],(192&a)!=128||a-144+(o<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,lo()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):lo(),n.length>=8192&&(l=n1(l,n),n.length=0)}r=n1(l,n)}return r}function Wp(t){var e=Ts(t.h);return t_(t.h,e)}function Kl(t,e,n){var i=Ts(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var Yw=class{constructor(t,e,n,i){if(m1.length){let s=m1.pop();s.init(t,e,n,i),t=s}else t=new qw(t,e,n,i);this.h=t,this.u=this.h.h,this.i=this.m=-1,this.C(i)}C({ma:t=!1}={}){this.ma=t}},ou=[];function jw(t,e){return new au(t,e)}function Zw(t,e){return new lu(t,e)}function Kw(t){return new au(4294967295&t,Math.floor(t/4294967296))}var Jw,au=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function Qw(t){return new lu(4294967295&t,Math.floor(t/4294967296))}var eT,g1,v1,_1,Yf,y1,Il,zh,lu=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function o_(t,e,n){return typeof BigInt64Array<"u"?(Il||(Il=new BigInt64Array(1),zh=new Uint32Array(Il.buffer),Il[0]=BigInt(1),y1=zh[0]===1),Il[0]=t,new e(zh[t=y1?0:1],zh[1-t])):(Yf||(g1=BigInt(Number.MIN_SAFE_INTEGER),v1=BigInt(Number.MAX_SAFE_INTEGER),_1=BigInt(4294967295),Yf=BigInt(32)),t>=g1&&t<=v1?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&_1),Number(t>>Yf))))}function Ir(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function $l(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function za(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Jl(t,e){if(e>=0)za(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var tT=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function a_(t,e){Ir(this,t,e)}function nT(t,e){var n=e>>31;Ir(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Ia(t,e){e.length!==0&&(t.m.push(e),t.i+=e.length)}function gi(t,e,n){za(t.h,8*e+n)}function Xp(t,e){return gi(t,e,2),e=t.h.end(),Ia(t,e),e.push(t.i),e}function $p(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function l_(t,e,n){if(n!=null)switch(gi(t,e,0),typeof n){case"number":Mo(n,a_,t.h);break;case"bigint":e=o_(n,lu,Qw),Ir(t.h,e.i,e.h);break;default:e=n?/^-?\d+$/.test(n)?bo(n,Zw):null:eT||=new lu(0,0),Ir(t.h,e.i,e.h)}}function Ql(t,e,n){gi(t,e,2),za(t.h,n.length),Ia(t,t.h.end()),Ia(t,n)}function cu(t,e,n,i){n!=null&&(e=Xp(t,e),i(n,t),$p(t,e))}var iT=class{constructor(){this.m=[],this.i=0,this.h=new tT}};function Yi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var qp=Yi(),c_=Yi(),Yp=Yi(),Au=Yi(),jp=Yi(),Ru=Yi(),sT=Yi(),rT=Yi(),Cu=Yi(),oT=Yi(),Pu=Yi(),Zp=Yi();function sr(t,e,n){var i=t.B;Ss&&Ss in i&&(i=i[Ss])&&delete i[e.h],i=Ur(0|t.B[Fe]),e.i?e.u(t,e.i,e.h,n,i):e.u(t,e.h,n,i)}var Ce=class{constructor(t,e){this.B=Hv(t,e,void 0,2048)}toJSON(){return zv(this)}v(){var t=JT,e=this.B,n=t.h,i=Ss;return Ua&&i&&e[i]?.[n]!=null&&Ra(mw,3),e=Ur(0|this.B[Fe]),t.i?t.m(this,t.i,t.h,e):t.m(this,t.h,t.defaultValue,e)}};Ce.prototype[wv]=Rv,Ce.prototype.toString=function(){return this.B.toString()};var Ha=class{constructor(t,e,n){this.h=t,this.i=e,t=qp,this.m=!!t&&n===t||!1}};function Lu(t,e){return new Ha(t,e,qp)}function h_(t,e,n,i,s){cu(t,n,p_(e,i),s)}var u_,d_,aT=Lu(function(t,e,n,i,s){return t.i===2&&(Zl(t,zp(e,i,n),s),!0)},h_),lT=Lu(function(t,e,n,i,s){return t.i===2&&(Zl(t,zp(e,i,n),s),!0)},h_),Iu=Symbol(),Nu=Symbol(),hp=Symbol(),x1=Symbol(),M1=Symbol();function To(t,e,n,i){var s=i[t];if(s)return s;(s={}).xa=i,s.Z=(function(u){switch(typeof u){case"boolean":return zw||=[0,void 0,!0];case"number":return u>0?void 0:u===0?Hw||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1],o=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++o])=="function"&&r.length>0&&(s.na=!0,u_??=r,d_??=i[o+1],r=i[o+=2]));for(var a={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Ha?u=r:(u=aT,o--),u?.m){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){let d=a[l];c?n(s,l,u,c,d):e(s,l,u,d)}}return i[t]=s}function f_(t){return Array.isArray(t)?t[0]instanceof Ha?t:[lT,t]:[t,void 0]}function p_(t,e){return t instanceof Ce?t.B:Array.isArray(t)?fo(t,e):void 0}function Kp(t,e,n,i){var s=n.h;t[e]=i?(r,o,a)=>s(r,o,a,i):s}function Jp(t,e,n,i,s){var r,o,a=n.h;t[e]=(l,c,h)=>a(l,c,h,o||=To(Nu,Kp,Jp,i).Z,r||=Qp(i),s)}function Qp(t){var e=t[hp];if(e!=null)return e;var n=To(Nu,Kp,Jp,t);return e=n.na?(i,s)=>u_(i,s,n):(i,s)=>{e:{r_();try{for(;s_(s)&&s.i!=4;){let d=s.m,p=n[d];if(p==null){let g=n.extensions;if(g){let _=g[d];if(_){let v=hT(_);v!=null&&(p=n[d]=v)}}}if(p==null||!p(s,i,d)){var r=s;let g=r.u;if(Wh(r),r.ma)var o=void 0;else{let _=r.h.h-g;r.h.h=g,o=t_(r.h,_)}r=void 0;var a=i,l=d,c=o;c&&((r=a[Ss]??(a[Ss]=new op))[l]??(r[l]=[])).push(c)}}let u=Su(i);u&&(u.h=n.xa[M1]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{La>0&&La--}h=void 0}return h},t[hp]=e,t[M1]=cT.bind(t),e}function cT(t,e,n,i){var s=this[Nu],r=this[hp],o=fo(void 0,s.Z),a=Su(t);if(a){var l=!1,c=s.extensions;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(let p of d){h=n_(p);try{l=!0,r(o,h)}finally{i_(h)}}else i?.(t,u,d)},e==null)tu(a,s);else if(a!=null){let h=a[e];h&&s(a,e,h)}if(l){let h=0|t[Fe];if(2&h&&2048&h&&!n?.Ma)throw Error();let u=Ur(h),d=(p,g)=>{if(Es(t,p,u)!=null){if(n?.La===1)return;throw Error()}g!=null&&(h=Ln(t,h,p,g,u)),delete a[p]};e==null?Cv(o,0|o[Fe],(p,g)=>{d(p,g)}):d(e,Es(o,e,u))}}}}function hT(t){var e=(t=f_(t))[0].h;if(t=t[1]){let n=Qp(t),i=To(Nu,Kp,Jp,t).Z;return(s,r,o)=>e(s,r,o,i,n)}return e}function Du(t,e,n){t[e]=n.i}function Uu(t,e,n,i){var s,r,o=n.i;t[e]=(a,l,c)=>o(a,l,c,r||=To(Iu,Du,Uu,i).Z,s||=m_(i))}function m_(t){var e=t[x1];if(!e){let n=To(Iu,Du,Uu,t);e=(i,s)=>g_(i,s,n),t[x1]=e}return e}function g_(t,e,n){Cv(t,0|t[Fe],(i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.extensions)&&(l=l[a])){var c=(l=f_(l))[0].i;if(l=l[1]){let h=m_(l),u=To(Iu,Du,Uu,l).Z;l=o.na?d_(u,h):(d,p,g)=>c(d,p,g,u,h)}else l=c;return o[a]=l}})(n,i);r?r(e,s,i):i<500||Ra(tp,3)}}),(t=Su(t))&&tu(t,(i,s,r)=>{for(Ia(e,e.h.end()),i=0;i<r.length;i++)Ia(e,Ap(r[i])||new Uint8Array(0))})}var uT=Mn(0);function rr(t,e,n){if(Array.isArray(e)){var i=0|e[Fe];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let o=t(e[s]);o!=null&&(e[r++]=o)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&In(e,t),n&&2&t&&Object.freeze(e),e}}var v_=(t,e)=>{var n=new iT;g_(t.B,n,To(Iu,Du,Uu,e)),Ia(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.m).length,s=0;for(let r=0;r<i;r++){let o=e[r];t.set(o,s),s+=o.length}return n.m=[t],t};function wn(t,e,n){return new Ha(t,e,n)}function or(t,e,n){return new Ha(t,e,n)}function Gn(t,e,n){Ln(t,0|t[Fe],e,n,Ur(0|t[Fe]))}var dT=Lu(function(t,e,n,i,s){if(t.i!==2)return!1;if(t=cs(t=Zl(t,fo([void 0,void 0],i),s)),s=Ur(i=0|e[Fe]),2&i)throw Error();var r=Es(e,n,s);if(r instanceof tr)2&r.M?((r=r.ba()).push(t),Ln(e,i,n,r,s)):r.Ga(t);else if(Array.isArray(r)){var o=0|r[Fe];8192&o||In(r,o|=8192),2&o&&Ln(e,i,n,r=Yv(r),s),r.push(t)}else Ln(e,i,n,Wl([t]),s);return!0},function(t,e,n,i,s){if(e instanceof tr)e.forEach((r,o)=>{cu(t,n,fo([o,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let o=e[r];Array.isArray(o)&&cu(t,n,fo(o,i),s)}Wl(e)}});function __(t,e,n){(e=Ii(e))!=null&&(gi(t,n,5),$l(t.h,Cp(e)))}function em(t,e,n){(e=Ip(e))!=null&&l_(t,n,e)}function y_(t,e,n){(e=So(e))!=null&&e!=null&&(gi(t,n,0),Jl(t.h,e))}function x_(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(gi(t,n,0),t.h.h.push(e?1:0))}function M_(t,e,n){(e=ei(e))!=null&&Ql(t,n,_v(e))}function b_(t,e,n,i,s){cu(t,n,p_(e,i),s)}function tm(t,e,n){(e=Bv(e))!=null&&Ql(t,n,Tu(e,!0).buffer)}function S_(t,e,n){(e=Nv(e))!=null&&e!=null&&(gi(t,n,0),za(t.h,e))}function E_(t,e,n){(e=So(e))!=null&&(e=parseInt(e,10),gi(t,n,0),Jl(t.h,e))}function w_(t,e,n){return(t.i===5||t.i===2)&&(e=Fr(e,0|e[Fe],n),t.i==2?Kl(t,ru,e):e.push(ru(t.h)),!0)}function T_(t,e,n){return t.i===0&&(Gn(e,n,su(t.h)),!0)}function A_(t,e,n){return(t.i===0||t.i===2)&&(e=Fr(e,0|e[Fe],n),t.i==2?Kl(t,nr,e):e.push(nr(t.h)),!0)}function R_(t,e,n){return t.i===2&&(Gn(e,n,(t=Wp(t))===vo()?void 0:t),!0)}var b1=wn(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=cp(i);var s=cp(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,Gn(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Ii(e))!=null&&(gi(t,n,1),t=t.h,(n=Pv||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),$l(t,e),$l(t,n))},oT),gn=wn(function(t,e,n){return t.i===5&&(Gn(e,n,ru(t.h)),!0)},__,Cu),fT=or(w_,function(t,e,n){if((e=rr(Ii,e,!0))!=null)for(let o=0;o<e.length;o++){var i=t,s=n,r=e[o];r!=null&&(gi(i,s,5),$l(i.h,Cp(r)))}},Cu),nm=or(w_,function(t,e,n){if((e=rr(Ii,e,!0))!=null&&e.length)for(gi(t,n,2),za(t.h,4*e.length),n=0;n<e.length;n++)$l(t.h,Cp(e[n]))},Cu),pT=wn(function(t,e,n){return t.i===5&&(Gn(e,n,(t=ru(t.h))===0?void 0:t),!0)},__,Cu),Nl=wn(function(t,e,n){return T_(t,e,n)},em,Ru),sn=wn(function(t,e,n){return T_(t,e,n)},em,Ru),mT=or(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=Fr(e,0|e[Fe],n),t.i==2?Kl(t,su,e):e.push(su(t.h)),t=!0),t},function(t,e,n){if((e=rr(Ip,e,!1))!=null)for(let i=0;i<e.length;i++)l_(t,n,e[i])},Ru),Xh=wn(function(t,e,n){return t.i!==0?e=!1:(Gn(e,n,(t=su(t.h))===uT?void 0:t),e=!0),e},em,Ru),hu=wn(function(t,e,n){return t.i!==0?t=!1:(Gn(e,n,Hp(t.h,Tw)),t=!0),t},function(t,e,n){if((e=Pw(e))!=null&&e!=null)switch(gi(t,n,0),typeof e){case"number":Mo(e,a_,t.h);break;case"bigint":n=o_(e,au,Kw),Ir(t.h,n.i,n.h);break;default:n=e?/^\d+$/.test(e)?bo(e,jw):null:Jw||=new au(0,0),Ir(t.h,n.i,n.h)}},sT),Tt=wn(function(t,e,n){return t.i===0&&(Gn(e,n,nr(t.h)),!0)},y_,Au),S1=or(A_,function(t,e,n){if((e=rr(So,e,!0))!=null)for(let o=0;o<e.length;o++){var i=t,s=n,r=e[o];r!=null&&(gi(i,s,0),Jl(i.h,r))}},Au),Ga=or(A_,function(t,e,n){if((e=rr(So,e,!0))!=null&&e.length){n=Xp(t,n);for(let i=0;i<e.length;i++)Jl(t.h,e[i]);$p(t,n)}},Au),ho=wn(function(t,e,n){return t.i===0&&(Gn(e,n,(t=nr(t.h))===0?void 0:t),!0)},y_,Au),tt=wn(function(t,e,n){return t.i===0&&(Gn(e,n,Gp(t.h)),!0)},x_,c_),go=wn(function(t,e,n){return t.i===0&&(Gn(e,n,(t=Gp(t.h))===!1?void 0:t),!0)},x_,c_),zn=or(function(t,e,n){return t.i===2&&(t=Vp(t),Fr(e,0|e[Fe],n).push(t),!0)},function(t,e,n){if((e=rr(ei,e,!0))!=null)for(let o=0;o<e.length;o++){var i=t,s=n,r=e[o];r!=null&&Ql(i,s,_v(r))}},Yp),js=wn(function(t,e,n){return t.i===2&&(Gn(e,n,(t=Vp(t))===""?void 0:t),!0)},M_,Yp),Me=wn(function(t,e,n){return t.i===2&&(Gn(e,n,Vp(t)),!0)},M_,Yp),on=(function(t,e,n=qp){return new Ha(t,e,n)})(function(t,e,n,i,s){return t.i===2&&(i=fo(void 0,i),Fr(e,0|e[Fe],n).push(i),Zl(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)b_(t,e[r],n,i,s);1&(t=0|e[Fe])||In(e,1|t)}}),Ut=Lu(function(t,e,n,i,s,r){if(t.i!==2)return!1;var o=0|e[Fe];return Zv(e,o,r,n,Ur(o)),Zl(t,e=zp(e,i,n),s),!0},b_),Sa=wn(function(t,e,n){return t.i===2&&(Gn(e,n,Wp(t)),!0)},tm,Pu),C_=or(function(t,e,n){return t.i===2&&(t=Wp(t),Fr(e,0|e[Fe],n).push(t),!0)},function(t,e,n){if((e=rr(Bv,e,!1))!=null)for(let o=0;o<e.length;o++){var i=t,s=n,r=e[o];r!=null&&Ql(i,s,Tu(r,!0).buffer)}},Pu),P_=wn(function(t,e,n){return t.i===0&&(Gn(e,n,Ts(t.h)),!0)},S_,jp),gT=or(function(t,e,n){return(t.i===0||t.i===2)&&(e=Fr(e,0|e[Fe],n),t.i==2?Kl(t,Ts,e):e.push(Ts(t.h)),!0)},function(t,e,n){if((e=rr(Nv,e,!0))!=null)for(let o=0;o<e.length;o++){var i=t,s=n,r=e[o];r!=null&&(gi(i,s,0),za(i.h,r))}},jp),vT=wn(function(t,e,n){return t.i===0&&(Gn(e,n,(t=Ts(t.h))===0?void 0:t),!0)},S_,jp),Oe=wn(function(t,e,n){return t.i===0&&(Gn(e,n,nr(t.h)),!0)},E_,Zp),$h=wn(function(t,e,n){return t.i===0&&(Gn(e,n,(t=nr(t.h))===0?void 0:t),!0)},E_,Zp),_T=wn(function(t,e,n){return t.i!==0?t=!1:(Gn(e,n,(function(i){return Hp(i,(s,r)=>{var o=-(1&s);return Iv(s=(s>>>1|r<<31)^o,r>>>1^o)})})(t.h)),t=!0),t},function(t,e,n){if((e=Ip(e))!=null&&e!=null)switch(gi(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Ir(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Ir(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:bo(e,nT,t.h)}},rT),up=class{constructor(e,n){this.h=e,this.i=n,this.m=kt,this.u=je,this.defaultValue=void 0}register(){_u(this)}};function As(t,e){return new up(t,e)}function Br(t,e){return(n,i)=>{e:{let r={fa:!0};i&&Object.assign(r,i),n=n_(n,void 0,void 0,r);try{let o=new t,a=o.B;Qp(e)(a,n);var s=o;break e}catch(o){throw o instanceof RangeError?new SyntaxError:o}finally{i_(n)}s=void 0}return s}}function im(t){return e=>v_(e,t)}function Ou(t){return function(){return v_(this,t)}}var yT=[0,Sa,C_,tt,Me],xT=[0,js,[0,$h,[0,Xh,ho],$h,-1,[0,Oe],$h,-1],wn(R_,tm,Pu)],jf,E1=class extends Ce{constructor(t){super(t)}},w1=[0,js,wn(R_,function(t,e,n){if(e!=null){if(e instanceof Ce){let i=e.Na;return void(i?(e=i(e),e!=null&&Ql(t,n,Tu(e,!0).buffer)):Ra(tp,3))}if(Array.isArray(e))return void Ra(tp,3)}tm(t,e,n)},Pu)],MT=[0,1,[0,12,Tt,10,tt],[0,7,[0,Tt,-1]]],T1=globalThis.trustedTypes,bT=class{constructor(t){this.h=t}toString(){return this.h+""}};function A1(t){var e;return jf===void 0&&(jf=(function(){var n=null;if(!T1)return n;try{let i=s=>s;n=T1.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=jf)?e.createScriptURL(t):t,new bT(t)}function Dl(t,...e){if(e.length===0)return A1(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return A1(n)}var L_=[0,Tt,Oe,tt,-1,Ga,Oe,-1,tt,-1],I_=[0,Oe,-1,tt],N_=class extends Ce{constructor(t){super(t)}},D_=[0,tt,Me,tt,Oe,-1,or(function(t,e,n){return(t.i===0||t.i===2)&&(e=Fr(e,0|e[Fe],n),t.i==2?Kl(t,$w,e):e.push(nr(t.h)),!0)},function(t,e,n){if((e=rr(So,e,!0))!=null&&e.length){n=Xp(t,n);for(let i=0;i<e.length;i++)Jl(t.h,e[i]);$p(t,n)}},Zp),Me,-1,[0,tt,-1],Oe,tt,-1,I_],ST=class extends Ce{constructor(t){super(t)}},ET=class extends Ce{constructor(t){super(t)}},U_=class extends Ce{constructor(t){super(t)}h(){return Wv(this,9)}},O_=[0,3,tt,-1,2,[0,[2],Tt,Ut,[0,P_]],[0,Oe,tt,Oe,tt,Oe,4,[0,tt,Me,-1,tt,Tt,-1,tt],Oe,tt,-4,Oe,zn,tt,zn,tt,-1,Tt,tt,-3,[0,tt,Tt],[0,Me,Tt,-1],[0,tt],[0,tt,-1],[0,tt,Tt,-1]],[0,[3,4],Me,-1,Ut,[0,Tt],Ut,[0,Oe,-2]],[0],Me,tt],F_=[0,Me,-2],R1=class extends Ce{constructor(t){super(t)}},B_=[0],wT=class extends Ce{constructor(t){super(t)}},k_=[0,Tt,tt,1,tt,-4],us=class extends Ce{constructor(t){super(t,2)}},Hn={};Hn[336783863]=[0,Me,tt,-1,Tt,[0,[1,2,3,4,5,6,7,8,9],Ut,B_,Ut,D_,Ut,F_,Ut,k_,Ut,L_,Ut,[0,Me,-2],Ut,[0,Me,Oe],Ut,O_,Ut,I_],[0,Me],tt,[0,[1,3],[2,4],Ut,[0,Ga],-1,Ut,[0,zn],-1,on,[0,Me,-1]],Me];var C1=[0,Xh,-1,go,-3,Xh,Ga,js,ho,Xh,-1,go,ho,go,-2,js];function bn(t,e){wu(t,3,e)}function Bt(t,e){wu(t,4,e)}var Ni=class extends Ce{constructor(t){super(t,500)}C(t){return je(this,0,7,t)}},Hl=[-1,{}],P1=[0,Me,1,Hl],L1=[0,Me,zn,Hl];function ds(t,e){nu(t,1,Ni,e)}function Nn(t,e){wu(t,10,e)}function Yt(t,e){wu(t,15,e)}var ji=class extends Ce{constructor(t){super(t,500)}C(t){return je(this,0,1001,t)}},z_=[-500,on,[-500,js,-1,zn,-3,[-2,Hn,tt],on,w1,ho,-1,P1,L1,on,[0,js,go],js,C1,ho,zn,987,zn],4,on,[-500,Me,-1,[-1,{}],998,Me],on,[-500,Me,zn,-1,[-2,{},tt],997,zn,-1],ho,on,[-500,Me,zn,Hl,998,zn],zn,ho,P1,L1,on,[0,js,-1,Hl],zn,-2,C1,js,-1,go,[0,go,vT],978,Hl,on,w1];ji.prototype.h=Ou(z_);var TT=Br(ji,z_),AT=class extends Ce{constructor(t){super(t)}},H_=class extends Ce{constructor(t){super(t)}h(){return wo(this,AT,1)}},G_=[0,on,[0,Tt,gn,Me,-1]],Fu=Br(H_,G_),RT=class extends Ce{constructor(t){super(t)}},CT=class extends Ce{constructor(t){super(t)}},Zf=class extends Ce{constructor(t){super(t)}m(){return kt(this,RT,2)}h(){return wo(this,CT,5)}},V_=Br(class extends Ce{constructor(t){super(t)}},[0,zn,Ga,nm,[0,Oe,[0,Tt,-3],[0,gn,-3],[0,Tt,-1,[0,on,[0,Tt,-2]]],on,[0,gn,-1,Me,gn]],Me,-1,sn,on,[0,Tt,gn],zn,sn]),PT=class extends Ce{constructor(t){super(t)}},Ea=Br(class extends Ce{constructor(t){super(t)}},[0,on,[0,gn,-4]]),LT=class extends Ce{constructor(t){super(t)}},ec=Br(class extends Ce{constructor(t){super(t)}},[0,on,[0,gn,-4]]),IT=class extends Ce{constructor(t){super(t)}},NT=[0,Tt,-1,nm,Oe],W_=class extends Ce{constructor(t){super(t)}};W_.prototype.h=Ou([0,gn,-4,sn]);var DT=class extends Ce{constructor(t){super(t)}},UT=Br(class extends Ce{constructor(t){super(t)}},[0,on,[0,1,Tt,Me,G_],sn]),OT=class extends Ce{constructor(t){super(t)}},FT=class extends Ce{constructor(t){super(t)}h(){var t=un(this,1,void 0,qv);return t??vo()}},BT=class extends Ce{constructor(t){super(t)}},qh=[1,2],kT=Br(class extends Ce{constructor(t){super(t)}},[0,on,[0,qh,Ut,[0,nm],Ut,[0,Sa],Tt,Me],sn]),sm=class extends Ce{constructor(t){super(t)}},X_=[0,Me,Tt,gn,zn,-1],I1=class extends Ce{constructor(t){super(t)}},zT=[0,tt,-1],uu=class extends Ce{constructor(t){super(t)}h(){return Xv(this,2,Qs)}m(){return lp(this,U_,6,Qs)}},Qs=[1,2,3,4,5,6],du=class extends Ce{constructor(t){super(t)}h(){return un(this,1,void 0,qv)!=null}m(){return ei(un(this,2))!=null}},Sn=class extends Ce{constructor(t){super(t)}},$_=[0,Sa,Me,[0,Tt,sn,-1],[0,hu,sn]],En=[0,$_,tt,[0,Qs,Ut,k_,Ut,D_,Ut,L_,Ut,B_,Ut,F_,Ut,O_],Oe],HT=im(En),Bu=class extends Ce{constructor(t){super(t)}},rm=[0,En,gn,-1,Tt],GT=As(502141897,Bu);Hn[502141897]=rm;var VT=Br(class extends Ce{constructor(t){super(t)}},[0,[0,Oe,-1,fT,gT],NT]),q_=class extends Ce{constructor(t){super(t)}},Y_=class extends Ce{constructor(t){super(t)}},dp=[0,En,gn,[0,En],tt],WT=As(508968150,Y_);Hn[508968150]=[0,En,rm,dp,gn,[0,[0,$_]]],Hn[508968149]=dp;var Ma=class extends Ce{constructor(t){super(t)}m(){return kt(this,sm,2)}h(){gt(this,2)}},j_=[0,En,X_];Hn[478825465]=j_;var XT=class extends Ce{constructor(t){super(t)}},Z_=class extends Ce{constructor(t){super(t)}},om=class extends Ce{constructor(t){super(t)}},am=class extends Ce{constructor(t){super(t)}},K_=class extends Ce{constructor(t){super(t)}},N1=[0,En,[0,En],j_,-1],J_=[0,En,gn,Tt],lm=[0,En,gn],Q_=[0,En,J_,lm,gn],$T=As(479097054,K_);Hn[479097054]=[0,En,Q_,N1],Hn[463370452]=N1,Hn[464864288]=J_;var qT=As(462713202,am);Hn[462713202]=Q_,Hn[474472470]=lm;var YT=class extends Ce{constructor(t){super(t)}},e2=class extends Ce{constructor(t){super(t)}},t2=class extends Ce{constructor(t){super(t)}},n2=class extends Ce{constructor(t){super(t)}},cm=[0,En,gn,-1,Tt],fp=[0,En,gn,tt];n2.prototype.h=Ou([0,En,lm,[0,En],rm,dp,cm,fp]);var i2=class extends Ce{constructor(t){super(t)}},jT=As(456383383,i2);Hn[456383383]=[0,En,X_];var s2=class extends Ce{constructor(t){super(t)}},ZT=As(476348187,s2);Hn[476348187]=[0,En,zT];var KT=class extends Ce{constructor(t){super(t)}},D1=class extends Ce{constructor(t){super(t)}},r2=[0,Oe,-1],JT=As(458105876,class extends Ce{constructor(t){super(t)}h(){var t=this.B,e=0|t[Fe],n=pi(this,e);return t=(function(i,s,r,o){var a=D1;!o&&ka(i)&&(r=0|(s=i.B)[Fe]);var l=Es(s,2);if(i=!1,l==null){if(o)return d1();l=[]}else if(l.constructor===tr){if(!(2&l.M)||o)return l;l=l.ba()}else Array.isArray(l)?i=!!(2&l[Fe]):l=[];if(o){if(!l.length)return d1();i||(i=!0,Oa(l))}else i&&(i=!1,Wl(l),l=Yv(l));return!i&&32&r&&Yl(l,32),r=Ln(s,r,2,o=new tr(l,a,Lw,void 0)),i||Or(s,r),o})(this,t,e,n),!n&&D1&&(t.ya=!0),t}});Hn[458105876]=[0,r2,dT,[!0,sn,[0,Me,-1,zn]],[0,Ga,tt,Oe],tt];var o2=class extends Ce{constructor(t){super(t)}},QT=As(458105758,o2);Hn[458105758]=[0,En,Me,r2];var eA=class extends Ce{constructor(t){super(t)}},tA=class extends Ce{constructor(t){super(t)}},nA=class extends Ce{constructor(t){super(t)}},iA=im([0,on,[0,$h,on,[0,pT,-1],go]]),a2=class extends Ce{constructor(t){super(t)}},sA=As(443442058,a2);Hn[443442058]=[0,En,Me,Tt,gn,zn,-1,tt,gn],Hn[514774813]=cm;var l2=class extends Ce{constructor(t){super(t)}},rA=As(516587230,l2);function pp(t,e){return e=e?Gv(e):new sm,t.displayNamesLocale!==void 0?gt(e,1,Ks(t.displayNamesLocale)):t.displayNamesLocale===void 0&&gt(e,1),t.maxResults!==void 0?ws(e,2,t.maxResults):"maxResults"in t&&gt(e,2),t.scoreThreshold!==void 0?qe(e,3,t.scoreThreshold):"scoreThreshold"in t&&gt(e,3),t.categoryAllowlist!==void 0?iu(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&gt(e,4),t.categoryDenylist!==void 0?iu(e,5,t.categoryDenylist):"categoryDenylist"in t&&gt(e,5),e}function c2(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function hm(t,e=-1,n=""){return{categories:t.map(i=>({index:Xi(i,1)??0??-1,score:fi(i,2)??0,categoryName:ei(un(i,3))??""??"",displayName:ei(un(i,4))??""??""})),headIndex:e,headName:n}}function oA(t){var e={classifications:wo(t,DT,1).map(n=>hm(kt(n,H_,4)?.h()??[],Xi(n,2)??0,ei(un(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(np(n)?n=Number(n):(n=uo(64,n),n=np(n)?Number(n):String(n)),n):Fa(n)?typeof n=="number"?Lp(n):Qh(n):void 0})(un(t,2,void 0,eu))!=null&&(e.timestampMs=c2(un(t,2,void 0,eu)??Vv)),e}function h2(t){var e=co(t,3,Ii),n=co(t,2,So),i=co(t,1,ei),s=co(t,9,ei),r={categories:[],keypoints:[]};for(let o=0;o<e.length;o++)r.categories.push({score:e[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((e=kt(t,Zf,4)?.m())&&(r.boundingBox={originX:Xi(e,1,Cr)??0,originY:Xi(e,2,Cr)??0,width:Xi(e,3,Cr)??0,height:Xi(e,4,Cr)??0,angle:0}),kt(t,Zf,4)?.h().length)for(let o of kt(t,Zf,4).h())r.keypoints.push({x:un(o,1,Cr,Ii)??0,y:un(o,2,Cr,Ii)??0,score:un(o,4,Cr,Ii)??0,label:ei(un(o,3,Cr))??""});return r}function tc(t){var e=[];for(let n of wo(t,LT,1))t={x:fi(n,1)??0,y:fi(n,2)??0,z:fi(n,3)??0,visibility:fi(n,4)??0},un(n,5,void 0,Ii)!=null&&(t.presence=fi(n,5)??0),e.push(t);return e}function wa(t){var e=[];for(let n of wo(t,PT,1))t={x:fi(n,1)??0,y:fi(n,2)??0,z:fi(n,3)??0,visibility:fi(n,4)??0},un(n,5,void 0,Ii)!=null&&(t.presence=fi(n,5)??0),e.push(t);return e}function U1(t){return Array.from(t,e=>e>127?e-256:e)}function O1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function Ul(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}Hn[516587230]=[0,En,cm,fp,gn],Hn[518928384]=fp;var Ol=class{};function F1(t){return gt(new mp,1,er(t))}Ol.forVisionTasks=function(t,e=!1){return Ul("vision",t??Dl``,e)},Ol.forTextTasks=function(t,e=!1){return Ul("text",t??Dl``,e)},Ol.forRetrievalTasks=function(t,e=!1){return Ul("retrieval",t??Dl``,e)},Ol.forDecisionTasks=function(t,e=!1){return Ul("decision",t??Dl``,e)},Ol.forAudioTasks=function(t,e=!1){return Ul("audio",t??Dl``,e)};var mp=class extends Ce{constructor(t){super(t)}},aA=class extends Ce{constructor(t){super(t)}},B1=[0,Oe,2,hu,-2,sn,on,[0,Oe,sn]],lA=class extends Ce{constructor(t){super(t)}},cA=class extends Ce{constructor(t){super(t)}};function gp(t,e){return gt(t,1,er(e))}function vp(t,e){return gt(t,2,er(e))}var _p=class extends Ce{constructor(t){super(t)}},fu=[3,4,5,6,7],hA=class extends Ce{constructor(t){super(t)}},u2=class extends Ce{constructor(t){super(t)}};u2.prototype.h=Ou([0,[0,Oe,Me,-3,Oe],[0,fu,Oe,-1,Ut,[0,Oe,Me,hu],Ut,B1,Ut,[0,1,B1],Ut,[0,Oe],Ut,[0,Oe,Me,hu]]]);var uA=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(o){return o?typeof o=="string"?new TextEncoder().encode(o).length:o.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.ea>0?setTimeout(()=>{s.abort()},t.ea):void 0;try{let o=await fetch(t.url,{method:t.Fa,headers:{...t.Ea},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.ea&&s?s.signal:null});o.ok?e?.(await o.text()):n?.(o.status)}catch(o){o?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},dA=class extends Ce{constructor(t){super(t,37)}},k1=[-4,{},MT,Oe,xT],z1=[0,Me,Oe,1,Me,-1,Oe,1,Oe,1,sn],H1=[0,Oe,Me,-2],G1=[0,Me,Oe],V1=[0,Me,Oe],W1=[0,tt,-3],X1=[0,Oe,Me,-1,sn,Tt,-1,Me,-5,on,[0,Me,-4],-1,tt,[0,tt,-3],Oe],fA=class extends Ce{constructor(t){super(t,19)}},pA=im([-19,{},[0,Oe,1,[0,Me,-6,sn,Tt,Me,-1,sn],1,[0,Me,1,Me,-5],Me,-1,[0,Oe,Me,-8],[0,Me,-3],[0,Me,Oe,Me,-2],[0,Me,-1,Oe,Me,-1,Oe,Me,-1,[0,on,[0,Me,-1],tt,Me,-5],[0,Oe,tt,Tt,-2]],sn,[0,Me,-3,sn,Tt,Me,-1],[0,Oe,Me,-1],[0,Me,-9],[0,Me,-6,Oe,Me,1,Me,tt,Oe,-1,tt,Me,-2,Oe,Me,Oe,Me,Tt,-1],1,[0,Oe],1,[0,Me,-4],1,z1,[0,[1,2,3,4,5,6],Ut,z1,Ut,G1,Ut,V1,Ut,[0,Oe],Ut,X1,Ut,H1],G1,V1,X1,[0,[0,Oe,Me,-1,sn,Tt,-1,Me,-4,on,[0,Me,-4],-1,1,W1],[0,Oe,Me,-1,sn,Tt,-1,Me,-4,W1]],H1,[0,Me,[0,Tt,-3,Oe],Oe,-2,[0,Tt,-1],tt],4,[0,Me,Oe,Me,-1,sn,Oe,Me,-1,Oe,Tt,-1]],Oe,on,[-37,{},Nl,Me,on,[0,Me,-1],Sa,1,Sa,[0,zn,-1,S1,mT,-1],Me,[0,Tt,Me,-1],tt,Tt,sn,Me,-1,_T,yT,Nl,Sa,Oe,S1,sn,-1,[0,Oe,-1],Me,tt,Me,Ga,Me,-1,b1,1,b1,k1,tt,[0,Oe,[0,gn,Tt,-2],[0,gn]],[0,Oe,sn]],Nl,C_,Me,-1,Nl,Oe,-1,[0,tt,-1,Oe,tt],[0,sn,-1,Me],[0,Nl,tt,sn],sn,1,P_,1,k1]),mA=class{constructor(t){this.i=[],this.u=new uA,this.m=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var s=new fA;return ap(s=gt(s,2,er(1786)),3,i)})(n),n=pA(n),this.u.send({url:"https://odml.pa.googleapis.com/v1/log",Fa:"POST",ea:1e4,body:n,Ia:2,Ea:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.m},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},pu=class{constructor(){this.X=this.T=this.V=this.R=this.U=this.S=this.P=0}};function yp(t,e){var n=new u2;n=je(n,0,1,t.A),n=je(n,0,2,e),e=gt(e=new dA,6,yu(n=n.h(),!1)),(t=t.l).error||t.i.push(e)}function $1(t,e){var n={P:e.P-t.m.P,S:e.S-t.m.S,U:e.U-t.m.U,R:e.R-t.m.R,V:e.V-t.m.V,T:e.T,X:e.X},i=vp(gp(new _p,t.D),1);n=d2(t,n),yp(t,i=Js(i,4,fu,n)),t.m=e}function d2(t,e){var n=new aA;return t=Vh(t=qf(t=gt(n,1,er(t.F)),7,e.R),5,e.T),t=Vh(t,6,e.X),e.U>0&&Vh(t,4,e.V/e.U),e.P!==0&&(n=qf(n=F1(3),2,e.P),nu(t,8,mp,n)),e.S!==0&&(e=qf(n=F1(4),2,e.S),nu(t,8,mp,e)),t}var gA=class{constructor(t,e,n){this.o=performance.now(),this.u=performance.now(),this.i=new Map,this.v=0,this.h=new pu,this.m=new pu,this.l=new mA(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new hA,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=gt(t,1,er(e)),t=gt(t,2,Ks("")),t=gt(t,3,Ks("")),t=gt(t,4,Ks("1.4.0")),t=gt(t,5,Ks("")),this.A=gt(t,6,er((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}pa(){var t=new cA;t=Vh(t=gt(t,1,er(this.F)),3,performance.now()-this.o),yp(this,t=Js(vp(gp(new _p,this.D),0),3,fu,t)),this.u=performance.now()}qa(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.U,this.h.V+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.u+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.R++,this.i.delete(t));e={...this.h,X:performance.now()-this.u},this.h.T=0,this.u=performance.now(),$1(this,e)}}oa(){var t={...this.h,R:this.h.R+this.i.size,T:this.v,X:performance.now()-this.o};$1(this,t);var e=new lA;e=je(e,0,2,t=d2(this,t)),yp(this,e=Js(t=vp(gp(new _p,this.D),2),5,fu,e))}close(){var t=this.l;typeof t.close=="function"?t.close():t.flush()}};function f2(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function Gl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function p2(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Kf(t){var e=await fetch(t);if(!e.ok)throw Error(`Failed to fetch Wasm binary: ${t} (${e.status})`);return new Uint8Array(await e.arrayBuffer())}async function vA(t,e,n,i,s){if(t=await(async function(r,o,a,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:a},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=Gl(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${o} (sha256: ${a}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){Gl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${o} (sha256: ${a}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(p2(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=Gl(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function _A(t,e,n){e=e.toLowerCase();var i=f2();if(!i)return Kf(t);var s=await(async function(r,o){try{var a=await r.getFileHandle({algorithm:"SHA-256",value:o})}catch(l){if((r=Gl(l))==="NotFoundError")return{status:"miss"};if(r==="TypeError"||r==="SyntaxError")throw l;return r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,l),{status:"unavailable"}}if(!a||typeof a.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await a.getFile()}}catch(l){return(r=Gl(l))==="NotFoundError"?{status:"miss"}:(r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,l),{status:"unavailable"})}})(i,e);return s.status==="unavailable"?Kf(t):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(s=await Kf(t),await vA(i,t,e,n,s),s)}function um(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function q1(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function dm(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Ve(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function m2(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=dm(e);return!t.m||i===t.j.canvas.width&&s===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=s),[i,s]}function Y1(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.j.stringToNewUTF8(e[s]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.j._free(s);t.j._free(e)}function xs(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function Pr(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}var g2=class{constructor(t,e){this.m=!0,this.j=t,this.h=null,this.i=0,this.u=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:um()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ve(this,i||"input_audio",r=>{Ve(this,s=s||"audio_header",o=>{this.j._configureAudio(r,o,t,e??0,n)})})}setAutoResizeCanvas(t){this.m=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}da(t){xs(this,"__graph_config__",e=>{t(e)}),Ve(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(t,this.h/4),Ve(this,i,o=>{this.j._addAudioToInputStream(this.h,e,n,o,s)})}addGpuBufferToStream(t,e,n){Ve(this,e,i=>{var[s,r]=m2(this,t,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){Ve(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Ve(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Ve(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Ve(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Ve(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Ve(this,e,i=>{Ve(this,t,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){Ve(this,e,i=>{Y1(this,Object.keys(t),s=>{Y1(this,Object.values(t),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Ve(this,n,s=>{Ve(this,e,r=>{var o=this.j._malloc(t.length);this.j.HEAPU8.set(t,o),this.j._addProtoToInputStream(o,t.length,r,s,i),this.j._free(o)})})}addEmptyPacketToStream(t,e){Ve(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Ve(this,e,i=>{var s=this.j._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){Ve(this,e,i=>{var s=this.j._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){Ve(this,e,i=>{var s=this.j._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){Ve(this,e,i=>{var s=this.j._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){Ve(this,e,i=>{var s=this.j._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){Ve(this,e,i=>{var s=this.j._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Ve(this,r,o=>{this.j._addStringVectorEntry(s,o)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){Ve(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Ve(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Ve(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Ve(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Ve(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Ve(this,e,n=>{Ve(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Ve(this,n,i=>{Ve(this,e,s=>{var r=this.j._malloc(t.length);this.j.HEAPU8.set(t,r),this.j._addProtoToInputSidePacket(r,t.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Ve(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){xs(this,t,e),Ve(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){Pr(this,t,e),Ve(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){xs(this,t,e),Ve(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){Pr(this,t,e),Ve(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){xs(this,t,e),Ve(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){Pr(this,t,e),Ve(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){xs(this,t,e),Ve(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Pr(this,t,e),Ve(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){xs(this,t,e),Ve(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){Pr(this,t,e),Ve(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){xs(this,t,e),Ve(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){Pr(this,t,e),Ve(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){xs(this,t,e),Ve(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Pr(this,t,e),Ve(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),xs(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),Ve(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}},yA=async(t,e,n,i,s)=>{if(e&&await q1(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,o=!1,a=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await q1(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var l=self.Module;if(a=!0,self.ModuleFactory=void 0,o=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let p=s,g=typeof p.locateFile=="function"?_=>p.locateFile(_):void 0;(r=await(async function(_){var v=_.scope===!1?void 0:_.scope;if(v!==void 0&&f2()){if(_.wasmHash){var m=(function(I,D){var L=I?.split(/[?#]/)[0],X=L?.slice(L.lastIndexOf("/")+1),b=X&&/\.m?js$/.test(X)?X.replace(/\.m?js$/,".wasm"):"module.wasm";return D?D(b):I&&L!==void 0?(I=I.slice(L.length),X&&/\.m?js$/.test(X)?`${L.replace(/\.m?js$/,".wasm")}${I}`:`${L.slice(0,L.lastIndexOf("/")+1)}${b}${I}`):b})(_.Ha,_.locateFile);_=await _A(m,_.wasmHash,v);var M,y=await WebAssembly.compile(p2(_)),A=!1;return(_=new Promise((I,D)=>{M=D})).catch(()=>{}),{instantiateWasm:(I,D)=>{var L=y;return A||!L||(async()=>{try{let X=await WebAssembly.instantiate(L,I);A||D(X,L)}catch(X){A||M?.(X)}finally{y=M=void 0}})(),{}},za:_,cancel(){A=!0,y=M=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,Ha:e?.toString(),locateFile:g}))&&(s={...p,...g?{locateFile:g}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let d=u(l??s);var c=r?await Promise.race([d,r.za]):await d}finally{r?.cancel(),o||(self.ModuleFactory=void 0),(!a||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function v2(t){return class extends t{get ia(){return this.j}Aa(){if(typeof this.ia._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ia._mediapipeLoggerGetEncodedApiKey();return this.ia._decodeBase64(e)}}}}function _2(t){return class extends t{Da(){this.j._registerModelResourcesGraphService()}}}var xA=v2(_2(g2)),MA=class extends xA{};async function bA(t,e,n,i){return(function(s,r){r=r.runningMode??"";var o=s.h.Aa();s.m=new gA(s.D(),r,o)})(t=await yA(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function Yh(t,e,n,i){return bA(t,e,n,i)}function Jf(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),xp(t,`/${n}`)}function xp(t,e){var n=kt(t.baseOptions,du,1)||new du;typeof e=="string"?(gt(n,2,Ks(e)),gt(n,1)):e instanceof Uint8Array&&(gt(n,1,yu(e,!1)),gt(n,2)),je(t.baseOptions,0,1,n)}function j1(t){try{let e=t.J.length;if(e===1)throw Error(t.J[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.J.map(n=>n.message).join(", "))}finally{t.J=[]}}function He(t,e){t.I=Math.max(t.I,e)}function fm(t,e){t.F=new Ni,$i(t.F,2,"PassThroughCalculator"),bn(t.F,"free_memory"),Bt(t.F,"free_memory_unused_out"),Nn(e,"free_memory"),ds(e,t.F)}function mu(t,e){bn(t.F,e),Bt(t.F,e+"_unused_out")}function pm(t){t.h.addBoolToStream(!0,"free_memory",t.I)}var gu=class{constructor(t){this.h=t,this.J=[],this.I=0,this.h.setAutoRenderToScreen(!1)}u(t,e=!0,n=!1,i=!1){if(e){let s=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(kt(this.baseOptions,du,1)?.h()||kt(this.baseOptions,du,1)?.m()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(o,a,l=!1){var c=kt(o.baseOptions,uu,3);if(!c){var h=c=new uu,u=new R1;Js(h,4,Qs,u)}"delegate"in a&&(a.delegate==="GPU"?(a=c,h=new N_,Js(a,2,Qs,h)):(a=c,h=new R1,Js(a,4,Qs,h))),l&&(l=c.m(),a=c.h()||l?.h()===!0,l=new U_,a?je(l,0,9,a=new ET):je(l,0,8,a=new ST),Js(c,6,Qs,l)),je(o.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(o=>{if(o.ok)return o.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${o.status})`)}).then(o=>{Jf(this,new Uint8Array(o),r),this.v(),this.L()});if(s.modelAssetBuffer instanceof Uint8Array)n?Jf(this,s.modelAssetBuffer,r):xp(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(o){for(var a=[],l=0;;){let{done:c,value:h}=await o.read();if(c)break;a.push(h),l+=h.length}if(a.length===0)return new Uint8Array(0);if(a.length===1)return a[0];o=new Uint8Array(l),l=0;for(let c of a)o.set(c,l),l+=c.length;return o})(s.modelAssetBuffer).then(o=>{n?Jf(this,o,r):xp(this,o),this.v(),this.L()})}return this.v(),this.L(),Promise.resolve()}L(){}da(){var t;if(this.h.da(e=>{t=TT(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.J.push(Error(i))}),this.h.Da(),this.h.setGraph(t,e),this.m?.pa(),this.F=void 0,this.I=0,j1(this)}finishProcessing(t){this.h.finishProcessing(),j1(this),this.m&&t!==void 0&&this.m.qa(t)}close(){this.F=void 0,this.m?.oa(),this.m?.close(),this.h.closeGraph()}};function mi(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}gu.prototype.close=gu.prototype.close;var Mp=class{constructor(e,n,i,s){this.h=e,this.i=n,this.u=i,this.m=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.u),this.h.deleteBuffer(this.m)}};function Z1(t,e,n){var i=t.h;if(n=mi(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function K1(t,e){var n=t.h,i=mi(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=mi(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=mi(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Mp(n,i,s,r)}function mm(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function nc(t,e,n,i){return mm(t,e),t.i||(t.u(),t.I()),n?(t.l||(t.l=K1(t,!0)),n=t.l):(t.F||(t.F=K1(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.m(),t=i(),n.h.bindVertexArray(null),t}function Nr(t,e,n){return mm(t,e),t=mi(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function ku(t,e,n){mm(t,e),t.D||(t.D=mi(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function gm(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Ao=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}u(){var t=this.h;if(this.i=mi(t.createProgram(),"Failed to create WebGL program"),this.aa=Z1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=Z1(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.J=t.getAttribLocation(this.i,"aTex")}I(){}m(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.aa),t.deleteShader(this.W)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.l&&this.l.close()}},SA=class extends Ao{A(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.o=Nr(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=Nr(this,t,t.NEAREST)}u(){super.u();var t=this.h;this.H=mi(t.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.O=mi(t.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.L=mi(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.H,1),t.uniform1i(this.O,2)}close(){this.o&&this.h.deleteTexture(this.o),this.v&&this.h.deleteTexture(this.v),super.close()}},EA=class extends Ao{A(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Nr(this,t),t.activeTexture(t.TEXTURE2),this.o=Nr(this,t)}u(){super.u();var t=this.h;this.L=mi(t.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.H=mi(t.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=mi(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.K,0),t.uniform1i(this.L,1),t.uniform1i(this.H,2)}close(){this.v&&this.h.deleteTexture(this.v),this.o&&this.h.deleteTexture(this.o),super.close()}};function Zs(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function bp(t){var e=Zs(t,1);if(!e){if(e=Zs(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Na(t);var n=vm(t);if(ku(n,i,y2(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function y2(t){var e=Zs(t,2);if(!e){let n=Na(t);e=M2(t);let i=bp(t),s=x2(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),Sp(t)}return e}function Na(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.m||(t.m=mi(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.m}function x2(t){if(t=Na(t),!Hh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Hh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Hh=t.R16F}return Hh}function vm(t){return t.u||(t.u=new Ao),t.u}function M2(t){var e=Na(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Zs(t,2);return n||(n=Nr(vm(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.l=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Sp(t){t.m.bindTexture(t.m.TEXTURE_2D,null)}var Hh,Pn=class{constructor(t,e,n,i,s,r,o){this.h=t,this.v=e,this.l=n,this.canvas=i,this.u=s,this.width=r,this.height=o,this.l&&--J1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!Zs(this,0)}I(){return!!Zs(this,1)}D(){return!!Zs(this,2)}A(){return(e=Zs(t=this,0))||(e=bp(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}o(){return bp(this)}i(){return y2(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Na(this),s=vm(this);i.activeTexture(i.TEXTURE1),n=Nr(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=x2(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ku(s,i,n),nc(s,i,!1,()=>{M2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Sp(this)}),gm(s),Sp(this)}}t.push(n)}return new Pn(t,this.v,this.D(),this.canvas,this.u,this.width,this.height)}close(){this.l&&Na(this).deleteTexture(Zs(this,2)),J1=-1}};Pn.prototype.close=Pn.prototype.close,Pn.prototype.clone=Pn.prototype.F,Pn.prototype.getAsWebGLTexture=Pn.prototype.i,Pn.prototype.getAsFloat32Array=Pn.prototype.o,Pn.prototype.getAsUint8Array=Pn.prototype.A,Pn.prototype.hasWebGLTexture=Pn.prototype.D,Pn.prototype.hasFloat32Array=Pn.prototype.I,Pn.prototype.hasUint8Array=Pn.prototype.J;var J1=250,wA={color:"white",lineWidth:4,radius:6};function Qf(t){return{...wA,fillColor:(t=t||{}).color,...t}}function Ys(t,e){return t instanceof Function?t(e):t}function Q1(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Fl(t){if(!t.m)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.m}function ql(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function ev(t,e,n){if(e.D())n(e.i());else{let i=e.I()?e.o():e.A();t.u=t.u??new Ao;let s=ql(t);n((t=new Pn([i],e.v,!1,s.canvas,t.u,e.width,e.height)).i()),t.close()}}function tv(t,e,n,i){var s=(function(a){return a.h||(a.h=new SA),a.h})(t),r=ql(t),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;nc(s,r,!0,()=>{(function(l,c,h,u){var d=l.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.o),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.K&&(function(p,g){if(p!==g)return!1;p=p.entries(),g=g.entries();for(let[_,v]of p){p=_;let m=v,M=g.next();if(M.done)return!1;let[y,A]=M.value;if(p!==y||m[0]!==A[0]||m[1]!==A[1]||m[2]!==A[2]||m[3]!==A[3])return!1}return!!g.next().done})(l.K,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v);else{l.K=u;let p=Array(1024).fill(0);u.forEach((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);p[4*_]=g[0],p[4*_+1]=g[1],p[4*_+2]=g[2],p[4*_+3]=g[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(p))}})(s,e,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var a=s.h;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)})}function nv(t,e,n,i){var s=ql(t),r=(function(l){return l.i||(l.i=new EA),l.i})(t),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;nc(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.o),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var xi=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.m=t,this.v=e):this.v=t}A(t,e){if(t){var n=Fl(this);e=Qf(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=Ys(e.fillColor,{index:s,from:r}),n.strokeStyle=Ys(e.color,{index:s,from:r}),n.lineWidth=Ys(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,Ys(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}o(t,e,n){if(t&&e){var i=Fl(this);n=Qf(n),i.save();var s=i.canvas,r=0;for(let o of e){i.beginPath(),e=t[o.start];let a=t[o.end];e&&a&&(i.strokeStyle=Ys(n.color,{index:r,from:e,to:a}),i.lineWidth=Ys(n.lineWidth,{index:r,from:e,to:a}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=Fl(this);e=Qf(e),n.save(),n.beginPath(),n.lineWidth=Ys(e.lineWidth,{}),n.strokeStyle=Ys(e.color,{}),n.fillStyle=Ys(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}l(t,e,n=[0,0,0,255]){this.m?(function(i,s,r,o){var a=ql(i);ev(i,s,l=>{tv(i,l,r,o),(l=Fl(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):tv(this,t.i(),n,e)}F(t,e,n){this.m?(function(i,s,r,o){var a=ql(i);ev(i,s,l=>{nv(i,l,r,o),(l=Fl(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):nv(this,t.i(),e,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.u?.close(),this.u=void 0}};function Ms(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function b2(t){var e=Ms(t,0);if(!e){e=Da(t);let n=zu(t),i=new Uint8Array(t.width*t.height*4);ku(n,e,jh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),gm(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function jh(t){var e=Ms(t,2);if(!e){let n=Da(t);e=Zh(t);let i=Ms(t,1)||b2(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),kl(t)}return e}function Da(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=mi(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function zu(t){return t.m||(t.m=new Ao),t.m}function Zh(t){var e=Da(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Ms(t,2);return n||(n=Nr(zu(t),e),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function kl(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function iv(t){var e=Da(t);return nc(zu(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}xi.prototype.close=xi.prototype.close,xi.prototype.drawConfidenceMask=xi.prototype.F,xi.prototype.drawCategoryMask=xi.prototype.l,xi.prototype.drawBoundingBox=xi.prototype.D,xi.prototype.drawConnectors=xi.prototype.o,xi.prototype.drawLandmarks=xi.prototype.A,xi.lerp=function(t,e,n,i,s){return Q1(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},xi.clamp=Q1;var Jn=class{constructor(t,e,n,i,s,r,o){this.h=t,this.v=e,this.u=n,this.canvas=i,this.m=s,this.width=r,this.height=o,(this.v||this.u)&&--sv===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!Ms(this,0)}l(){return!!Ms(this,1)}D(){return!!Ms(this,2)}I(){return b2(this)}A(){var t=Ms(this,1);return t||(jh(this),Zh(this),t=iv(this),kl(this),this.h.push(t),this.v=!0),t}o(){return jh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=Da(this),s=zu(this);i.activeTexture(i.TEXTURE1),n=Nr(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ku(s,i,n),nc(s,i,!1,()=>{Zh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),kl(this)}),gm(s),kl(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);jh(this),Zh(this),n=iv(this),kl(this)}t.push(n)}return new Jn(t,this.l(),this.D(),this.canvas,this.m,this.width,this.height)}close(){this.v&&Ms(this,1).close(),this.u&&Da(this).deleteTexture(Ms(this,2)),sv=-1}};Jn.prototype.close=Jn.prototype.close,Jn.prototype.clone=Jn.prototype.F,Jn.prototype.getAsWebGLTexture=Jn.prototype.o,Jn.prototype.getAsImageBitmap=Jn.prototype.A,Jn.prototype.getAsImageData=Jn.prototype.I,Jn.prototype.hasWebGLTexture=Jn.prototype.D,Jn.prototype.hasImageBitmap=Jn.prototype.l,Jn.prototype.hasImageData=Jn.prototype.J;var sv=250;function fs(...t){return t.map(([e,n])=>({start:e,end:n}))}var rv,TA=_2((rv=v2(g2),class extends rv{get ha(){return this.j}wa(t,e,n){Ve(this,e,i=>{var[s,r]=m2(this,t,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)})}ka(t,e){xs(this,t,e),Ve(this,t,n=>{this.ha._attachImageListener(n)})}la(t,e){Pr(this,t,e),Ve(this,t,n=>{this.ha._attachImageVectorListener(n)})}})),Rs=class extends TA{};async function Vt(t,e,n){return Yh(t,n.canvas??(um()?void 0:document.createElement("canvas")),e,n)}function S2(t,e,n,i){if(t.m&&i!==void 0){var s=kt(t.baseOptions,uu,3);s?.h()||s?.m()?.h()?(++(s=t.m).h.S,s.i.set(i,performance.now())):(++(s=t.m).h.P,s.i.set(i,performance.now()))}if(t.ja){if(s=new W_,n?.regionOfInterest){if(!t.va)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");qe(s,1,(r.left+r.right)/2),qe(s,2,(r.top+r.bottom)/2),qe(s,4,r.right-r.left),qe(s,3,r.bottom-r.top)}else qe(s,1,.5),qe(s,2,.5),qe(s,4,1),qe(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(qe(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,o]=dm(e);n=fi(s,4)*r/o,qe(s,4,fi(s,3)*o/r),qe(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ja,i)}t.h.wa(e,t.ua,i??performance.now()),t.finishProcessing(i)}function Cs(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");S2(t,e,n,t.I+1)}function Ps(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");S2(t,e,n,i)}function vu(t,e,n,i){var s=e.data,r=e.width,o=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return t=new Pn([s],n,!1,t.h.j.canvas,t.aa,r,e),i?t.F():t}var qi=class extends gu{constructor(t,e,n,i){super(t),this.h=t,this.ua=e,this.ja=n,this.va=i,this.aa=new Ao,this.K=!1}u(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.K=!!t.runningMode&&t.runningMode!=="IMAGE",gt(this.baseOptions,2,Jh(this.K))),t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.u(t,e,n,i)}close(){this.aa.close(),super.close()}};qi.prototype.close=qi.prototype.close;var Gi=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect_in",!1),this.l={detections:[]},je(t=this.i=new Bu,0,1,e=new Sn),qe(this.i,2,.5),qe(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&qe(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&qe(this.i,3,t.minSuppressionThreshold??.3),this.u(t)}o(t,e){return this.l={detections:[]},Cs(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},Ps(this,t,n,e),this.l}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect_in"),Yt(t,"detections");var e=new us;sr(e,GT,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect_in"),Bt(n,"DETECTIONS:detections"),n.C(e),ds(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=V_(r),this.l.detections.push(h2(i));He(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Gi.prototype.detectForVideo=Gi.prototype.A,Gi.prototype.detect=Gi.prototype.o,Gi.prototype.setOptions=Gi.prototype.C,Gi.createFromModelPath=async function(t,e){return Vt(Gi,t,{baseOptions:{modelAssetPath:e}})},Gi.createFromModelBuffer=function(t,e){return Vt(Gi,t,{baseOptions:{modelAssetBuffer:e}})},Gi.createFromOptions=function(t,e){return Vt(Gi,t,e)};var _m=fs([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),ym=fs([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),xm=fs([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),E2=fs([474,475],[475,476],[476,477],[477,474]),Mm=fs([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),bm=fs([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),w2=fs([469,470],[470,471],[471,472],[472,469]),Sm=fs([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),T2=[..._m,...ym,...xm,...Mm,...bm,...Sm],A2=fs([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function ov(t){t.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ft=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect",!1),this.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,je(t=this.i=new Y_,0,1,e=new Sn),this.A=new q_,je(this.i,0,3,this.A),this.o=new Bu,je(this.i,0,2,this.o),ws(this.o,4,1),qe(this.o,2,.5),qe(this.A,2,.5),qe(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"numFaces"in t&&ws(this.o,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&qe(this.o,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&qe(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.u(t)}G(t,e){return ov(this),Cs(this,t,e),this.l}H(t,e,n){return ov(this),Ps(this,t,n,e),this.l}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect"),Yt(t,"face_landmarks");var e=new us;sr(e,WT,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),ds(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=ec(r),this.l.faceLandmarks.push(tc(i));He(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{He(this,i)}),this.outputFaceBlendshapes&&(Yt(t,"blendshapes"),Bt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Fu(r),this.l.faceBlendshapes.push(hm(i.h()??[]));He(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{He(this,i)})),this.outputFacialTransformationMatrixes&&(Yt(t,"face_geometry"),Bt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=kt(i=VT(r),IT,2))&&this.l.facialTransformationMatrixes.push({rows:Xi(i,1)??0??0,columns:Xi(i,2)??0??0,data:co(i,3,Ii).slice()??[]});He(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{He(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ft.prototype.detectForVideo=Ft.prototype.H,Ft.prototype.detect=Ft.prototype.G,Ft.prototype.setOptions=Ft.prototype.C,Ft.createFromModelPath=function(t,e){return Vt(Ft,t,{baseOptions:{modelAssetPath:e}})},Ft.createFromModelBuffer=function(t,e){return Vt(Ft,t,{baseOptions:{modelAssetBuffer:e}})},Ft.createFromOptions=function(t,e){return Vt(Ft,t,e)},Ft.FACE_LANDMARKS_LIPS=_m,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Ft.FACE_LANDMARKS_LIPS),Ft.FACE_LANDMARKS_LEFT_EYE=ym,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Ft.FACE_LANDMARKS_LEFT_EYE),Ft.FACE_LANDMARKS_LEFT_EYEBROW=xm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Ft.FACE_LANDMARKS_LEFT_EYEBROW),Ft.FACE_LANDMARKS_LEFT_IRIS=E2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Ft.FACE_LANDMARKS_LEFT_IRIS),Ft.FACE_LANDMARKS_RIGHT_EYE=Mm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Ft.FACE_LANDMARKS_RIGHT_EYE),Ft.FACE_LANDMARKS_RIGHT_EYEBROW=bm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Ft.FACE_LANDMARKS_RIGHT_EYEBROW),Ft.FACE_LANDMARKS_RIGHT_IRIS=w2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Ft.FACE_LANDMARKS_RIGHT_IRIS),Ft.FACE_LANDMARKS_FACE_OVAL=Sm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Ft.FACE_LANDMARKS_FACE_OVAL),Ft.FACE_LANDMARKS_CONTOURS=T2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Ft.FACE_LANDMARKS_CONTOURS),Ft.FACE_LANDMARKS_TESSELATION=A2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Ft.FACE_LANDMARKS_TESSELATION);var Em=fs([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function av(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function lv(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function cv(t,e=!0){var n=[];for(let s of t){var i=Fu(s);t=[];for(let r of i.h())i=e&&Xi(r,1)!=null?Xi(r,1)??0:-1,t.push({score:fi(r,2)??0,index:i,categoryName:ei(un(r,3))??""??"",displayName:ei(un(r,4))??""??""});n.push(t)}return n}var Mi=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],je(t=this.l=new K_,0,1,e=new Sn),this.o=new am,je(this.l,0,2,this.o),this.G=new om,je(this.o,0,3,this.G),this.A=new Z_,je(this.o,0,2,this.A),this.i=new XT,je(this.l,0,3,this.i),qe(this.A,2,.5),qe(this.o,4,.5),qe(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return kt(this.l,Sn,1)}set baseOptions(t){je(this.l,0,1,t)}C(t){if(ws(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&qe(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.o,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&qe(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ma,n=e,i=pp(t.cannedGesturesClassifierOptions,kt(this.i,Ma,3)?.m());je(n,0,2,i),je(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&kt(this.i,Ma,3)?.h();return t.customGesturesClassifierOptions?(je(n=e=new Ma,0,2,i=pp(t.customGesturesClassifierOptions,kt(this.i,Ma,4)?.m())),je(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&kt(this.i,Ma,4)?.h(),this.u(t)}H(t,e){return av(this),Cs(this,t,e),lv(this)}O(t,e,n){return av(this),Ps(this,t,n,e),lv(this)}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect"),Yt(t,"hand_gestures"),Yt(t,"hand_landmarks"),Yt(t,"world_hand_landmarks"),Yt(t,"handedness");var e=new us;sr(e,$T,this.l);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"HAND_GESTURES:hand_gestures"),Bt(n,"LANDMARKS:hand_landmarks"),Bt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Bt(n,"HANDEDNESS:handedness"),n.C(e),ds(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=ec(r),this.landmarks.push(tc(i));He(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{He(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ea(r),this.worldLandmarks.push(wa(i));He(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{He(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...cv(i,!1)),He(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{He(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...cv(i)),He(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function hv(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Mi.prototype.recognizeForVideo=Mi.prototype.O,Mi.prototype.recognize=Mi.prototype.H,Mi.prototype.setOptions=Mi.prototype.C,Mi.createFromModelPath=function(t,e){return Vt(Mi,t,{baseOptions:{modelAssetPath:e}})},Mi.createFromModelBuffer=function(t,e){return Vt(Mi,t,{baseOptions:{modelAssetBuffer:e}})},Mi.createFromOptions=function(t,e){return Vt(Mi,t,e)},Mi.HAND_CONNECTIONS=Em,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Mi.HAND_CONNECTIONS);var Qn=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],je(t=this.i=new am,0,1,e=new Sn),this.o=new om,je(this.i,0,3,this.o),this.l=new Z_,je(this.i,0,2,this.l),ws(this.l,3,1),qe(this.l,2,.5),qe(this.o,2,.5),qe(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"numHands"in t&&ws(this.l,3,t.numHands??1),"minHandDetectionConfidence"in t&&qe(this.l,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&qe(this.o,2,t.minHandPresenceConfidence??.5),this.u(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Cs(this,t,e),hv(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ps(this,t,n,e),hv(this)}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect"),Yt(t,"hand_landmarks"),Yt(t,"world_hand_landmarks"),Yt(t,"handedness");var e=new us;sr(e,qT,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"LANDMARKS:hand_landmarks"),Bt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Bt(n,"HANDEDNESS:handedness"),n.C(e),ds(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=ec(r),this.landmarks.push(tc(i));He(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{He(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ea(r),this.worldLandmarks.push(wa(i));He(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{He(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,o=r.push,a=[];for(let l of i){i=Fu(l);let c=[];for(let h of i.h())c.push({score:fi(h,2)??0,index:Xi(h,1)??0??-1,categoryName:ei(un(h,3))??""??"",displayName:ei(un(h,4))??""??""});a.push(c)}o.call(r,...a),He(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Qn.prototype.detectForVideo=Qn.prototype.G,Qn.prototype.detect=Qn.prototype.A,Qn.prototype.setOptions=Qn.prototype.C,Qn.createFromModelPath=function(t,e){return Vt(Qn,t,{baseOptions:{modelAssetPath:e}})},Qn.createFromModelBuffer=function(t,e){return Vt(Qn,t,{baseOptions:{modelAssetBuffer:e}})},Qn.createFromOptions=function(t,e){return Vt(Qn,t,e)},Qn.HAND_CONNECTIONS=Em,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",Qn.HAND_CONNECTIONS);var R2=fs([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function uv(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function dv(t){try{if(!t.G)return t.i;t.G(t.i)}finally{pm(t)}}function Gh(t,e){t=ec(t),e.push(tc(t))}var Pt=class extends qi{constructor(t,e){super(new Rs(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,je(t=this.l=new n2,0,1,e=new Sn),this.O=new om,je(this.l,0,2,this.O),this.ta=new YT,je(this.l,0,3,this.ta),this.o=new Bu,je(this.l,0,4,this.o),this.H=new q_,je(this.l,0,5,this.H),this.A=new e2,je(this.l,0,6,this.A),this.W=new t2,je(this.l,0,7,this.W),qe(this.o,2,.5),qe(this.o,3,.3),qe(this.H,2,.5),qe(this.A,2,.5),qe(this.A,3,.3),qe(this.W,2,.5),qe(this.O,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return kt(this.l,Sn,1)}set baseOptions(t){je(this.l,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&qe(this.o,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&qe(this.o,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&qe(this.H,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&qe(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&qe(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&qe(this.W,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&qe(this.O,2,t.minHandLandmarksConfidence??.5),this.u(t)}ra(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,uv(this),Cs(this,t,i),dv(this)}sa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,uv(this),Ps(this,t,s,e),dv(this)}v(){var t=new ji;Nn(t,"input_frames_image"),Yt(t,"pose_landmarks"),Yt(t,"pose_world_landmarks"),Yt(t,"face_landmarks"),Yt(t,"left_hand_landmarks"),Yt(t,"left_hand_world_landmarks"),Yt(t,"right_hand_landmarks"),Yt(t,"right_hand_world_landmarks");var e=new us,n=new E1;$i(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))gt(s,2,Eu(r,0,Xl));else{if(!(typeof r=="string"||r instanceof bs||Tp(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ba(s,2,yu(r,!1),vo())}})(n,this.l.h());var i=new Ni;$i(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),nu(i,8,E1,n),bn(i,"IMAGE:input_frames_image"),Bt(i,"POSE_LANDMARKS:pose_landmarks"),Bt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Bt(i,"FACE_LANDMARKS:face_landmarks"),Bt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Bt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Bt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Bt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),ds(t,i),fm(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Gh(s,this.i.poseLandmarks),He(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{He(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var o=this.i.poseWorldLandmarks;s=Ea(s),o.push(wa(s)),He(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{He(this,s)}),this.outputPoseSegmentationMasks&&(Bt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),mu(this,"pose_segmentation_mask"),this.h.ka("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[vu(this,s,!0,!this.G)],He(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],He(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Gh(s,this.i.faceLandmarks),He(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{He(this,s)}),this.outputFaceBlendshapes&&(Yt(t,"extra_blendshapes"),Bt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var o=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=Fu(s),o.push(hm(s.h()??[]))),He(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{He(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Gh(s,this.i.leftHandLandmarks),He(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{He(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var o=this.i.leftHandWorldLandmarks;s=Ea(s),o.push(wa(s)),He(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{He(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Gh(s,this.i.rightHandLandmarks),He(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{He(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var o=this.i.rightHandWorldLandmarks;s=Ea(s),o.push(wa(s)),He(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{He(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Pt.prototype.detectForVideo=Pt.prototype.sa,Pt.prototype.detect=Pt.prototype.ra,Pt.prototype.setOptions=Pt.prototype.C,Pt.createFromModelPath=function(t,e){return Vt(Pt,t,{baseOptions:{modelAssetPath:e}})},Pt.createFromModelBuffer=function(t,e){return Vt(Pt,t,{baseOptions:{modelAssetBuffer:e}})},Pt.createFromOptions=function(t,e){return Vt(Pt,t,e)},Pt.HAND_CONNECTIONS=Em,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",Pt.HAND_CONNECTIONS),Pt.POSE_CONNECTIONS=R2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",Pt.POSE_CONNECTIONS),Pt.FACE_LANDMARKS_LIPS=_m,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",Pt.FACE_LANDMARKS_LIPS),Pt.FACE_LANDMARKS_LEFT_EYE=ym,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",Pt.FACE_LANDMARKS_LEFT_EYE),Pt.FACE_LANDMARKS_LEFT_EYEBROW=xm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Pt.FACE_LANDMARKS_LEFT_EYEBROW),Pt.FACE_LANDMARKS_LEFT_IRIS=E2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",Pt.FACE_LANDMARKS_LEFT_IRIS),Pt.FACE_LANDMARKS_RIGHT_EYE=Mm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",Pt.FACE_LANDMARKS_RIGHT_EYE),Pt.FACE_LANDMARKS_RIGHT_EYEBROW=bm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Pt.FACE_LANDMARKS_RIGHT_EYEBROW),Pt.FACE_LANDMARKS_RIGHT_IRIS=w2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Pt.FACE_LANDMARKS_RIGHT_IRIS),Pt.FACE_LANDMARKS_FACE_OVAL=Sm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",Pt.FACE_LANDMARKS_FACE_OVAL),Pt.FACE_LANDMARKS_CONTOURS=T2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",Pt.FACE_LANDMARKS_CONTOURS),Pt.FACE_LANDMARKS_TESSELATION=A2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",Pt.FACE_LANDMARKS_TESSELATION);var Vi=class extends qi{constructor(t,e){super(new Rs(t,e),"input_image","norm_rect",!0),this.l={classifications:[]},je(t=this.i=new i2,0,1,e=new Sn)}D(){return"ImageClassifier"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return je(this.i,0,2,pp(t,kt(this.i,sm,2))),this.u(t)}o(t,e){return this.l={classifications:[]},Cs(this,t,e),this.l}A(t,e,n){return this.l={classifications:[]},Ps(this,t,n,e),this.l}v(){var t=new ji;Nn(t,"input_image"),Nn(t,"norm_rect"),Yt(t,"classifications");var e=new us;sr(e,jT,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),bn(n,"IMAGE:input_image"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"CLASSIFICATIONS:classifications"),n.C(e),ds(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.l=oA(UT(i)),He(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Vi.prototype.classifyForVideo=Vi.prototype.A,Vi.prototype.classify=Vi.prototype.o,Vi.prototype.setOptions=Vi.prototype.C,Vi.createFromModelPath=function(t,e){return Vt(Vi,t,{baseOptions:{modelAssetPath:e}})},Vi.createFromModelBuffer=function(t,e){return Vt(Vi,t,{baseOptions:{modelAssetBuffer:e}})},Vi.createFromOptions=function(t,e){return Vt(Vi,t,e)};var Li=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect",!0),this.i=new s2,this.embeddings={embeddings:[]},je(t=this.i,0,1,e=new Sn)}D(){return"ImageEmbedder"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){var e=this.i,n=kt(this.i,I1,2);return n=n?Gv(n):new I1,t.l2Normalize!==void 0?gt(n,1,Jh(t.l2Normalize)):"l2Normalize"in t&&gt(n,1),t.quantize!==void 0?gt(n,2,Jh(t.quantize)):"quantize"in t&&gt(n,2),je(e,0,2,n),this.u(t)}l(t,e){return Cs(this,t,e),this.embeddings}o(t,e,n){return Ps(this,t,n,e),this.embeddings}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect"),Yt(t,"embeddings_out");var e=new us;sr(e,ZT,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"EMBEDDINGS:embeddings_out"),n.C(e),ds(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=kT(i),this.embeddings=(function(r){return{embeddings:wo(r,BT,1).map(o=>{var a={headIndex:Xi(o,3)??0??-1,headName:ei(un(o,4))??""??""};if(Xv(o,1,qh))o=co(o=lp(o,OT,1,qh),1,Ii),a.floatEmbedding=o.slice();else{let l=new Uint8Array(0);a.quantizedEmbedding=lp(o,FT,2,qh)?.h()?.i()??l}return a}),timestampMs:c2(un(r,2,void 0,eu)??Vv)}})(i),He(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Li.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=O1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=O1(U1(t.quantizedEmbedding),U1(e.quantizedEmbedding))}return t},Li.prototype.embedForVideo=Li.prototype.o,Li.prototype.embed=Li.prototype.l,Li.prototype.setOptions=Li.prototype.C,Li.createFromModelPath=function(t,e){return Vt(Li,t,{baseOptions:{modelAssetPath:e}})},Li.createFromModelBuffer=function(t,e){return Vt(Li,t,{baseOptions:{modelAssetBuffer:e}})},Li.createFromOptions=function(t,e){return Vt(Li,t,e)};var Ep=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function AA(t){var e=(function(n){return wo(n,Ni,1)})(t.da()).filter(n=>(ei(un(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.o=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(kt(e[0],us,7)?.v()?.h()??new Map).forEach((n,i)=>{t.o[Number(i)]=ei(un(n,1))??""})}function fv(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function pv(t){try{let e=new Ep(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.l)return e;t.l(e)}finally{pm(t)}}Ep.prototype.close=Ep.prototype.close;var bi=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect",!1),this.o=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new o2,this.H=new KT,je(this.i,0,3,this.H),je(t=this.i,0,1,e=new Sn)}D(){return"ImageSegmenter"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?gt(this.i,2,Ks(t.displayNamesLocale)):"displayNamesLocale"in t&&gt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.u(t)}L(){AA(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.l=typeof e=="function"?e:n,fv(this),Cs(this,t,i),pv(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.l=typeof n=="function"?n:i,fv(this),Ps(this,t,s,e),pv(this)}A(){return this.o}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect");var e=new us;sr(e,QT,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect"),n.C(e),ds(t,n),fm(this,t),this.outputConfidenceMasks&&(Yt(t,"confidence_masks"),Bt(n,"CONFIDENCE_MASKS:confidence_masks"),mu(this,"confidence_masks"),this.h.la("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>vu(this,r,!0,!this.l)),He(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],He(this,i)})),this.outputCategoryMask&&(Yt(t,"category_mask"),Bt(n,"CATEGORY_MASK:category_mask"),mu(this,"category_mask"),this.h.ka("category_mask",(i,s)=>{this.categoryMask=vu(this,i,!1,!this.l),He(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,He(this,i)})),Yt(t,"quality_scores"),Bt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,He(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};bi.prototype.getLabels=bi.prototype.A,bi.prototype.segmentForVideo=bi.prototype.G,bi.prototype.segment=bi.prototype.segment,bi.prototype.setOptions=bi.prototype.C,bi.createFromModelPath=function(t,e){return Vt(bi,t,{baseOptions:{modelAssetPath:e}})},bi.createFromModelBuffer=function(t,e){return Vt(bi,t,{baseOptions:{modelAssetBuffer:e}})},bi.createFromOptions=function(t,e){return Vt(bi,t,e)};var RA={0:0,1:1,2:2,3:3};function ep(){return um()?void 0:document.createElement("canvas")}var Si=class extends gu{constructor(t,e){super(new MA(t,e)),this.o=new Ao,this.delegate="CPU",this.i=0,this.baseOptions=new Sn,this.A=this.l=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.u(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.l!==0&&(this.j._free(this.l),this.l=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=dm(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ca:r,width:o,height:a}){if(o<=0||a<=0)throw Error(`Invalid image dimensions: ${o}x${a}. Dimensions must be positive.`);if(r%(o*a)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${o*a}).`);if((r/=o*a)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ca:t.length,width:e,height:n});var s=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,s),this.l=s,!this.j._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:u,brushMode:d,point:p})=>{d=RA[d]??0,p=p.map(({x:_,y:v})=>{var m=new eA;return ba(m,1,_==null?_:sp(_),0),ba(m,2,v==null?v:sp(v),0),m});var g=new tA;return ba(g,3,Jh(u),!1),ba(g,1,er(d),0),ap(g,2,p),g});var h=new nA;return ap(h,1,c),iA(h)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,o=this.A++;try{if(this.m)if(this.delegate==="GPU"){var a=this.m;++a.h.S,a.i.set(o,performance.now())}else{var l=this.m;++l.h.P,l.i.set(o,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.m?.qa(o);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],u=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),d=new Float32Array(u);if(a=c*h,(d instanceof Uint8Array||d instanceof Float32Array)&&d.length!==a)throw Error("Unsupported channel count: "+d.length/a);return new Pn([d],!0,!1,this.h.j.canvas??void 0,this.o,c,h)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}v(){this.i!==0&&(this.m?.oa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0);var t=new uu;if(this.delegate==="GPU"){var e=new N_;Js(t,2,Qs,e)}else ws(e=new wT,1,4),Js(t,1,Qs,e);if(je(this.baseOptions,0,3,t),t=HT(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.m?.pa()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0),this.o.close(),super.close()}};Si.prototype.close=Si.prototype.close,Si.prototype.segment=Si.prototype.segment,Si.prototype.setImage=Si.prototype.G,Si.prototype.setOptions=Si.prototype.C,Si.createFromModelPath=function(t,e){return Yh(Si,ep(),t,{baseOptions:{modelAssetPath:e}})},Si.createFromModelBuffer=function(t,e){return Yh(Si,ep(),t,{baseOptions:{modelAssetBuffer:e}})},Si.createFromOptions=function(t,e){var n=e.canvas??ep();return Yh(Si,n,t,e)};var Wi=class extends qi{constructor(t,e){super(new Rs(t,e),"input_frame_gpu","norm_rect",!1),this.l={detections:[]},je(t=this.i=new a2,0,1,e=new Sn)}D(){return"ObjectDetector"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?gt(this.i,2,Ks(t.displayNamesLocale)):"displayNamesLocale"in t&&gt(this.i,2),t.maxResults!==void 0?ws(this.i,3,t.maxResults):"maxResults"in t&&gt(this.i,3),t.scoreThreshold!==void 0?qe(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&gt(this.i,4),t.categoryAllowlist!==void 0?iu(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&gt(this.i,5),t.categoryDenylist!==void 0?iu(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&gt(this.i,6),this.u(t)}o(t,e){return this.l={detections:[]},Cs(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},Ps(this,t,n,e),this.l}v(){var t=new ji;Nn(t,"input_frame_gpu"),Nn(t,"norm_rect"),Yt(t,"detections");var e=new us;sr(e,sA,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),bn(n,"IMAGE:input_frame_gpu"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"DETECTIONS:detections"),n.C(e),ds(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=V_(r),this.l.detections.push(h2(i));He(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{He(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Wi.prototype.detectForVideo=Wi.prototype.A,Wi.prototype.detect=Wi.prototype.o,Wi.prototype.setOptions=Wi.prototype.C,Wi.createFromModelPath=async function(t,e){return Vt(Wi,t,{baseOptions:{modelAssetPath:e}})},Wi.createFromModelBuffer=function(t,e){return Vt(Wi,t,{baseOptions:{modelAssetBuffer:e}})},Wi.createFromOptions=function(t,e){return Vt(Wi,t,e)};var wp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function mv(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function gv(t){try{let e=new wp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.o)return e;t.o(e)}finally{pm(t)}}wp.prototype.close=wp.prototype.close;var Ei=class extends qi{constructor(t,e){super(new Rs(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,je(t=this.i=new l2,0,1,e=new Sn),this.A=new t2,je(this.i,0,3,this.A),this.l=new e2,je(this.i,0,2,this.l),ws(this.l,4,1),qe(this.l,2,.5),qe(this.A,2,.5),qe(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return kt(this.i,Sn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"numPoses"in t&&ws(this.l,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&qe(this.l,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&qe(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.u(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.o=typeof e=="function"?e:n,mv(this),Cs(this,t,i),gv(this)}H(t,e,n,i){var s=typeof n!="function"?n:{};return this.o=typeof n=="function"?n:i,mv(this),Ps(this,t,s,e),gv(this)}v(){var t=new ji;Nn(t,"image_in"),Nn(t,"norm_rect"),Yt(t,"normalized_landmarks"),Yt(t,"world_landmarks"),Yt(t,"segmentation_masks");var e=new us;sr(e,rA,this.i);var n=new Ni;$i(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),bn(n,"IMAGE:image_in"),bn(n,"NORM_RECT:norm_rect"),Bt(n,"NORM_LANDMARKS:normalized_landmarks"),Bt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),ds(t,n),fm(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=ec(r),this.landmarks.push(tc(i));He(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],He(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=Ea(r),this.worldLandmarks.push(wa(i));He(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],He(this,i)}),this.outputSegmentationMasks&&(Bt(n,"SEGMENTATION_MASK:segmentation_masks"),mu(this,"segmentation_masks"),this.h.la("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>vu(this,r,!0,!this.o)),He(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],He(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ei.prototype.detectForVideo=Ei.prototype.H,Ei.prototype.detect=Ei.prototype.G,Ei.prototype.setOptions=Ei.prototype.C,Ei.createFromModelPath=function(t,e){return Vt(Ei,t,{baseOptions:{modelAssetPath:e}})},Ei.createFromModelBuffer=function(t,e){return Vt(Ei,t,{baseOptions:{modelAssetBuffer:e}})},Ei.createFromOptions=function(t,e){return Vt(Ei,t,e)},Ei.POSE_CONNECTIONS=R2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",Ei.POSE_CONNECTIONS);var CA="ptmaker-vision-models@1.1.0/hand_landmarker.task",PA="@mediapipe/tasks-vision@1.4.0/wasm/vision_wasm_internal.wasm",L2=["https://jsd.onmicrosoft.cn/npm/","https://gcore.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/"],LA=[...L2.map(t=>t+CA),new URL("../vendor/hand_landmarker.task",import.meta.url).href],IA=[...L2.map(t=>t+PA),new URL("../vendor/mediapipe/wasm/vision_wasm_internal.wasm",import.meta.url).href],NA=new URL("../vendor/mediapipe/wasm/vision_wasm_internal.js",import.meta.url).href,Gu={model:7819105,wasm:14754812},C2={model:"fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1",wasm:"f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3"},Hu=Gu.model+Gu.wasm;async function DA(t,e){if(!e)return;let n=globalThis.crypto&&globalThis.crypto.subtle;if(!n)return;let i=new Uint8Array(await n.digest("SHA-256",t)),s="";for(let r=0;r<i.length;r++)s+=i[r].toString(16).padStart(2,"0");if(s!==e)throw new Error("sha256-mismatch")}async function P2(t,e,n,i){let s;for(let r of t){let o=new AbortController,a=0,l=(c,h)=>{clearTimeout(a),a=setTimeout(()=>{try{o.abort(new Error(h))}catch{}},c)};try{l(6e3,"connect-timeout"),i(0,r);let c=await fetch(r,{signal:o.signal,priority:"high"});if(!c.ok)throw new Error("HTTP "+c.status);let h=0,u=[];if(c.body&&c.body.getReader){let g=c.body.getReader();for(;;){l(9e3,"transfer-timeout");let{done:_,value:v}=await g.read();if(_)break;v&&v.length&&(u.push(v),h+=v.length,i(h,r))}}else{let g=await c.arrayBuffer();u.push(new Uint8Array(g)),h=g.byteLength,i(h,r)}if(clearTimeout(a),e&&h!==e)throw new Error("bad-size "+h+"/"+e);let d=new Uint8Array(h),p=0;for(let g of u)d.set(g,p),p+=g.length;return await DA(d,n),{data:d,url:r}}catch(c){clearTimeout(a),s=c,console.warn("[gesture] asset source failed, trying fallback:",r,c&&c.message)}}throw s||new Error("no gesture asset source available")}var Vu={OPEN_PALM:"Open palm",FIST:"Fist",BACK:"Back of hand",V:"V SIGN DETECTED",PINCH:"Pinch",SWIPE:"Swipe",NONE:"No gesture",NO_HAND:"No hand"},UA=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Va=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,(t.z||0)-(e.z||0));function wm(t,e,n={}){let i=t[0],s=Math.max(.02,Va(t[0],t[9])),o=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].map(([M,y,A,I])=>{let D=Va(t[I],i)>Va(t[y],i)*1.08,L=Va(t[I],i)>Va(t[A],i)*1.035;return D&&L}),a=o.filter(Boolean).length,l=t[5].x-t[0].x,c=t[5].y-t[0].y,h=t[17].x-t[0].x,u=t[17].y-t[0].y,d=l*u-c*h,p=e==="Left"?"Right":"Left",g=p==="Right"?d>0:d<0,_=Va(t[4],t[8]),v=_<s*.42,m="NONE";return a===0?m="FIST":v&&a>=1?m="PINCH":o[0]&&o[1]&&!o[2]&&!o[3]?m=Math.abs(t[8].x-t[12].x)+Math.abs(t[8].y-t[12].y)>s*.16||a===2?"V":"NONE":a>=3||a===2&&!o[0]&&o[1]?m=g?"OPEN_PALM":"BACK":(a<=1,m="NONE"),{gesture:m,ext:o,extCount:a,pinch:v,palmFacing:g,anatomical:p,pinchDist:_,handScale:s}}var Wu=class{constructor({video:e,overlay:n,onLabel:i,onGesture:s,onStatus:r,onHand:o,onError:a,onPreload:l}={}){this.video=e,this.overlay=n,this.ctx=n?n.getContext("2d"):null,this.onLabel=i||(()=>{}),this.onGesture=s||(()=>{}),this.onStatus=r||(()=>{}),this.onHand=o||(()=>{}),this.onError=a||(()=>{}),this.onPreload=l||(()=>{}),this.stream=null,this.detector=null,this._detectorPromise=null,this.preloadState="idle",this.running=!1,this.loading=!1,this.raf=0,this.lastDetect=0,this.lastVideoTime=-1,this.stable="NO_HAND",this.displayed="NO_HAND",this.candidate="NONE",this.candidateFrames=0,this.lastSeen=0,this.handPresent=!1,this.track=[],this.lastSwipeAt=0,this.swipeLabelUntil=0,this.swipeDir=1,this.stats={frames:0,detections:0,gestures:0},this.lastResult=null,this._errCount=0,this._loop=this._loop.bind(this)}setLabel(e,n={}){this.displayed===e&&!n.force||(this.displayed=e,this.onLabel(e,n))}async _ensureDetector(){if(this.detector)return this.detector;if(this._detectorPromise)return this._detectorPromise;this._detectorPromise=(async()=>{let e={model:0,wasm:0},n=-1,i=c=>(h,u)=>{e[c]=h;let d=Math.floor(Math.min(1,(e.model+e.wasm)/Hu)*100),p=Math.max(n,d);p!==n&&(n=p,this._assetInfo={phase:"assets",percent:p,loaded:e.model+e.wasm,total:Hu,source:u},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo))},[s,r]=await Promise.all([P2(LA,Gu.model,C2.model,i("model")),P2(IA,Gu.wasm,C2.wasm,i("wasm"))]);this.assetSource={model:s.url,wasm:r.url},this._assetInfo={phase:"compile",percent:100,loaded:Hu,total:Hu},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo);let o=URL.createObjectURL(new Blob([r.data],{type:"application/wasm"})),a={wasmLoaderPath:NA,wasmBinaryPath:o},l=c=>({baseOptions:{modelAssetBuffer:s.data.slice(),delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.5});try{try{this.detector=await Qn.createFromOptions(a,l("GPU")),this.delegateUsed="GPU"}catch{this.detector=await Qn.createFromOptions(a,l("CPU")),this.delegateUsed="CPU"}}finally{try{URL.revokeObjectURL(o)}catch{}}return this.detector})();try{return await this._detectorPromise}catch(e){throw this._detectorPromise=null,e}}preload(){return this.detector?(this.preloadState!=="ready"&&(this.preloadState="ready",this.onPreload("ready")),Promise.resolve(this.detector)):this.preloadState==="loading"?this._detectorPromise||Promise.resolve(null):(this.preloadState="loading",this.onPreload("loading"),this._ensureDetector().then(()=>(this.preloadState="ready",this.onPreload("ready"),this.detector)).catch(e=>(this.preloadState="idle",this.onPreload("idle"),console.warn("[gesture] background model warm-up failed (will retry on click)",e),null)))}async start(){if(!(this.running||this.loading)){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){let e=new Error("insecure-context");this.onError(e);return}this.loading=!0,this.onStatus("loading","\u8BF7\u6C42\u6444\u50CF\u5934\u2026"),this.setLabel("NO_HAND",{force:!0});try{if(this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0,await this.video.play().catch(()=>{}),this.detector)this.onStatus("loading","\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026");else{this.onStatus("loading",this.preloadState==="loading"?"\u672C\u673A\u624B\u52BF\u6A21\u578B\u5373\u5C06\u5C31\u7EEA\uFF0C\u9A6C\u4E0A\u5F00\u542F\u2026":"\u6B63\u5728\u52A0\u8F7D\u672C\u673A\u624B\u52BF\u6A21\u578B\u2026"),this.preloadState!=="loading"&&(this.preloadState="loading",this.onPreload("loading"));try{await this._ensureDetector()}finally{this.detector?(this.preloadState="ready",this.onPreload("ready")):this.preloadState==="loading"&&(this.preloadState="idle",this.onPreload("idle"))}}this.running=!0,this.loading=!1,this.lastSeen=0,this.stable="NO_HAND",this.track=[],this.onStatus("live",""),this.raf=requestAnimationFrame(this._loop)}catch(e){this.loading=!1,this.running=!1,this._releaseStream(),this.onStatus("error",""),this.onError(e)}}}stop(){this.running=!1,this.loading=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this._releaseStream(),this.handPresent=!1,this.stable="NO_HAND",this.track=[],this._clearOverlay(),this.setLabel("NO_HAND",{force:!0}),this.onHand(!1),this.onStatus("off","")}_releaseStream(){this.stream&&(this.stream.getTracks().forEach(e=>{try{e.stop()}catch{}}),this.stream=null);try{this.video.pause()}catch{}this.video.srcObject&&(this.video.srcObject=null)}dispose(){if(this.stop(),this.detector){try{this.detector.close()}catch{}this.detector=null}}_loop(e){if(this.running&&(this.raf=requestAnimationFrame(this._loop),!(!this.video||!this.video.videoWidth)&&(this.video.currentTime===this.lastVideoTime&&e-this.lastDetect<120,!(e-this.lastDetect<30)))){this.lastDetect=e,this.stats.frames++;try{let n=this.detector.detectForVideo(this.video,e);this.lastResult=n,this.stats.detections++,this._handle(n,e)}catch(n){this._errCount++,this._errCount<3&&console.warn("[gesture] detect error",n)}}}_handle(e,n){let i=e&&e.landmarks&&e.landmarks[0];if(!i){this.handPresent&&(this.handPresent=!1,this.onHand(!1)),n-this.lastSeen>260&&(this.track=[],this.candidate="NONE",this.candidateFrames=0,this.stable!=="NO_HAND"&&(this.stable="NO_HAND",this.onLabel),n>this.swipeLabelUntil&&this.setLabel("NO_HAND")),this._clearOverlay();return}this.handPresent||(this.handPresent=!0,this.onHand(!0),this.lastSwipeAt=0,this.track=[]),this.lastSeen=n;let s=e.handedness&&e.handedness[0]&&e.handedness[0][0]&&e.handedness[0][0].categoryName||"Right",r=wm(i,s),o=i[9];for(this.track.push({t:n,x:o.x,y:o.y});this.track.length&&n-this.track[0].t>420;)this.track.shift();let a=!1;if(this.track.length>3&&n-this.lastSwipeAt>850){let c=this.track[0],h=this.track[this.track.length-1],u=h.x-c.x,d=h.y-c.y,p=(h.t-c.t)/1e3;Math.abs(u)>.18&&Math.abs(u)>Math.abs(d)*1.35&&p<.44&&(this.lastSwipeAt=n,this.swipeLabelUntil=n+700,this.swipeDir=u>0?1:-1,this.track=[],a=!0,this.onGesture("SWIPE",{dir:this.swipeDir}))}let l=r.gesture==="V"||r.gesture==="PINCH"?2:3;if(r.gesture===this.candidate?this.candidateFrames++:(this.candidate=r.gesture,this.candidateFrames=1),this.candidateFrames>=l){let c=this.candidate;if(c!==this.stable){let h=this.stable;this.stable=c,c!=="NONE"&&(this.stats.gestures++,this.onGesture(c,{prev:h,anatomical:r.anatomical,palmFacing:r.palmFacing}))}}if(n<this.swipeLabelUntil)this.displayed!=="SWIPE"?this.setLabel("SWIPE",{dir:this.swipeDir,force:!0}):this.onLabel("SWIPE",{dir:this.swipeDir,silent:!0});else{let c=this.stable;(c==="NONE"||c==="NO_HAND")&&(c=this.handPresent?"NONE":"NO_HAND"),this.displayed!==c&&this.setLabel(c,{force:!0})}this._drawOverlay(i,r.gesture,n)}_clearOverlay(){!this.ctx||!this.overlay||this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}_drawOverlay(e,n,i){let s=this.overlay,r=this.ctx;if(!r)return;let o=this.video.videoWidth||640,a=this.video.videoHeight||480;(s.width!==o||s.height!==a)&&(s.width=o,s.height=a),r.clearRect(0,0,o,a);let l=e.map(p=>({x:p.x*o,y:p.y*a})),c=n==="V"?"rgba(255,225,155,1)":n==="PINCH"?"rgba(255,214,170,1)":"rgba(150,235,255,1)";r.save(),r.lineCap="round",r.lineJoin="round",r.shadowColor="rgba(90,220,255,.75)",r.shadowBlur=10,r.strokeStyle="rgba(200,245,255,.86)",r.lineWidth=Math.max(2,o*.0042),r.beginPath();for(let[p,g]of UA)r.moveTo(l[p].x,l[p].y),r.lineTo(l[g].x,l[g].y);r.stroke(),r.shadowBlur=0;for(let p=0;p<l.length;p++){let g=[4,8,12,16,20].includes(p);r.beginPath(),r.fillStyle=g?c:"rgba(230,250,255,.9)",r.arc(l[p].x,l[p].y,g?o*.0075:o*.0048,0,Math.PI*2),r.fill()}if(n==="PINCH"){let p=(l[4].x+l[8].x)/2,g=(l[4].y+l[8].y)/2;r.beginPath(),r.strokeStyle="rgba(255,224,168,.95)",r.lineWidth=o*.008,r.arc(p,g,o*.035,0,Math.PI*2),r.stroke()}r.fillStyle="rgba(4,16,22,.55)";let h=Math.min(o*.44,178),u=Math.max(26,a*.085);r.beginPath(),r.roundRect(o-h-14,14,h,u,10),r.fill(),r.font=`${Math.max(13,Math.round(a*.043))}px "Segoe UI", "Microsoft YaHei", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=c;let d=Vu[this.displayed]||Vu.NONE;d.length>18&&(d="V SIGN DETECTED"),r.fillText(d,o-h/2-14,14+u/2+1),r.restore()}};var Xu=class{constructor({bgmElement:e=null,bgmVolume:n=.85}={}){this.ctx=null,this.master=null,this.convolver=null,this.wet=null,this.enabled=!1,this.bgm=e,this.bgmVolume=n,this.bgm&&(this.bgm.loop=!0,this.bgm.volume=n),this.volume=.34}async enable({quiet:e=!1}={}){if(this.enabled)return this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.bgm&&this.bgm.paused&&await this.bgm.play(),!0;try{if(!this.bgm)throw new Error("background music element is missing");this.ctx||this._build(),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.bgm.loop=!0,this.bgm.volume=this.bgmVolume,this.bgm.ended&&(this.bgm.currentTime=0),await this.bgm.play(),this.enabled=!0;let n=this.ctx.currentTime;return this.master.gain.cancelScheduledValues(n),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),n),this.master.gain.exponentialRampToValueAtTime(this.volume,n+.9),!0}catch(n){return e||console.warn("[sound] could not start background music",n),this.enabled=!1,this.bgm&&!this.bgm.paused&&this.bgm.pause(),!1}}disable(){if(this.enabled=!1,this.bgm&&!this.bgm.paused&&this.bgm.pause(),this.ctx&&this.master){let e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(1e-4,e+.25)}}async toggle(){return this.enabled?(this.disable(),!1):await this.enable()}_build(){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("Web Audio is unavailable");let n=new e;this.ctx=n;let i=n.createGain();i.gain.value=1e-4,i.connect(n.destination),this.master=i;let s=Math.floor(n.sampleRate*3.4),r=n.createBuffer(2,s,n.sampleRate);for(let l=0;l<2;l++){let c=r.getChannelData(l);for(let h=0;h<s;h++){let u=h/s;c[h]=(Math.random()*2-1)*Math.pow(1-u,2.8)*(1-Math.exp(-h/140))}}let o=n.createConvolver();o.buffer=r;let a=n.createGain();a.gain.value=.42,o.connect(a),a.connect(i),this.convolver=o,this.wet=a}_tone(e,n,{type:i="sine",gain:s=.08,dur:r=3,attack:o=.012,detune:a=0,wet:l=!0,pan:c=0}={}){let h=this.ctx,u=h.createOscillator();u.type=i,u.frequency.value=e,u.detune.value=a;let d=h.createGain(),p=h.createStereoPanner?h.createStereoPanner():null;d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(s,n+o),d.gain.exponentialRampToValueAtTime(1e-4,n+r),p?(p.pan.value=c,u.connect(d),d.connect(p),p.connect(this.master),l&&p.connect(this.convolver)):(u.connect(d),d.connect(this.master),l&&d.connect(this.convolver)),u.start(n),u.stop(n+r+.1)}_bell(e,n,i=.12,s=3.4,r=0){this._tone(e,n,{type:"sine",gain:i,dur:s,attack:.008,wet:!0,pan:r}),this._tone(e*2.001,n,{type:"sine",gain:i*.26,dur:s*.62,attack:.004,wet:!0,pan:r}),this._tone(e*3.012,n,{type:"sine",gain:i*.07,dur:s*.36,attack:.002,wet:!0,pan:r})}chime(e="pinch"){if(!this.enabled||!this.ctx)return;let n=this.ctx.currentTime+.03;e==="open"?[587.33,739.99,880,1174.66,1479.98].forEach((i,s)=>this._bell(i,n+s*.075,.095-s*.006,3.6,-.25+s*.12)):e==="fist"?[440,369.99,293.66,220].forEach((i,s)=>this._bell(i,n+s*.07,.065,2.2,.2-s*.1)):e==="back"?[440,587.33,739.99,880].forEach((i,s)=>this._bell(i*1.5,n+s*.055,.05,1.8,s%2?.4:-.4)):e==="v"?([880,1108.73,1318.51,1760].forEach((i,s)=>this._bell(i,n+s*.06,.08,3.8,-.2+s*.13)),this._tone(293.66,n,{type:"sine",gain:.06,dur:2.8,attack:.2,wet:!0})):e==="pinch"?(this._bell(1174.66,n,.11,3.4,.15),this._bell(1760,n+.08,.055,2.6,-.15)):e==="swipe"?(this._bell(987.77,n,.085,1.7,-.3),this._bell(1318.51,n+.075,.075,1.8,.3)):e==="memory"?[739.99,1108.73,1479.98].forEach((i,s)=>this._bell(i,n+s*.08,.075,3.8,0)):e==="star"?[1174.66,1479.98,1760,2349.32].forEach((i,s)=>this._bell(i,n+s*.045,.045,2.3,-.25+s*.16)):e==="night"&&(this._bell(587.33,n,.05,4.6,0),this._bell(739.99,n+.25,.045,4.4,.3),this._bell(880,n+.52,.04,4,-.3))}};var yt=Math.PI*2,R=(t,e)=>t+Math.random()*(e-t),It=t=>t[Math.random()*t.length|0],ar=(t,e,n)=>Math.max(e,Math.min(n,t)),kr=["#ff8bcf","#ffb7df","#ffe0ef","#ff6fae","#e2a1ff","#ffd2c2"],ps=["#76ffe6","#6edcff","#b4a7ff","#e6ffff","#8fffe9","#ffdca3"],Ls=["#ffe3a1","#ffd079","#fff0c7","#ffbd68","#ffeaba"],I2=new Map;function OA(t){let e=I2.get(t);if(!e){let n=t.replace("#","");e=[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)],I2.set(t,e)}return e}function Tn(t,e){let n=OA(t);return`rgba(${n[0]},${n[1]},${n[2]},${e.toFixed(3)})`}function N2(t){if(!t)return null;let e=t.getContext("2d");if(!e)return null;let n=1,i=1,s=1,r=1,o=0,a=0,l="aurora",c="compact",h=0,u=0,d=1,p=620,g=[],_=[],v=[],m=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function M(){s=Math.min(window.devicePixelRatio||1,2),n=window.innerWidth,i=window.innerHeight,r=Math.min(n,i),o=n*.5,a=i*.44,t.width=Math.round(n*s),t.height=Math.round(i*s),e.setTransform(s,0,0,s,0,0)}M(),window.addEventListener("resize",M);let y=()=>ar(r/780,.56,1.22),A=f=>{g.length<p&&g.push(f)},I=f=>_.push({age:0,ellipse:.76,width:2.4,alpha:.8,...f}),D=f=>f*y();function L(f){A({kind:"petal",age:0,mode:"free",g:68,drag:1.25,rot:R(0,yt),vr:R(-3.4,3.4),glow:11,alpha:.9,...f})}function X(f){A({kind:"spark",age:0,mode:"free",g:16,drag:1.1,glow:12,alpha:.95,...f})}function b(f){A({kind:"flake",age:0,mode:"free",g:28,drag:.6,rot:R(0,yt),vr:R(-1.4,1.4),glow:12,alpha:.9,...f})}function w(f){A({kind:"streak",age:0,mode:"free",g:22,drag:.9,trail:3.2,glow:14,alpha:.92,...f})}function K(f){A({kind:"heart",age:0,mode:"free",g:-8,drag:.9,rot:R(-.4,.4),vr:R(-.6,.6),glow:18,alpha:.92,...f})}function se(f){A({kind:"bokeh",age:0,mode:"sway",g:-3,drag:.1,sway:R(8,24),freq:R(1,2.2),phase:R(0,yt),glow:0,alpha:.86,...f})}function he(f){A({kind:"star",age:0,mode:"free",g:24,drag:1,rot:R(0,yt),vr:R(-4,4),glow:16,alpha:.95,...f})}function k(){let f=y();if(l==="rose"){let N=R(5,12)*f;L({x:R(-30,n+30),y:R(-40,-12),vx:R(-18,18),vy:R(26,54),g:8,drag:.05,vr:R(-1.6,1.6),sway:R(12,34),freq:R(.7,1.5),phase:R(0,yt),size:N,life:15,col:It(kr),alpha:R(.45,.82),glow:8}),Math.random()<.25&&K({x:R(n*.14,n*.86),y:R(i*.12,i*.8),vx:R(-6,6),vy:R(-15,-4),g:0,drag:.3,size:R(3,6.5)*f,life:R(2,4),col:"#ffacd9",alpha:.45,glow:8})}else if(l==="pine"){let N=R(2.3,5.2)*f;Math.random()<.7?b({x:R(-24,n+24),y:R(-32,-10),vx:R(-15,15),vy:R(20,46),g:5,drag:.02,vr:R(-1,1),sway:R(12,28),freq:R(.7,1.4),phase:R(0,yt),size:N,life:16,col:It(Ls),alpha:R(.5,.9)}):X({x:R(n*.1,n*.9),y:R(i*.18,i*.72),vx:R(-8,8),vy:R(-22,-8),g:-2,drag:.05,size:R(1.2,2.4)*f,life:R(2.4,4.6),col:It(Ls),alpha:.72})}else X({x:R(n*.05,n*.95),y:R(i*.12,i*.78),vx:R(-10,10),vy:R(-10,10),g:0,drag:.2,size:R(1,2.3)*f,life:R(1.2,2.8),col:It(ps),alpha:R(.35,.85),glow:9}),Math.random()<.14&&w({x:R(n*.15,n*.85),y:R(i*.12,i*.42),vx:R(90,190)*(Math.random()<.5?-1:1),vy:R(45,110),g:8,drag:.5,trail:4.8,size:R(1.2,2.2)*f,life:R(.7,1.3),col:It(ps),alpha:.55})}function q(f,N){let E=y();if(f==="OPEN_PALM"){for(let C=0;C<82;C++){let S=R(0,yt),F=R(70,340)*E;L({x:o+R(-10,10),y:a+R(-8,8),vx:Math.cos(S)*F,vy:Math.sin(S)*F-46*E,size:R(6.5,15)*E,life:R(1.25,2.3),col:It(kr),alpha:.92})}for(let C=0;C<22;C++){let S=R(0,yt),F=R(55,240)*E;K({x:o,y:a,vx:Math.cos(S)*F,vy:Math.sin(S)*F-30,size:R(4,9.5)*E,life:R(1.2,2.1),col:It(["#ff99d1","#ffc4e4","#ffe5c2"])})}I({x:o,y:a,r0:r*.045,r1:r*.43,life:1.25,col:"#ff8ed2",width:3.2*E,alpha:.82}),I({x:o,y:a,r0:r*.07,r1:r*.3,life:.95,col:"#ffe0aa",width:1.6*E,alpha:.62})}else if(f==="FIST"){for(let C=0;C<74;C++){let S=r*R(.27,.54),F=R(0,yt),P=C%2?1:-1;L({mode:"whirl",cx:o,cy:a,r:S,a:F,va:R(2.7,5.2)*P,vr:-S/R(.8,1.12),ellipse:.76,size:R(5,13)*E,life:R(.84,1.12),col:It(kr),shrink:!0,alpha:.94})}for(let C=0;C<16;C++){let S=r*R(.22,.42),F=R(0,yt);K({mode:"whirl",cx:o,cy:a,r:S,a:F,va:R(1.8,3.3),vr:-S/1,ellipse:.76,size:R(4,8)*E,life:1,col:"#ffc0e1",shrink:!0})}I({x:o,y:a,r0:r*.46,r1:r*.035,life:1.02,col:"#ff8ed2",width:2.6*E,alpha:.8})}else if(f==="BACK"){for(let C=0;C<90;C++){let S=r*R(.17,.47),F=R(0,yt);L({mode:"whirl",cx:o,cy:a,r:S,a:F,va:R(2.5,4.8),vr:R(.02,.085)*r,ellipse:.7,vx:0,vy:0,life:R(1.9,2.7),size:R(5,13)*E,col:It(kr),alpha:.93})}for(let C=0;C<26;C++){let S=r*R(.14,.4),F=R(0,yt);X({mode:"whirl",cx:o,cy:a,r:S,a:F,va:R(3.2,5.6),vr:R(.02,.1)*r,ellipse:.7,size:R(1.5,3.4)*E,life:R(1.6,2.5),col:It(["#ffd6ec","#ffe5b8","#ffb3db"]),alpha:.9})}I({x:o,y:a,r0:r*.2,r1:r*.5,life:1.9,col:"#ff9bd8",width:1.8*E,alpha:.36})}else if(f==="V"){let C=r*.018,S=a-r*.018;K({x:o,y:S,vx:0,vy:-16,g:-3,drag:.2,size:r*.082,life:1.9,col:"#ff7fbe",alpha:.72,glow:36});for(let F=0;F<118;F++){let P=R(0,yt),$=16*Math.pow(Math.sin(P),3),te=13*Math.cos(P)-5*Math.cos(2*P)-2*Math.cos(3*P)-Math.cos(4*P);L({x:o+$*C+R(-4,4),y:S-te*C*1.02+R(-4,4),vx:R(-18,18),vy:R(-58,-18),g:-8,drag:.9,size:R(4.6,9.5)*E,life:R(1.5,2.6),col:It(kr),alpha:.92})}for(let F=0;F<18;F++){let P=R(0,yt),$=16*Math.pow(Math.sin(P),3),te=13*Math.cos(P)-5*Math.cos(2*P)-2*Math.cos(3*P)-Math.cos(4*P);K({x:o+$*C,y:S-te*C*1.02,vx:R(-50,50),vy:R(-90,-20),size:R(4,9)*E,life:R(1.2,2.1),col:"#ffd4e8"})}I({x:o,y:S,r0:r*.05,r1:r*.39,life:1.2,col:"#ff98d3",width:2.2*E,alpha:.55})}else if(f==="PINCH"){for(let C=0;C<58;C++){let S=R(0,yt),F=r*R(.19,.32),P=r*R(.15,.25),$=o+Math.cos(S)*F,te=a+Math.sin(S)*P;L({x:$,y:te,vx:Math.cos(S)*R(35,160)*E,vy:Math.sin(S)*R(35,150)*E-24,size:R(4.6,10.5)*E,life:R(1.05,1.9),col:It(kr),alpha:.9})}for(let C=0;C<12;C++){let S=R(0,yt);K({x:o+Math.cos(S)*r*.2,y:a+Math.sin(S)*r*.15,vx:Math.cos(S)*75*E,vy:Math.sin(S)*70*E-26,size:R(4,8)*E,life:R(1,1.7),col:"#ffc1e2"})}I({x:o,y:a,r0:r*.11,r1:r*.36,life:1.05,col:"#ffb6de",width:2.2*E,alpha:.6,ellipse:.69})}else if(f==="SWIPE"){let C=N.dir<0?-1:1;for(let S=0;S<68;S++){let F=C>0?R(-n*.26,n*.05):R(n*.95,n*1.26),P=R(i*.07,i*.9);L({x:F,y:P,vx:C*R(n*.34,n*.82),vy:R(-34,25),g:38,drag:.5,size:R(5,13)*E,life:R(1.05,2.1),col:It(kr),alpha:.93})}for(let S=0;S<24;S++){let F=C>0?R(-n*.22,0):R(n,n*1.22),P=R(i*.15,i*.8);w({x:F,y:P,vx:C*R(n*.5,n*.95),vy:R(-28,20),g:10,drag:.4,trail:2.6,size:R(1.5,3.1)*E,life:R(.75,1.3),col:It(["#ffc8e5","#ffe9c9","#ff9bd4"]),alpha:.66})}}else if(f==="THEME"){for(let C=0;C<36;C++){let S=R(0,yt),F=R(35,160)*E;L({x:o,y:a,vx:Math.cos(S)*F,vy:Math.sin(S)*F-20,size:R(5,10)*E,life:R(1,1.8),col:It(kr)})}I({x:o,y:a,r0:r*.05,r1:r*.31,life:1,col:"#ff9bd6",width:2.2*E,alpha:.65})}}function ie(f,N,E,C,S){for(let F=0;F<C;F++){let P=R(0,yt),$=R(60,310)*S*Math.min(1.25,n/600);w({x:f,y:N,vx:Math.cos(P)*$,vy:Math.sin(P)*$-18,g:70,drag:1.18,trail:3.4,size:R(1,2.6)*S,life:R(.85,1.65),col:It(E),alpha:.95}),F%4===0&&X({x:f,y:N,vx:Math.cos(P)*$*.55,vy:Math.sin(P)*$*.55,g:30,drag:1,size:R(1.1,2.1)*S,life:R(.7,1.3),col:It(E)})}I({x:f,y:N,r0:r*.015,r1:r*.17,life:1,col:E[0],width:1.4*S,alpha:.52,ellipse:.88})}function ce(f,N){let E=y(),C=Math.min(1.3,Math.max(.8,n/700));if(f==="OPEN_PALM"){I({x:o,y:a,r0:r*.045,r1:r*.48,life:1.15,col:"#7dffe6",width:3.6*E,alpha:.86}),I({x:o,y:a,r0:r*.035,r1:r*.62,life:1.32,col:"#8dc8ff",width:2.4*E,alpha:.7,ellipse:.7}),I({x:o,y:a,r0:r*.08,r1:r*.76,life:1.55,col:"#c5a6ff",width:1.4*E,alpha:.5,ellipse:.64});for(let S=0;S<90;S++){let F=R(0,yt),P=R(70,370)*E*C;w({x:o,y:a,vx:Math.cos(F)*P,vy:Math.sin(F)*P,g:14,drag:1.2,trail:3.4,size:R(1,2.8)*E,life:R(.8,1.55),col:It(ps),alpha:.92})}for(let S=0;S<26;S++)X({x:o,y:a,vx:R(-60,60)*E,vy:R(-60,60)*E,g:0,drag:1.3,size:R(1,2.4)*E,life:R(.7,1.3),col:It(ps)})}else if(f==="FIST"){for(let S=0;S<78;S++){let F=r*R(.31,.6),P=R(0,yt),$=S%2?1:-1,te={mode:"whirl",cx:o,cy:a,r:F,a:P,va:R(3,6.2)*$,vr:-F/R(.78,1.1),ellipse:.77,life:R(.8,1.1),col:It(ps),alpha:.9};S%3===0?X({...te,size:R(1.4,2.8)*E}):w({...te,prevX:o+Math.cos(P)*F,prevY:a+Math.sin(P)*F*.77,size:R(1.3,2.8)*E,trail:1.5,glow:12})}I({x:o,y:a,r0:r*.52,r1:r*.03,life:1.04,col:"#9af6ff",width:2.6*E,alpha:.8,ellipse:.78})}else if(f==="BACK"){for(let S=0;S<96;S++){let F=r*R(.19,.5),P=R(0,yt),$=R(2.8,4.9),te={mode:"whirl",cx:o,cy:a,r:F,a:P,va:$,vr:R(.02,.08)*r,ellipse:.74,life:R(1.8,2.7),col:It(ps),alpha:.93,prevX:o+Math.cos(P)*F,prevY:a+Math.sin(P)*F*.74};S%5===0?X({...te,va:$*1.4,size:R(1.4,3)*E,glow:14}):w({...te,size:R(1.2,3)*E,trail:2.1,glow:14})}I({x:o,y:a,r0:r*.22,r1:r*.51,life:2.2,col:"#8deaff",width:1.5*E,alpha:.38,ellipse:.73})}else if(f==="V"){ie(o-r*.22,a-r*.06,["#7dffe5","#8ce9ff","#c9fff8","#ffffff"],44,E),ie(o+r*.22,a-r*.1,["#b7a5ff","#e2d5ff","#8fb8ff","#ffd8a8"],44,E),ie(o,a-r*.25,["#e9ffff","#98e9ff","#ffe1a8"],34,E);for(let S=0;S<28;S++)w({x:o+R(-.24,.24)*r,y:a+r*.22,vx:R(-18,18),vy:R(-145,-65)*E,g:18,drag:.4,trail:3.8,size:R(1.1,2.4)*E,life:R(.9,1.7),col:It(ps),alpha:.68})}else if(f==="PINCH"){I({x:o,y:a,r0:r*.07,r1:r*.36,life:1.05,col:"#7dffe6",width:2.8*E,alpha:.8,ellipse:.64}),I({x:o,y:a,r0:r*.05,r1:r*.47,life:1.25,col:"#b4a7ff",width:1.8*E,alpha:.6,ellipse:.6});for(let S=0;S<44;S++){let F=S%3!==0,P=F?(Math.random()<.5?0:Math.PI)+R(-.14,.14):R(0,yt),$=R(90,370)*E*C;w({x:o,y:a,vx:Math.cos(P)*$,vy:Math.sin(P)*$,g:5,drag:1.5,trail:3.8,size:R(1.1,2.6)*E,life:R(.7,1.3),col:It(ps),alpha:.9})}for(let S=0;S<22;S++)X({x:o+R(-r*.17,r*.17),y:a+R(-r*.13,r*.13),vx:R(-50,50),vy:R(-50,50),g:0,drag:1.1,size:R(1,2.3)*E,life:R(.7,1.3),col:It(ps)})}else if(f==="SWIPE"){let S=N.dir<0?-1:1;v.push({kind:"aurora",age:0,life:.78,dir:S,phase:R(0,yt)}),v.push({kind:"aurora",age:-.08,life:.72,dir:S,phase:R(0,yt),alt:!0});for(let F=0;F<38;F++){let P=S>0?R(-n*.13,n*.08):R(n*.92,n*1.13),$=R(i*.2,i*.68);w({x:P,y:$,vx:S*R(n*.38,n*.78),vy:R(-34,34),g:4,drag:.4,trail:3.2,size:R(1.1,2.7)*E,life:R(.7,1.35),col:It(ps),alpha:.86})}}else if(f==="THEME"){I({x:o,y:a,r0:r*.05,r1:r*.38,life:1.15,col:"#7dffe6",width:2.4*E,alpha:.72});for(let S=0;S<24;S++){let F=R(0,yt),P=R(40,170)*E;X({x:o,y:a,vx:Math.cos(F)*P,vy:Math.sin(F)*P,g:0,drag:1.2,size:R(1,2.4)*E,life:R(.6,1.2),col:It(ps)})}}}function le(f,N){let E=y();if(f==="OPEN_PALM"){for(let C=0;C<62;C++){let S=R(0,yt),F=R(45,260)*E;X({x:o,y:a+r*.05,vx:Math.cos(S)*F,vy:Math.sin(S)*F-24,g:14,drag:1.25,size:R(1.5,3.6)*E,life:R(1.15,2.2),col:It(Ls),alpha:.93})}for(let C=0;C<30;C++){let S=R(0,yt),F=R(35,185)*E;b({x:o,y:a+r*.04,vx:Math.cos(S)*F,vy:Math.sin(S)*F-22,g:24,drag:1,size:R(3.5,8.5)*E,life:R(1.25,2.1),col:It(Ls),alpha:.9})}for(let C=0;C<9;C++)se({x:o+R(-.1,.1)*r,y:a+R(0,.15)*r,vx:R(-12,12),vy:R(-55,-24)*E,size:R(7,16)*E,life:R(1.4,2.4),col:"#ffd58a",alpha:.48,sway:R(7,18),freq:R(.8,1.4),phase:R(0,yt)});I({x:o,y:a,r0:r*.05,r1:r*.4,life:1.2,col:"#ffd27c",width:2.6*E,alpha:.68})}else if(f==="FIST"){for(let C=0;C<70;C++){let S=C%3!==0,F={mode:"sway",x:o+R(-.32,.32)*r,y:a-R(.03,.47)*r,vx:R(-12,12),vy:R(34,116)*E,g:58,sway:R(10,28),freq:R(1.4,2.8),phase:R(0,yt),life:R(1.35,2.65),col:It(Ls),alpha:.86};S?b({...F,size:R(3,7.2)*E}):X({...F,size:R(1.2,2.8)*E})}I({x:o,y:a,r0:r*.38,r1:r*.04,life:1.35,col:"#ffd27c",width:1.8*E,alpha:.5})}else if(f==="BACK"){for(let C=0;C<92;C++){let S=r*R(.18,.47),F=R(0,yt),P={mode:"whirl",cx:o,cy:a,r:S,a:F,va:R(2.4,4.5),vr:R(.02,.085)*r,ellipse:.66,life:R(1.9,2.7),col:It(Ls),alpha:.92};C%3===0?b({...P,size:R(3,7.5)*E}):C%3===1?he({...P,size:R(4,8.5)*E}):X({...P,size:R(1.4,3)*E})}I({x:o,y:a,r0:r*.22,r1:r*.5,life:2.1,col:"#ffdb8d",width:1.7*E,alpha:.4,ellipse:.67})}else if(f==="V"){for(let C=0;C<34;C++)se({x:o+R(-.26,.26)*r,y:a+R(.02,.29)*r,vx:R(-12,12),vy:-R(24,66)*E,g:-4,size:R(10,32)*E,life:R(2.6,3.9),col:It(["#ffd58a","#ffe2a1","#ffbf70","#fff0c7"]),alpha:R(.54,.84),sway:R(10,28),freq:R(.7,1.5),phase:R(0,yt)});for(let C=0;C<42;C++)he({x:o+R(-.27,.27)*r,y:a+R(-.02,.28)*r,vx:R(-16,16),vy:-R(24,78)*E,g:-4,drag:.2,size:R(2.4,5.8)*E,life:R(1.8,3.1),col:It(Ls),alpha:.88});I({x:o,y:a+r*.06,r0:r*.05,r1:r*.37,life:1.5,col:"#ffd27c",width:1.5*E,alpha:.45,ellipse:.64})}else if(f==="PINCH"){for(let C=0;C<70;C++){let S=R(0,yt),F=r*R(.05,.3),P=r*R(.04,.24),$=o+Math.cos(S)*F,te=a+Math.sin(S)*P,ye={x:$,y:te,vx:Math.cos(S)*R(45,220)*E,vy:Math.sin(S)*R(45,220)*E-22,g:28,drag:1.1,size:R(3.2,7.2)*E,life:R(.95,1.8),col:It(Ls),alpha:.92};C%2===0?he({...ye,size:R(4.2,8.4)*E}):X({...ye,size:R(1.4,2.9)*E})}for(let C=0;C<10;C++)b({x:o+R(-.25,.25)*r,y:a+R(-.18,.18)*r,vx:R(-55,55)*E,vy:R(-70,20)*E,g:35,size:R(3,6)*E,life:R(1.2,2),col:"#ffe9b0"});I({x:o,y:a,r0:r*.11,r1:r*.34,life:1.05,col:"#ffd88c",width:2*E,alpha:.54,ellipse:.66})}else if(f==="SWIPE"){let C=N.dir<0?-1:1;v.push({kind:"pine",age:0,life:.95,dir:C,phase:R(0,yt)});for(let S=0;S<66;S++){let F=C>0?R(-n*.22,n*.04):R(n*.96,n*1.22),P=R(i*.08,i*.86),$={x:F,y:P,vx:C*R(n*.32,n*.76),vy:R(-38,18),g:18,drag:.48,size:R(2.2,5.2)*E,life:R(1.05,2),col:It(Ls),alpha:.9};S%3===0?he({...$,size:R(4,8)*E}):S%3===1?b({...$,size:R(3,6.5)*E}):X({...$,size:R(1.2,2.7)*E})}}else if(f==="THEME"){I({x:o,y:a,r0:r*.05,r1:r*.36,life:1.15,col:"#ffd27c",width:2.2*E,alpha:.65});for(let C=0;C<32;C++){let S=R(0,yt),F=R(35,160)*E;X({x:o,y:a,vx:Math.cos(S)*F,vy:Math.sin(S)*F,g:-4,drag:1.1,size:R(1.2,2.8)*E,life:R(1,1.9),col:It(Ls)})}}}function ae(f,N={}){m||(l==="rose"?q(f,N):l==="pine"?le(f,N):ce(f,N))}function ue(f,N,E){E&&(c=E),f=Math.min(Math.max(f,1e-4),.05),d=1/60/f,u+=f,m||(h-=f,h<=0&&c!=="intro"&&g.length<p-30&&(k(),c==="memory"?h=l==="aurora"?R(.25,.45):R(.16,.3):h=l==="rose"?R(.085,.14):l==="pine"?R(.09,.17):R(.11,.23)));for(let C=g.length-1;C>=0;C--){let S=g[C];S.prevX=S.x,S.prevY=S.y,S.age+=f;let F=Math.exp(-(S.drag||0)*f);S.mode==="whirl"?(S.r+=S.vr*f,S.a+=S.va*f,S.x=S.cx+Math.cos(S.a)*S.r,S.y=S.cy+Math.sin(S.a)*S.r*S.ellipse):(S.vy+=(S.g||0)*f,S.vx*=F,S.vy*=F,S.mode==="sway"?S.x+=(S.vx+Math.cos(S.age*S.freq+S.phase)*S.sway)*f:S.x+=S.vx*f,S.y+=S.vy*f),S.vr&&(S.rot=(S.rot||0)+S.vr*f),(S.age>=S.life||S.y>i+70||S.y<-110||S.x<-n*.35||S.x>n*1.35||S.mode==="whirl"&&S.r<=.3&&S.vr<0)&&g.splice(C,1)}for(let C=_.length-1;C>=0;C--){let S=_[C];S.age+=f,S.age>=S.life&&_.splice(C,1)}for(let C=v.length-1;C>=0;C--){let S=v[C];S.age+=f,S.age>=S.life&&v.splice(C,1)}}function ge(f,N,E,C,S,F,P){e.save(),e.translate(f,N),e.rotate(C||0),e.scale(E/10,E/10),e.fillStyle=S,e.globalAlpha=F,e.shadowColor=S,e.shadowBlur=P||12,e.beginPath(),e.moveTo(0,4.5),e.bezierCurveTo(-10,-3,-6.5,-9.5,0,-4.5),e.bezierCurveTo(6.5,-9.5,10,-3,0,4.5),e.closePath(),e.fill(),e.restore()}function Te(f,N,E){e.save(),e.translate(f.x,f.y),e.rotate(f.rot||0),e.scale(1,.72+.22*Math.sin((f.rot||0)*1.4)),e.fillStyle=f.col,e.globalAlpha=E,e.shadowColor=f.col,e.shadowBlur=f.glow||10,e.beginPath(),e.moveTo(0,-N),e.bezierCurveTo(N*.95,-N*.55,N*.78,N*.55,0,N),e.bezierCurveTo(-N*.78,N*.55,-N*.95,-N*.55,0,-N),e.fill(),e.globalAlpha=E*.55,e.fillStyle="#ffffff",e.beginPath(),e.ellipse(-N*.14,-N*.08,N*.2,N*.55,.24,0,yt),e.fill(),e.restore()}function J(f,N,E,C,S,F,P){e.save(),e.translate(f,N),e.rotate(C||0),e.globalAlpha=F,e.strokeStyle=S,e.fillStyle=S,e.lineWidth=Math.max(.8,E*.22),e.lineCap="round",e.shadowColor=S,e.shadowBlur=P||12;for(let $=0;$<3;$++)e.rotate(Math.PI/3),e.beginPath(),e.moveTo(0,-E),e.lineTo(0,E),e.stroke(),e.beginPath(),e.moveTo(0,-E*.58),e.lineTo(-E*.3,-E*.86),e.moveTo(0,-E*.58),e.lineTo(E*.3,-E*.86),e.stroke();e.beginPath(),e.arc(0,0,E*.19,0,yt),e.fill(),e.restore()}function de(f,N,E,C,S,F,P){e.save(),e.translate(f,N),e.rotate(C||0),e.globalAlpha=F,e.fillStyle=S,e.shadowColor=S,e.shadowBlur=P||14,e.beginPath();for(let $=0;$<8;$++){let te=$%2?E*.27:E,ye=$*Math.PI/4;e.lineTo(Math.cos(ye)*te,Math.sin(ye)*te)}e.closePath(),e.fill(),e.restore()}function Ae(){if(e.clearRect(0,0,n,i),!m){e.globalCompositeOperation="lighter";for(let f of _){let N=ar(f.age/f.life,0,1),E=1-Math.pow(1-N,2.1),C=f.r0+(f.r1-f.r0)*E,S=Math.sin(Math.min(1,N*2.8)*Math.PI/2)*Math.pow(1-N,1.25)*f.alpha;S<=.002||C<=0||(e.save(),e.strokeStyle=Tn(f.col,Math.max(0,S)),e.lineWidth=f.width*(.7+.5*(1-N)),e.shadowColor=f.col,e.shadowBlur=14,e.beginPath(),e.ellipse(f.x,f.y,C,C*f.ellipse,0,0,yt),e.stroke(),e.restore())}for(let f of v){let N=ar(f.age/f.life,0,1),E=Math.sin(Math.PI*N),C=f.dir,S=C>0?-n*.12+N*n*1.28:n*1.12-N*n*1.28,F=S-C*n*.48;if(!(E<=.01)){if(e.save(),e.globalAlpha=E,f.kind==="aurora"){let P=f.alt?["#b4a7ff","#e7d4ff"]:["#6dffe5","#78dcff","#c4b5ff"];for(let $=0;$<P.length;$++){let te=i*(.42+(f.alt?.07:0)+$*(f.alt?-.018:.017));e.strokeStyle=P[$],e.lineCap="round",e.lineWidth=(f.alt?2.2:3.2)*(1-$*.22)*y(),e.shadowColor=P[$],e.shadowBlur=f.alt?14:26,e.globalAlpha=E*(f.alt?.55:.74)*(1-$*.21),e.beginPath();for(let ye=0;ye<=28;ye++){let ne=F+(S-F)*ye/28,st=te+Math.sin(ne/n*8.4+f.phase+$*1.5+N*5)*(f.alt?16:24)*Math.sin(ye/28*Math.PI);ye===0?e.moveTo(ne,st):e.lineTo(ne,st)}e.stroke()}}else if(f.kind==="pine")for(let P=0;P<3;P++){let $=i*(.44+(P-1)*.055);e.strokeStyle=["#ffe3a1","#ffc970","#fff1cd"][P],e.lineCap="round",e.lineWidth=(P===1?5:2.4)*y(),e.shadowColor="#ffd481",e.shadowBlur=P===1?22:12,e.globalAlpha=E*(P===1?.26:.48),e.beginPath();for(let te=0;te<=30;te++){let ye=F+(S-F)*te/30,ne=$+Math.sin(ye/n*10+f.phase+P*2.1+N*4)*22*Math.sin(te/30*Math.PI);te===0?e.moveTo(ye,ne):e.lineTo(ye,ne)}e.stroke()}e.restore()}}for(let f of g){let N=f.life-f.age,E=(f.alpha==null?1:f.alpha)*Math.min(1,f.age/.08)*Math.min(1,N/.35);if(E<=.002)continue;let C=f.size||4;if(f.shrink&&(C*=Math.max(.08,1-f.age/f.life*.86)),f.kind==="petal")e.globalCompositeOperation="source-over",drawPetal(f,C*(f.shrink?1:.88+.1*Math.sin(u*2+(f.rot||0))),E);else if(f.kind==="heart")e.globalCompositeOperation="source-over",drawHeart(f.x,f.y,C,f.rot||0,f.col,E,f.glow);else if(f.kind==="spark")e.globalCompositeOperation="lighter",e.save(),e.fillStyle=f.col,e.globalAlpha=E,e.shadowColor=f.col,e.shadowBlur=f.glow||12,e.beginPath(),e.arc(f.x,f.y,C,0,yt),e.fill(),e.restore();else if(f.kind==="flake")e.globalCompositeOperation="lighter",drawFlake(f.x,f.y,C,f.rot||0,f.col,E,f.glow);else if(f.kind==="star")e.globalCompositeOperation="lighter",drawStar(f.x,f.y,C,f.rot||0,f.col,E,f.glow);else if(f.kind==="streak"){e.globalCompositeOperation="lighter";let S=f.x-(f.prevX==null?f.x-(f.vx||0)*.016:f.prevX),F=f.y-(f.prevY==null?f.y-(f.vy||0)*.016:f.prevY),P=f.x-S*(f.trail||3),$=f.y-F*(f.trail||3),te=e.createLinearGradient(P,$,f.x,f.y);te.addColorStop(0,Tn(f.col,0)),te.addColorStop(1,Tn(f.col,Math.min(1,E))),e.save(),e.globalAlpha=E,e.strokeStyle=te,e.lineWidth=C,e.lineCap="round",e.shadowColor=f.col,e.shadowBlur=f.glow||14,e.beginPath(),e.moveTo(P,$),e.lineTo(f.x,f.y),e.stroke(),e.restore()}else if(f.kind==="bokeh"){e.globalCompositeOperation="lighter";let S=.78+.22*Math.sin(u*7+(f.phase||0)),F=e.createRadialGradient(f.x,f.y,0,f.x,f.y,C);F.addColorStop(0,Tn(f.col,Math.min(1,E*.95))),F.addColorStop(.26,Tn(f.col,E*.62)),F.addColorStop(.62,Tn(f.col,E*.24)),F.addColorStop(1,Tn(f.col,0)),e.save(),e.globalAlpha=S,e.fillStyle=F,e.beginPath(),e.arc(f.x,f.y,C,0,yt),e.fill(),e.restore()}}e.globalAlpha=1,e.shadowBlur=0,e.globalCompositeOperation="source-over"}}let Ne=new Map,Ie=(f,N)=>{let E=Ne.get(f);return E||(E=N(),Ne.set(f,E)),E};function Ye(f,N){let E=document.createElement("canvas");return E.width=Math.ceil(f),E.height=Math.ceil(N),[E,E.getContext("2d")]}function Be(f){return Ie("glow|"+f,()=>{let[N,E]=Ye(96,96),C=E.createRadialGradient(48,48,0,48,48,48);return C.addColorStop(0,Tn(f,1)),C.addColorStop(.12,Tn(f,1)),C.addColorStop(.25,Tn(f,.58)),C.addColorStop(.52,Tn(f,.19)),C.addColorStop(1,Tn(f,0)),E.fillStyle=C,E.fillRect(0,0,96,96),{cv:N}})}function Ze(f,N){let E=ar(Math.round((N??10)/2)*2,6,20);return Ie("petal|"+f+"|"+E,()=>{let S=28+E*2.2+5,[F,P]=Ye(S*2+1,S*2+1),$=F.width/2;return P.save(),P.translate($,$),P.fillStyle=f,P.shadowColor=f,P.shadowBlur=E,P.beginPath(),P.moveTo(0,-28),P.bezierCurveTo(28*.95,-28*.55,28*.78,28*.55,0,28),P.bezierCurveTo(-28*.78,28*.55,-28*.95,-28*.55,0,-28),P.fill(),P.shadowColor="transparent",P.shadowBlur=0,P.globalAlpha=.55,P.fillStyle="#ffffff",P.beginPath(),P.ellipse(-28*.14,-28*.08,28*.2,28*.55,.24,0,yt),P.fill(),P.restore(),{cv:F,half:$}})}function ot(f,N){let E=ar(Math.round((N??18)/2)*2,6,44);return Ie("heart|"+f+"|"+E,()=>{let S=24+E*2.15+6,[F,P]=Ye(S*2+1,S*2+1),$=F.width/2,te=24/10;return P.save(),P.translate($,$),P.fillStyle=f,P.shadowColor=f,P.shadowBlur=E,P.beginPath(),P.moveTo(0,4.5*te),P.bezierCurveTo(-10*te,-3*te,-6.5*te,-9.5*te,0,-4.5*te),P.bezierCurveTo(6.5*te,-9.5*te,10*te,-3*te,0,4.5*te),P.closePath(),P.fill(),P.restore(),{cv:F,half:$}})}function j(f,N){let E=ar(Math.round((N??12)/2)*2,6,22);return Ie("flake|"+f+"|"+E,()=>{let S=24+E*2.2+8,[F,P]=Ye(S*2+1,S*2+1),$=F.width/2;P.save(),P.translate($,$),P.strokeStyle=f,P.fillStyle=f,P.lineWidth=Math.max(.8,24*.22),P.lineCap="round",P.shadowColor=f,P.shadowBlur=E;for(let te=0;te<3;te++)P.rotate(Math.PI/3),P.beginPath(),P.moveTo(0,-24),P.lineTo(0,24),P.stroke(),P.beginPath(),P.moveTo(0,-24*.58),P.lineTo(-24*.3,-24*.86),P.moveTo(0,-24*.58),P.lineTo(24*.3,-24*.86),P.stroke();return P.beginPath(),P.arc(0,0,24*.19,0,yt),P.fill(),P.restore(),{cv:F,half:$}})}function yn(f,N){let E=ar(Math.round((N??16)/2)*2,6,22);return Ie("star|"+f+"|"+E,()=>{let S=20+E*2.2+6,[F,P]=Ye(S*2+1,S*2+1),$=F.width/2;P.save(),P.translate($,$),P.fillStyle=f,P.shadowColor=f,P.shadowBlur=E,P.beginPath();for(let te=0;te<8;te++){let ye=te%2?5.4:20,ne=te*Math.PI/4;P.lineTo(Math.cos(ne)*ye,Math.sin(ne)*ye)}return P.closePath(),P.fill(),P.restore(),{cv:F,half:$}})}function ze(f){return Ie("bokeh|"+f,()=>{let[N,E]=Ye(128,128),C=E.createRadialGradient(64,64,0,64,64,64);return C.addColorStop(0,Tn(f,.95)),C.addColorStop(.26,Tn(f,.62)),C.addColorStop(.62,Tn(f,.24)),C.addColorStop(1,Tn(f,0)),E.fillStyle=C,E.fillRect(0,0,128,128),{cv:N}})}function Ke(f,N){let E=Math.max(8,Math.round((N??14)/2)*2);return Ie("streak|"+f+"|"+E,()=>{let F=Math.ceil(E*2.4+1.8+7),P=Math.ceil(1.8+E*4.8+12),[$,te]=Ye(48+F*2,P),ye=P/2,ne=te.createLinearGradient(F,ye,F+48,ye);return ne.addColorStop(0,Tn(f,0)),ne.addColorStop(1,Tn(f,1)),te.strokeStyle=ne,te.lineWidth=1.8,te.lineCap="round",te.shadowColor=f,te.shadowBlur=E,te.beginPath(),te.moveTo(F,ye),te.lineTo(F+48,ye),te.stroke(),{cv:$,head:F+48,cy:ye,w:$.width,h:$.height,len:48}})}function Ue(){if(e.globalAlpha=1,e.shadowBlur=0,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,i),!m){e.globalCompositeOperation="lighter";for(let f of _){let N=ar(f.age/f.life,0,1),E=1-Math.pow(1-N,2.1),C=f.r0+(f.r1-f.r0)*E,S=Math.sin(Math.min(1,N*2.8)*Math.PI/2)*Math.pow(1-N,1.25)*f.alpha;if(S<=.002||C<=0)continue;let F=f.width*(.7+.5*(1-N));e.save(),e.beginPath(),e.ellipse(f.x,f.y,C,C*f.ellipse,0,0,yt),e.lineWidth=F*5.2,e.strokeStyle=Tn(f.col,Math.max(0,S*.16)),e.stroke(),e.lineWidth=F*2.4,e.strokeStyle=Tn(f.col,Math.max(0,S*.32)),e.stroke(),e.lineWidth=F,e.strokeStyle=Tn(f.col,Math.max(0,S)),e.stroke(),e.restore()}for(let f of v){let N=ar(f.age/f.life,0,1),E=Math.sin(Math.PI*N),C=f.dir,S=C>0?-n*.12+N*n*1.28:n*1.12-N*n*1.28,F=S-C*n*.48;if(!(E<=.01)){if(e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round",f.kind==="aurora"){let P=f.alt?["#b4a7ff","#ecd7ff"]:["#6dffe5","#78dcff","#c4b5ff"];for(let $=0;$<P.length;$++){let te=i*(.42+(f.alt?.07:0)+$*(f.alt?-.018:.017)),ye=(f.alt?2.2:3.2)*(1-$*.22)*y(),ne=E*(f.alt?.55:.74)*(1-$*.21);e.strokeStyle=P[$],e.beginPath();for(let st=0;st<=28;st++){let ke=F+(S-F)*st/28,Je=te+Math.sin(ke/n*8.4+f.phase+$*1.5+N*5)*(f.alt?16:24)*Math.sin(st/28*Math.PI);st===0?e.moveTo(ke,Je):e.lineTo(ke,Je)}e.globalAlpha=ne*.14,e.lineWidth=ye*7,e.stroke(),e.globalAlpha=ne*.3,e.lineWidth=ye*3,e.stroke(),e.globalAlpha=ne,e.lineWidth=ye,e.stroke()}}else if(f.kind==="pine")for(let P=0;P<3;P++){let $=i*(.44+(P-1)*.055),te=(P===1?5:2.4)*y(),ye=E*(P===1?.26:.48);e.strokeStyle=["#ffe3a1","#ffc970","#fff1cd"][P],e.beginPath();for(let ne=0;ne<=30;ne++){let st=F+(S-F)*ne/30,ke=$+Math.sin(st/n*10+f.phase+P*2.1+N*4)*22*Math.sin(ne/30*Math.PI);ne===0?e.moveTo(st,ke):e.lineTo(st,ke)}e.globalAlpha=ye*.16,e.lineWidth=te*6,e.stroke(),e.globalAlpha=ye*.32,e.lineWidth=te*2.6,e.stroke(),e.globalAlpha=ye,e.lineWidth=te,e.stroke()}e.restore()}}for(let f of g){let N=f.life-f.age,E=(f.alpha==null?1:f.alpha)*Math.min(1,f.age/.08)*Math.min(1,N/.35);if(E<=.002)continue;let C=f.size||4;f.shrink&&(C*=Math.max(.08,1-f.age/f.life*.86));let S=f.rot||0;if(f.kind==="petal"){let F=Ze(f.col,f.glow),P=C*(f.shrink?1:.88+.1*Math.sin(u*2+S));e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=E,e.translate(f.x,f.y),e.rotate(S),e.scale(P/28,P/28*(.72+.22*Math.sin(S*1.4))),e.drawImage(F.cv,-F.half,-F.half),e.restore()}else if(f.kind==="heart"){let F=ot(f.col,f.glow);e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=E,e.translate(f.x,f.y),e.rotate(S),e.scale(C/24,C/24),e.drawImage(F.cv,-F.half,-F.half),e.restore()}else if(f.kind==="spark"){let F=Be(f.col),P=C+(f.glow==null?12:f.glow)*2.15;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=E,e.drawImage(F.cv,f.x-P,f.y-P,P*2,P*2),e.restore()}else if(f.kind==="flake"){let F=j(f.col,f.glow);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=E,e.translate(f.x,f.y),e.rotate(S),e.scale(C/24,C/24),e.drawImage(F.cv,-F.half,-F.half),e.restore()}else if(f.kind==="star"){let F=yn(f.col,f.glow);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=E,e.translate(f.x,f.y),e.rotate(S),e.scale(C/20,C/20),e.drawImage(F.cv,-F.half,-F.half),e.restore()}else if(f.kind==="streak"){let F=f.x-(f.prevX==null?f.x-(f.vx||0)*.016:f.prevX),P=f.y-(f.prevY==null?f.y-(f.vy||0)*.016:f.prevY),$=Math.hypot(F,P)*(f.trail||3)*d;if($<.05||f.col==null)continue;let te=Ke(f.col,f.glow),ye=$/te.len,ne=Math.max(.65,C/1.8);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=E,e.translate(f.x,f.y),e.rotate(Math.atan2(P,F)),e.drawImage(te.cv,-te.head*ye,-te.cy*ne,te.w*ye,te.h*ne),e.restore()}else if(f.kind==="bokeh"){let F=ze(f.col),P=.78+.22*Math.sin(u*7+(f.phase||0));e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=E*P,e.drawImage(F.cv,f.x-C,f.y-C,C*2,C*2),e.restore()}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}}function zt(f){l=f==="rose"||f==="pine"?f:"aurora"}function ct(){g.length=0,_.length=0,v.length=0,M()}window.addEventListener("resize",ct);function T(){g.length=0,_.length=0,v.length=0}return{setTheme:zt,gesture:ae,update:ue,render:Ue,clear:T,get theme(){return l},get counts(){return{particles:g.length,rings:_.length,sweeps:v.length}}}}var Tm=[{src:"/gift/assets/photos/photo-7.jpg",caption:"A walk in the snow"},{src:"/gift/assets/photos/photo-2.jpg",caption:"Christmas market"},{src:"/gift/assets/photos/photo-8.jpg",caption:"Gifts & wonder"},{src:"/gift/assets/photos/photo-3.jpg",caption:"By the fireplace"},{src:"/gift/assets/photos/photo-6.jpg",caption:"Reindeer in the pines"},{src:"/gift/assets/photos/photo-5.jpg",caption:"Christmas Eve feast"},{src:"/gift/assets/photos/photo-4.jpg",caption:"First snow wish"},{src:"/gift/assets/photos/photo-1.jpg",caption:"Winter at the cabin"}],ic={zh:`\u4EB2\u7231\u7684{name}\uFF0C
\u613F\u4F60\u5728\u8FD9\u4E2A\u5723\u8BDE\uFF0C
\u88AB\u661F\u5149\u4E0E\u6E29\u67D4\u5305\u56F4\u3002`,zhSub:"\u6240\u5FF5\u7686\u5982\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014\u3002",en:`Dear {name}, may this Christmas
wrap you in warmth and starlight.`,enSub:"May every little wish find its way home."},D2=`\u4EB2\u7231\u7684{name}\uFF0C\u5723\u8BDE\u5FEB\u4E50\uFF01
\u613F\u8FD9\u4E2A\u51AC\u5929\u7684\u6BCF\u4E00\u7247\u96EA\u82B1\uFF0C
\u90FD\u66FF\u4F60\u634E\u53BB\u4E00\u53E5\u6E29\u67D4\u7684\u795D\u798F\uFF1A
\u6240\u5FF5\u7686\u5982\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014\u3002`,U2="\u2014 {sender} \xB7 \u9001\u7ED9{name}\u7684\u661F\u613F\u5723\u8BDE",$u=Object.freeze({recipient:"\u5C0F\u6EE1",sender:"\u963F\u661F",letter:D2,sign:U2,wish:ic,theme:"aurora",photos:Tm.map(t=>({...t,isCn:!1}))});function zr(t){let e=t&&typeof t=="object"?t:{},n=(c,h,u=!1)=>{let d=typeof c=="string"?c:"";return d=u?d.replace(/\r\n?/g,`
`):d.replace(/\s+/g," "),d=d.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").trim(),d.slice(0,h)},i=n(e.recipient,18)||"\u7279\u522B\u7684\u4F60",s=n(e.sender,18)||"\u4E00\u4E2A\u60E6\u8BB0\u4F60\u7684\u4EBA",r=["rose","aurora","pine"].includes(e.theme)?e.theme:"aurora",o=e.wish&&typeof e.wish=="object"?e.wish:{},l=(Array.isArray(e.photos)?e.photos:$u.photos).slice(0,12).map((c,h)=>{let u=c&&typeof c.src=="string"?c.src:"",d=/^data:image\/(?:jpeg|png|webp);base64,/i.test(u)||/^\/(?:gift\/assets\/photos|uploads)\//.test(u)?u:Tm[h%Tm.length].src,p=n(c&&c.caption,42)||"A memory to keep";return{src:d,caption:p,isCn:/[\u3400-\u9fff]/.test(p)}});return{id:typeof e.id=="string"?e.id:"",recipient:i,sender:s,letter:n(e.letter,460,!0)||D2,sign:n(e.sign,90)||U2,wish:{zh:n(o.zh,120,!0)||ic.zh,zhSub:n(o.zhSub,72,!0)||ic.zhSub,en:n(o.en,200,!0)||ic.en,enSub:n(o.enSub,100,!0)||ic.enSub},theme:r,photos:l}}async function FA(t,e){let n=new Blob([t]).stream().pipeThrough(new e("gzip"));return new Uint8Array(await new Response(n).arrayBuffer())}function BA(t){let e=t.replace(/-/g,"+").replace(/_/g,"/"),n=atob(e+"=".repeat((4-e.length%4)%4)),i=new Uint8Array(n.length);for(let s=0;s<n.length;s++)i[s]=n.charCodeAt(s);return i}async function kA(t){if(typeof t!="string"||t.length<2||t.length>4e6)throw new Error("gift-payload-size");let e=BA(t.slice(1));if(t[0]==="1"){if(typeof DecompressionStream!="function")throw new Error("gift-compression-unsupported");e=await FA(e,DecompressionStream)}else if(t[0]!=="0")throw new Error("gift-payload-format");return JSON.parse(new TextDecoder().decode(e))}async function O2(){let e=new URLSearchParams(location.hash.replace(/^#/,"")).get("gift");if(e)return zr(await kA(e));let n=new URLSearchParams(location.search),i=n.get("gift");if(i){if(!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(i))throw new Error("gift-id-invalid");let r=n.get("v"),o=`https://${i}.deed.page/gift.json`+(r&&/^[a-z0-9-]{1,40}$/i.test(r)?`?v=${encodeURIComponent(r)}`:""),a=await fetch(o,{cache:"no-store"});if(!a.ok)throw new Error(`gift-not-found:${a.status}`);return zr(await a.json())}if(n.get("embed")==="1")try{let r=JSON.parse(sessionStorage.getItem("noel-studio-preview")||"null");if(r)return zr(r)}catch{}let s=location.pathname.match(/^\/g\/([^/]+)\/?$/);if(s){let r=await fetch(`/api/gifts/${encodeURIComponent(decodeURIComponent(s[1]))}`,{cache:"no-store"});if(!r.ok)throw new Error(`gift-not-found:${r.status}`);return zr(await r.json())}return zr($u)}function Ro(t,e){return String(t||"").replace(/\{name\}/gi,e.recipient).replace(/\{sender\}/gi,e.sender)}var zA=[{en:`Wishing you a home full of laughter,
a heart full of light,
and a night full of magic.`,subEn:"Merry Christmas, and a thousand little reasons to smile.",zh:`\u613F\u4F60\u5C4B\u4E2D\u6709\u6B22\u7B11\uFF0C\u5FC3\u4E2D\u6709\u5149\u8292\uFF0C
\u4ECA\u591C\u6709\u9B54\u6CD5\u3002`,subZh:"\u5723\u8BDE\u5FEB\u4E50\uFF0C\u613F\u4F60\u62E5\u6709\u4E00\u5343\u4E2A\u5FAE\u7B11\u7684\u7406\u7531\u3002"},{en:`May the warmth of this season
stay with you long after
the lights have faded.`,subEn:"Peace in your heart, love in your home, and light on every road ahead.",zh:`\u613F\u8FD9\u4E2A\u5B63\u8282\u7684\u6E29\u6696\uFF0C
\u5728\u706F\u706B\u6563\u53BB\u4E4B\u540E\uFF0C
\u4F9D\u7136\u4E0E\u4F60\u76F8\u968F\u3002`,subZh:"\u5FC3\u6709\u5B89\u5B81\uFF0C\u5BB6\u6709\u6E29\u6696\uFF0C\u524D\u8DEF\u6709\u5149\u3002"},{en:`Here\u2019s to snowy evenings,
golden lights, and the people
who make winter feel like home.`,subEn:"Thank you for being one of them.",zh:`\u656C\u96EA\u591C\u3001\u6696\u706F\uFF0C
\u548C\u5728\u5BD2\u51AC\u91CC\u8BA9\u4F60
\u89C9\u5F97\u50CF\u5BB6\u7684\u4EBA\u3002`,subZh:"\u8C22\u8C22\u4F60\uFF0C\u4E5F\u662F\u5176\u4E2D\u4E4B\u4E00\u3002"},{en:`May this Christmas be gentle
with your heart, and generous
with your dreams.`,subEn:"A little magic, a lot of memories.",zh:`\u613F\u8FD9\u4E2A\u5723\u8BDE\u6E29\u67D4\u4EE5\u5F85\u4F60\u7684\u5FC3\uFF0C
\u6177\u6168\u6210\u5168\u4F60\u7684\u68A6\u3002`,subZh:"\u4E00\u70B9\u9B54\u6CD5\uFF0C\u8BB8\u591A\u56DE\u5FC6\u3002"},{en:`Wishing you the quiet joy
of a candlelit room and the bright
laughter of the ones you love.`,subEn:"May your days be merry, and your nights be bright.",zh:`\u613F\u4F60\u4EAB\u6709\u70DB\u5149\u822C\u7684\u5B81\u9759\u559C\u60A6\uFF0C
\u4E5F\u62E5\u6709\u6240\u7231\u4E4B\u4EBA\u7684\u660E\u4EAE\u7B11\u58F0\u3002`,subZh:"\u613F\u4F60\u767D\u65E5\u6B22\u559C\uFF0C\u591C\u665A\u660E\u6717\u3002"},{en:`Stars above, snow below,
and peace within.
Merry Christmas to you
and all you hold dear.`,subEn:"From our little corner of the winter sky.",zh:`\u4E0A\u6709\u661F\u8FB0\uFF0C\u4E0B\u6709\u98DE\u96EA\uFF0C
\u5FC3\u4E2D\u5B89\u7136\u3002
\u613F\u4F60\u4E0E\u6240\u7231\uFF0C\u5723\u8BDE\u5FEB\u4E50\u3002`,subZh:"\u6765\u81EA\u51AC\u65E5\u5929\u7A7A\u7684\u4E00\u89D2\u3002"},{en:`May the new year find you rested, loved,
and a little closer to everything
you hope for.`,subEn:"Warm wishes from NOEL \xB7 \u661F\u613F\u5723\u8BDE.",zh:`\u613F\u65B0\u5E74\u5230\u6765\u65F6\uFF0C\u4F60\u5DF2\u4F11\u606F\u59A5\u5F53\uFF0C
\u88AB\u7231\u5305\u56F4\uFF0C
\u79BB\u6240\u671F\u76FC\u7684\u66F4\u8FD1\u4E00\u6B65\u3002`,subZh:"\u6765\u81EA NOEL \xB7 \u661F\u613F\u5723\u8BDE \u7684\u6E29\u6696\u795D\u613F\u3002"}];function Am(t){let e=t.wish;return[{en:Ro(e.en,t),subEn:Ro(e.enSub,t),zh:Ro(e.zh,t),subZh:Ro(e.zhSub,t)},...zA.map(n=>({...n}))]}function Rm(t){let e=`For ${t.recipient}`.slice(0,28);return[{title:"Warm Wishes",cls:"dark",style:{left:"4.2%",top:"17%","--r":"-8deg","--d":"0.05s"}},{title:"Cozy Moments",cls:"light",style:{right:"3.6%",top:"14%","--r":"6deg","--d":"0.18s"}},{title:"Peace & Love",cls:"dark",style:{left:"1.4%",top:"39%","--r":"-6deg","--d":"0.32s"}},{title:"Holiday Cheer",cls:"dark",style:{right:"2%",top:"37.5%","--r":"7deg","--d":"0.46s"}},{title:"Home for Christmas",cls:"dark",style:{right:"7.5%",top:"60%","--r":"-8deg","--d":"0.6s"}},{title:"Winter Stars",cls:"dark",style:{left:"16%",bottom:"11%","--r":"-7deg","--d":"0.74s"}},{title:"Season of Peace",cls:"light",style:{right:"18.5%",bottom:"8%","--r":"8deg","--d":"0.88s"}},{title:e,cls:"light",style:{left:"6.2%",bottom:"29.5%","--r":"-4deg","--d":"1.02s"}}]}function F2(t){return Ro(t.letter,t).split(/\n+/).map(e=>e.trim()).filter(Boolean).slice(0,8)}function B2(t){return`${t.recipient}\u7684\u661F\u613F\u5723\u8BDE \xB7 NOEL`}function k2(t){return`\u2728 \u6B22\u8FCE\u6765\u5230${t.recipient}\u7684\u661F\u613F\u5723\u8BDE\u591C \xB7 \u70B9\u5DE6\u4E0B\u89D2\u5F00\u542F\u624B\u52BF\uFF0C\u6216\u76F4\u63A5\u70B9\u5E95\u90E8\u7684\u6307\u5357`}var ut=t=>document.getElementById(t),Ya=(t,e,n)=>Math.max(e,Math.min(n,t)),HA=8.8,Gr="photos",G2=12,Nm=new URLSearchParams(location.search).get("embed")==="1",V2=!1,vn;try{vn=await O2()}catch(t){console.error("[NOEL] gift config failed",t),vn=zr($u),V2=!0}var $a=Am(vn),W2=Rm(vn),GA=`noel-gift-local-${Nm?"studio-preview":vn.id||"demo"}`;if(Nm)try{sessionStorage.setItem("__activeNoelEmbed","1")}catch{}var H={mode:"intro",introT:0,introStart:0,startedAt:performance.now(),turbo:!1,selected:-1,memoryIndex:0,memoryZoom:1,wishIndex:0,lang:"en",theme:"aurora",camState:"off",modalOpen:!1,welcomed:!1,wishTimer:0,toastTimer:0};function VA(){let t=ut("forest"),e="http://www.w3.org/2000/svg",n=(()=>{let o=20261225;return()=>(o=o*1664525+1013904223>>>0,o/4294967296)})();t.innerHTML="";let i=document.createElementNS(e,"defs");i.innerHTML=`
    <linearGradient id="pineFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3440" stop-opacity=".50"/><stop offset="1" stop-color="#03161f" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="pineNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06242e" stop-opacity=".92"/><stop offset="1" stop-color="#010c13" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="forestMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3e46" stop-opacity="0"/><stop offset=".55" stop-color="#0a3e46" stop-opacity=".22"/><stop offset="1" stop-color="#031017" stop-opacity=".65"/>
    </linearGradient>`,t.appendChild(i);function s(o,a,l,c,h,u,d){let p="";for(let _=0;_<h;_++){let v=(_+.3+n()*.5)/h*1980-30,m=a+n()*(l-a),M=m*c*(.8+n()*.4),y=o+n()*12;p+=`M${(v-M*.11).toFixed(1)},${y.toFixed(1)} `,p+=`L${(v-M*.3).toFixed(1)},${(y-m*.26).toFixed(1)} L${(v-M*.17).toFixed(1)},${(y-m*.28).toFixed(1)} `,p+=`L${(v-M*.44).toFixed(1)},${(y-m*.54).toFixed(1)} L${(v-M*.25).toFixed(1)},${(y-m*.56).toFixed(1)} `,p+=`L${(v-M*.58).toFixed(1)},${(y-m*.84).toFixed(1)} L${(v-M*.22).toFixed(1)},${(y-m*.79).toFixed(1)} `,p+=`L${v.toFixed(1)},${(y-m).toFixed(1)} `,p+=`L${(v+M*.22).toFixed(1)},${(y-m*.79).toFixed(1)} L${(v+M*.58).toFixed(1)},${(y-m*.84).toFixed(1)} `,p+=`L${(v+M*.25).toFixed(1)},${(y-m*.56).toFixed(1)} L${(v+M*.44).toFixed(1)},${(y-m*.54).toFixed(1)} `,p+=`L${(v+M*.17).toFixed(1)},${(y-m*.28).toFixed(1)} L${(v+M*.3).toFixed(1)},${(y-m*.26).toFixed(1)} `,p+=`L${(v+M*.11).toFixed(1)},${y.toFixed(1)} Z `}let g=document.createElementNS(e,"path");g.setAttribute("d",p),g.setAttribute("fill",u),g.setAttribute("opacity",String(d)),t.appendChild(g)}s(312,60,135,.52,52,"url(#pineFar)",.78);let r=document.createElementNS(e,"rect");r.setAttribute("x","-10"),r.setAttribute("y","270"),r.setAttribute("width","1940"),r.setAttribute("height","95"),r.setAttribute("fill","url(#forestMist)"),t.appendChild(r),s(365,110,250,.56,26,"url(#pineNear)",.95)}function Dm(){return new Promise((t,e)=>{if(!("indexedDB"in window)){e(new Error("no-idb"));return}let n=indexedDB.open(GA,1);n.onupgradeneeded=()=>{let i=n.result;i.objectStoreNames.contains(Gr)||i.createObjectStore(Gr,{keyPath:"id"})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}async function WA(){let t=await Dm();return await new Promise((e,n)=>{let i=t.transaction(Gr,"readonly"),s=i.objectStore(Gr).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>n(s.error),i.oncomplete=()=>t.close()})}async function XA(t){let e=await Dm();return await new Promise((n,i)=>{let s=e.transaction(Gr,"readwrite");s.objectStore(Gr).put(t),s.oncomplete=()=>{e.close(),n()},s.onerror=()=>{e.close(),i(s.error)}})}async function $A(){let t=await Dm();return await new Promise((e,n)=>{let i=t.transaction(Gr,"readwrite");i.objectStore(Gr).clear(),i.oncomplete=()=>{t.close(),e()},i.onerror=()=>{t.close(),n(i.error)}})}var qA=ut("scene"),YA=ut("camVideo"),Zi=ut("cameraCard"),mn=ut("camEnable"),qu=ut("camEnableLabel"),Po=ut("camStatus"),Ki=ut("handStatus"),S5=ut("camProgress"),jA=ut("camProgressFill"),lr=ut("gestureChip"),Um=ut("scriptTitle"),Om=ut("scriptTitleSpan"),Cm=ut("introWhisper"),ZA=ut("wishOverlay"),z2=ut("wishCards"),Wa=ut("wishText"),KA=ut("wishMain"),JA=ut("wishSub"),QA=ut("modeName"),e4=ut("modeSub"),t4=ut("expVal"),n4=ut("expFill"),i4=ut("memCount"),rc=ut("dock"),Pm=ut("toast"),qa=ut("helpModal"),oc=ut("fileInput"),Xa=ut("btnSound"),Fm=ut("themeSwitch");function X2(){document.title=B2(vn),ut("letterTo").textContent=vn.recipient;let t=ut("letterBody");t.innerHTML="";for(let s of F2(vn)){let r=document.createElement("p");r.textContent=s,t.appendChild(r)}ut("letterSign").textContent=Ro(vn.sign,vn);let e=ut("helpTitle");e.textContent="",e.append("\u9694\u7A7A\u70B9\u4EAE");let n=document.createElement("span");n.className="hl",n.textContent="\u4F60\u7684\u661F\u613F\u5723\u8BDE\u6811",e.append(n);let i=document.querySelector('meta[name="description"]');i&&i.setAttribute("content",`NOEL \xB7 \u661F\u613F\u5723\u8BDE \u2014 ${vn.sender} \u4E3A ${vn.recipient} \u70B9\u4EAE\u7684\u4E00\u68F5\u661F\u613F\u5723\u8BDE\u6811\u3002`)}X2();VA();function $2(){z2.innerHTML="";for(let t of W2){let e=document.createElement("div");e.className=`wc ${t.cls}`,e.textContent=t.title;for(let[n,i]of Object.entries(t.style))e.style.setProperty(n,i);z2.appendChild(e)}}$2();var we=null;try{we=t1(qA,{photos:vn.photos})}catch(t){throw console.error("[NOEL] WebGL init failed",t),_n("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6CA1\u80FD\u5F00\u542F WebGL\uFF0C\u8BF7\u6362\u7528\u6700\u65B0\u7248 Chrome / Edge \u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002",8e3),t}var Di=N2(ut("fxCanvas"));window.__NOEL__={tree:we,App:H,classifyLandmarks:wm,themeFX:Di};Hm();function s4(t){let e=zr(t||{});e.id=vn.id||"",vn=e,$a=Am(vn),W2=Rm(vn),$2(),X2(),Gm(vn.theme),H.wishIndex=Ya(H.wishIndex,0,$a.length-1),H.mode==="greeting"&&Ju(!1)}window.addEventListener("message",t=>{if(!(t.origin!==location.origin||!t.data)){if(t.data.type==="noel-studio:replay"){Vm();return}t.data.type==="noel-studio:config"&&(s4(t.data.config),window.parent!==window&&window.parent.postMessage({type:"noel-studio:applied",id:vn.id||"",mode:H.mode},location.origin))}});window.parent!==window&&window.parent.postMessage({type:"noel-studio:ready",id:vn.id||"",mode:H.mode},location.origin);function q2(){if(!window.__NOEL__)return;let t=Oh(Cl()),e=Uh(t);window.__NOEL__.device=t,window.__NOEL__.framing=e}q2();window.addEventListener("resize",q2);var Y2=document.getElementById("bgm"),en=new Xu({bgmElement:Y2,bgmVolume:.85});window.__NOEL__.sound=en;window.__NOEL__.bgm=Y2;var vi=null;try{vi=new Wu({video:YA,overlay:null,onLabel:c4,onGesture:(t,e)=>Hr(t,e),onStatus:K2,onHand:u4,onError:d4,onPreload:h4})}catch(t){console.warn("[NOEL] gesture controller unavailable",t)}vi&&(window.__NOEL__.gesture=vi);function _n(t,e=2600){Pm.textContent=t,Pm.classList.add("show"),clearTimeout(H.toastTimer),H.toastTimer=setTimeout(()=>Pm.classList.remove("show"),e)}var Bm=(()=>{let t=new Set;return(e,n,i)=>{t.has(e)||(t.add(e),_n(n,i))}})(),Co={name:"",sub:"",pct:-1};function j2(){let t="COMPACT MODE",e="";if(H.mode==="galaxy")if(H.turbo)t="TURBO SPIN",e="";else{t="GALAXY MODE";let i=we.getExpansion();i<.3?e="Energy Charge":i<.985?e="Magic Explosion":e=""}else H.mode==="memory"?t="MEMORY MODE":H.mode==="greeting"&&(t="GREETING MODE",e=H.lang==="zh"?"\u661F\u613F\u795D\u798F":"Warm Wishes");t!==Co.name&&(QA.textContent=t,Co.name=t),e!==Co.sub&&(e4.textContent=e,Co.sub=e);let n=Math.round(Ya(we.getExpansion(),0,1)*100);n!==Co.pct&&(Co.pct=n,t4.textContent=`${n}%`,n4.style.width=`${n}%`)}function wi(){if(H.mode==="galaxy")rc.innerHTML=`
      <button type="button" data-dock="gather" class="primary" title="\u63E1\u62F3\u6536\u62E2\u6210\u6811 (2)"><span class="ico">\u270A</span> Gather tree</button>
      <button type="button" data-dock="open-memory" class="ghostly" title="\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6 (5)"><span class="ico">\u25A7</span> View memory</button>
      <span class="sep"></span>
      <button type="button" data-dock="back" class="ghostly" title="\u624B\u80CC\u7FFB\u8F6C\uFF0C\u8BA9\u6781\u5149\u65CB\u96EA (3)"><span class="ico">\u{1F91A}</span> Stir the snow</button>`;else if(H.mode==="memory"){let t=we.getPhotoCount(),e=Ya(H.selected+1,1,Math.max(1,t));rc.innerHTML=`
      <button type="button" data-dock="prev" class="circle-btn" aria-label="\u4E0A\u4E00\u5F20\u8BB0\u5FC6">\u2039</button>
      <span class="counter"><span class="num">${e} / ${t}</span></span>
      <button type="button" data-dock="next" class="circle-btn" aria-label="\u4E0B\u4E00\u5F20\u8BB0\u5FC6">\u203A</button>
      <span class="sep"></span>
      <button type="button" data-dock="zoom-out" class="circle-btn" aria-label="\u7F29\u5C0F\u7167\u7247" title="\u7F29\u5C0F (\u6EDA\u8F6E)">\u2212</button>
      <button type="button" data-dock="zoom-in" class="circle-btn" aria-label="\u653E\u5927\u7167\u7247" title="\u653E\u5927 (\u6EDA\u8F6E)">\uFF0B</button>
      <span class="sep"></span>
      <button type="button" data-dock="close-memory" class="circle-btn" aria-label="\u5173\u95ED\u8BB0\u5FC6" title="\u5173\u95ED\u8BB0\u5FC6 (Esc)">\xD7</button>`}else if(H.mode==="greeting"){let t=H.lang==="en"?"\u4E2D\u6587":"EN";rc.innerHTML=`
      <span class="hint"><b>V</b> / \u6325\u624B \xB7 \u6362\u4E00\u53E5\u795D\u798F</span>
      <button type="button" data-dock="wish-prev" class="circle-btn" aria-label="\u4E0A\u4E00\u53E5\u795D\u798F">\u2039</button>
      <button type="button" data-dock="wish-next" class="circle-btn" aria-label="\u4E0B\u4E00\u53E5\u795D\u798F">\u203A</button>
      <button type="button" data-dock="lang" class="lang" title="\u5207\u6362\u663E\u793A\u8BED\u8A00">${t}</button>
      <button type="button" data-dock="exit-greeting" class="exit" title="\u63E1\u62F3\u6216\u5F20\u5F00\u624B\u638C\u9000\u51FA (Esc)">\u2715 Exit greeting</button>`}else rc.innerHTML=""}rc.addEventListener("click",t=>{let e=t.target.closest("button[data-dock]");if(!e)return;let n=e.dataset.dock;n==="gather"?km():n==="open-memory"?zm():n==="prev"?lc(-1):n==="next"?lc(1):n==="zoom-in"?Lm(.12):n==="zoom-out"?Lm(-.12):n==="close-memory"?Yu("galaxy"):n==="wish-prev"?Lo(-1):n==="wish-next"?Lo(1):n==="lang"?o4():n==="exit-greeting"?ac():n==="back"&&Z2()});function Ju(t=!1){let e=$a[H.wishIndex%$a.length];ZA.classList.toggle("zh",H.lang==="zh"),KA.textContent=H.lang==="zh"?e.zh:e.en,JA.textContent=H.lang==="zh"?e.subZh:e.subEn,Wa.classList.remove("in"),Wa.offsetWidth,clearTimeout(H.wishTimer),H.wishTimer=setTimeout(()=>Wa.classList.add("in"),t?550:120)}function r4(){H.mode==="intro"||H.mode==="greeting"||(H.turbo=!1,we&&(we.state.turbo=!1),H.selected=-1,H.mode="greeting",we.setSelected(-1),we.setMode("greeting"),document.body.dataset.mode="greeting",Ju(!0),wi(),we.pulse(.3),en.chime("v"),Bm("greeting","\u{1F48C} \u795D\u798F\u6A21\u5F0F \xB7 \u518D\u6BD4\u4E00\u6B21 V\u3001\u6325\u6325\u624B\uFF0C\u6216\u70B9 \u2039 \u203A \u6362\u4E00\u53E5\u795D\u798F",3200))}function ac(){H.mode==="greeting"&&(H.mode="compact",document.body.dataset.mode="compact",Wa.classList.remove("in"),clearTimeout(H.wishTimer),we.setMode("compact"),wi(),en.chime("fist"))}function Lo(t=1){H.mode==="greeting"&&(H.wishIndex=(H.wishIndex+t+$a.length)%$a.length,Ju(!1),en.chime("swipe"))}function o4(){H.lang=H.lang==="en"?"zh":"en",Ju(!1),wi(),en.chime("pinch")}function a4(){H.mode==="compact"&&(H.turbo=!1,we.state.turbo=!1,H.mode="galaxy",document.body.dataset.mode="galaxy",we.setMode("galaxy"),we.pulse(.25),wi(),en.chime("open"),Bm("galaxy","\u2728 \u661F\u6CB3\u76DB\u653E \xB7 \u63E1\u62F3\u6536\u62E2\u6210\u6811\uFF0C\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",3e3))}function km(){if(H.mode==="greeting"){ac();return}if(H.mode==="compact"){we.pulse(.2);return}H.mode==="memory"&&(we.setSelected(-1),H.selected=-1,H.memoryZoom=1,we.state.memoryZoom=1),H.turbo=!1,we.state.turbo=!1,H.mode="compact",document.body.dataset.mode="compact",we.setMode("compact"),wi(),we.pulse(.3),en.chime("fist")}function Z2(){H.mode==="intro"||H.mode==="greeting"||H.mode==="memory"||(H.mode==="compact"&&(H.mode="galaxy",document.body.dataset.mode="galaxy",we.setMode("galaxy")),H.turbo=!0,we.state.turbo=!0,wi(),we.pulse(.45),en.chime("back"),Bm("turbo","\u2744 \u624B\u80CC\u7FFB\u8F6C \xB7 \u6781\u5149\u65CB\u96EA Turbo Spin\uFF0C\u518D\u5F20\u5F00\u624B\u638C\u5C31\u80FD\u505C\u4E0B",3e3))}function zm(t){if(H.mode==="intro")return;let e=we.getPhotoCount();if(!e){_n("\u8FD8\u6CA1\u6709\u8BB0\u5FC6\u7167\u7247 \u2014 \u70B9\u53F3\u4E0B\u89D2 Upload photos \u6302\u4E0A\u4F60\u7684\u7B2C\u4E00\u5F20\u7167\u7247\u5427");return}H.mode==="greeting"&&(H.mode="compact",document.body.dataset.mode="compact",Wa.classList.remove("in"),clearTimeout(H.wishTimer),we.setMode("compact"));let n=typeof t=="number"?t:H.memoryIndex%e;n=(n%e+e)%e,H.selected=n,H.mode="memory",H.turbo=!1,we.state.turbo=!1,H.memoryZoom=1,we.state.memoryZoom=1,document.body.dataset.mode="memory",we.setMode("memory"),we.setSelected(n),H.memoryIndex=(n+1)%e,we.pulse(.28),wi(),en.chime("memory")}function Yu(t="galaxy"){H.mode==="memory"&&(we.setSelected(-1),H.selected=-1,H.memoryZoom=1,we.state.memoryZoom=1,H.mode=t,document.body.dataset.mode=t,we.setMode(t),wi(),en.chime("swipe"))}function lc(t=1){if(H.mode!=="memory")return;let e=we.getPhotoCount();if(!e)return;let n=((H.selected+t)%e+e)%e;H.selected=n,H.memoryZoom=1,we.state.memoryZoom=1,we.setSelected(n),H.memoryIndex=(n+1)%e,we.pulse(.22),wi(),en.chime("swipe")}function Lm(t){H.mode==="memory"&&(H.memoryZoom=Ya((H.memoryZoom||1)+t,.72,1.45),we.state.memoryZoom=H.memoryZoom)}function l4(t=1){H.mode==="intro"||H.modalOpen||(H.mode==="greeting"?Lo(t):H.mode==="memory"?lc(t):(H.mode==="compact"||H.mode==="galaxy")&&zm())}var Im={};function Hr(t,e={}){if(H.mode==="intro"||H.modalOpen)return;let n=performance.now(),i={OPEN_PALM:520,FIST:520,BACK:620,V:620,PINCH:520,SWIPE:420}[t]??450;n-(Im[t]||0)<i||(Im[t]=n,t==="OPEN_PALM"?H.mode==="compact"?a4():H.mode==="memory"?Yu("galaxy"):H.mode==="greeting"?ac():H.mode==="galaxy"&&(H.turbo?(H.turbo=!1,we.state.turbo=!1,we.pulse(.2),wi()):we.pulse(.18)):t==="FIST"?H.mode==="greeting"?ac():H.mode==="memory"?(we.setSelected(-1),H.selected=-1,H.memoryZoom=1,we.state.memoryZoom=1,H.mode="compact",document.body.dataset.mode="compact",we.setMode("compact"),wi(),we.pulse(.3),en.chime("fist")):km():t==="BACK"?Z2():t==="V"?H.mode==="greeting"?Lo(1):r4():t==="PINCH"?H.mode==="greeting"?Lo(1):H.mode==="memory"?Yu("galaxy"):zm():t==="SWIPE"&&l4(e.dir||1),Di&&Di.gesture(t,{dir:e.dir||1}),we&&we.playThemeGesture&&we.playThemeGesture(t,{dir:e.dir||1}))}function c4(t,e={}){if(!lr)return;let n=Vu[t]||"No gesture";t==="SWIPE"&&e.dir&&(n=e.dir>0?"Swipe \u2192":"\u2190 Swipe"),lr.textContent!==n&&(lr.textContent=n);let i=!["NO_HAND","NONE"].includes(t);lr.classList.toggle("hot",i),lr.classList.toggle("vdetect",t==="V")}function K2(t,e=""){if(H.camState=t,t==="loading")Zi.classList.remove("is-live"),Zi.classList.add("is-loading"),H.preloadInfo||Zi.classList.remove("is-warming"),Po.textContent=e||"\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",Ki.textContent=e.includes("\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F")?"\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026":e.includes("\u6A21\u578B")?"\u6A21\u578B\u52A0\u8F7D\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026":"\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u6444\u50CF\u5934",mn.disabled=!0,qu.textContent="\u6B63\u5728\u5F00\u542F\u2026",mn.title="\u6B63\u5728\u5F00\u542F\u672C\u673A\u624B\u52BF\u8BC6\u522B\u2026",mn.setAttribute("aria-pressed","false"),mn.classList.remove("is-ready");else if(t==="live")Zi.classList.add("is-live"),Zi.classList.remove("is-loading"),Zi.classList.remove("is-warming"),H.preloadInfo=null,Po.textContent="\u753B\u9762\u4E0D\u663E\u793A \xB7 \u672C\u673A\u8BC6\u522B\u4E2D",Ki.textContent="\u5DF2\u53EF\u624B\u52BF\u64CD\u4F5C \xB7 \u4E3E\u624B\u8BD5\u8BD5",mn.disabled=!1,qu.textContent="\u624B\u52BF\u5DF2\u5F00\u542F",mn.querySelector(".cam-enable-ico").textContent="\u2713",mn.title="\u624B\u52BF\u63A7\u5236\u8FDB\u884C\u4E2D \xB7 \u70B9\u51FB\u53EF\u5173\u95ED\u6444\u50CF\u5934",mn.setAttribute("aria-pressed","true"),mn.classList.remove("is-ready"),_n("\u2728 \u624B\u52BF\u5DF2\u5F00\u542F\uFF0C\u73B0\u5728\u53EF\u4EE5\u9694\u7A7A\u63A7\u6811\u4E86",3200);else if(t==="off"){Zi.classList.remove("is-live","is-loading"),H.preloadInfo||Zi.classList.remove("is-warming"),Po.textContent="\u624B\u52BF\u672A\u5F00\u542F";let n=!!(vi&&vi.preloadState==="ready");Ki.textContent=n?"\u6A21\u578B\u5DF2\u5C31\u7EEA \xB7 \u70B9\u6309\u94AE\u5F00\u542F \u26A1":"\u5F00\u542F\u540E\u5373\u53EF\u624B\u52BF\u63A7\u6811",mn.disabled=!1,qu.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",mn.querySelector(".cam-enable-ico").textContent="\u270B",mn.title="\u5F00\u542F\u672C\u673A\u624B\u52BF\u8BC6\u522B\uFF08\u753B\u9762\u4E0D\u4F1A\u663E\u793A\uFF0C\u4E5F\u4E0D\u4F1A\u4E0A\u4F20\uFF09",mn.setAttribute("aria-pressed","false"),mn.classList.toggle("is-ready",n),lr.classList.remove("hot","vdetect"),lr.textContent="No gesture"}else t==="error"&&(Zi.classList.remove("is-live","is-loading"),Zi.classList.remove("is-warming"),H.preloadInfo=null,Po.textContent="\u624B\u52BF\u672A\u5F00\u542F",mn.disabled=!1,qu.textContent="\u91CD\u65B0\u5C1D\u8BD5",mn.querySelector(".cam-enable-ico").textContent="\u21BB",mn.title="\u91CD\u65B0\u5C1D\u8BD5\u5F00\u542F\u672C\u673A\u624B\u52BF\u8BC6\u522B",mn.setAttribute("aria-pressed","false"))}function h4(t,e){if(t==="loading"){let n=e&&typeof e.percent=="number"?e.percent:0,i=e&&e.phase==="compile";H.preloadInfo=e||{},Zi.classList.add("is-warming"),jA.style.width=Math.max(4,Math.min(100,n))+"%",H.camState==="off"?(Ki.textContent=i?"\u6A21\u578B\u5DF2\u4E0B\u5B8C \xB7 \u5F15\u64CE\u521D\u59CB\u5316\u4E2D\u2026":`\u672C\u673A\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,mn.classList.remove("is-ready")):H.camState==="loading"&&(i?(Po.textContent="\u6A21\u578B\u5DF2\u4E0B\u5B8C",Ki.textContent="\u6B63\u5728\u7F16\u8BD1\u672C\u673A\u63A8\u7406\u5F15\u64CE\u2026"):n>0&&(Po.textContent=`\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,Ki.textContent="\u6B63\u5728\u5E76\u884C\u4E0B\u8F7D\u672C\u673A\u6A21\u578B\u2026"));return}if(H.preloadInfo=null,Zi.classList.remove("is-warming"),H.camState==="loading"&&t==="ready"){Po.textContent="\u6A21\u578B\u5DF2\u5C31\u7EEA",Ki.textContent="\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026";return}H.camState==="off"&&(t==="ready"?(Ki.textContent="\u6A21\u578B\u5DF2\u5C31\u7EEA \xB7 \u70B9\u6309\u94AE\u5F00\u542F \u26A1",mn.classList.add("is-ready")):t==="idle"?(Ki.textContent="\u624B\u52BF\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",mn.classList.remove("is-ready")):(Ki.textContent="\u5F00\u542F\u540E\u5373\u53EF\u624B\u52BF\u63A7\u6811",mn.classList.remove("is-ready")))}function u4(t){H.camState==="live"&&(Ki.textContent=t?"\u5DF2\u8BC6\u522B\u5230\u4F60\u7684\u624B \u270B":"\u5DF2\u53EF\u624B\u52BF\u64CD\u4F5C \xB7 \u4E3E\u624B\u8BD5\u8BD5")}function d4(t){console.warn("[NOEL] camera error",t);let e="\u6444\u50CF\u5934\u6216\u624B\u52BF\u6A21\u578B\u542F\u52A8\u5931\u8D25\uFF0C\u70B9\u6309\u94AE\u91CD\u8BD5",n=t&&(t.name||t.message||"");n==="insecure-context"||n==="NotSupportedError"?e="\u8BF7\u4F7F\u7528 http://localhost \u6216 https \u6253\u5F00\u672C\u9875":n==="NotAllowedError"||n==="PermissionDeniedError"||n==="SecurityError"?e="\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u53EF\u5728\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\u540E\u91CD\u8BD5":n==="NotFoundError"||n==="DevicesNotFoundError"||n==="OverconstrainedError"?e="\u6CA1\u6709\u68C0\u6D4B\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934":(n==="NotReadableError"||n==="TrackStartError"||n==="AbortError")&&(e="\u6444\u50CF\u5934\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\uFF0C\u5173\u6389\u5B83\u518D\u91CD\u8BD5"),K2("error"),Ki.textContent=e,lr.classList.remove("hot","vdetect"),lr.textContent="Off",_n(`\u{1F4F7} ${e}`,4200)}async function J2(){if(!vi){_n("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u52A0\u8F7D\u624B\u52BF\u6A21\u5757",3e3);return}H.camState==="live"||H.camState==="loading"?vi.stop():await vi.start()}function f4(t){return new Promise((e,n)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>n(new Error("image-decode")),i.src=t})}function p4(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(i.error),i.readAsDataURL(t)})}async function m4(t,e=1200){let n=await f4(t),i=Math.min(1,e/Math.max(n.naturalWidth||n.width,n.naturalHeight||n.height)),s=Math.max(1,Math.round((n.naturalWidth||n.width)*i)),r=Math.max(1,Math.round((n.naturalHeight||n.height)*i)),o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d");return a.fillStyle="#0b1a22",a.fillRect(0,0,s,r),a.drawImage(n,0,0,s,r),o.toDataURL("image/jpeg",.86)}function Hm(){let t=we.getPhotoCount();i4.textContent=String(t),H.mode==="memory"&&(H.selected>=t&&(H.selected=t-1),H.selected>=0&&we.setSelected(H.selected),wi())}async function Q2(t){let e=Array.from(t||[]).filter(o=>o.type&&o.type.startsWith("image/")||/\.(jpe?g|png|webp|gif|bmp)$/i.test(o.name||""));if(!e.length){_n("\u8BF7\u9009\u62E9 JPG / PNG / WebP \u56FE\u7247\u6587\u4EF6");return}let n=Math.max(0,G2-we.getPhotoCount());if(n===0){_n("\u5DF2\u7ECF\u6302\u6EE1 12 \u5F20\u7167\u7247\u5566\uFF0C\u5148\u79FB\u9664\u4E00\u5F20\u518D\u6DFB\u52A0\u5427"),oc.value="";return}let i=e.slice(0,n),s=e.length-i.length,r=0;_n(`\u6B63\u5728\u628A ${i.length} \u5F20\u7167\u7247\u6302\u4E0A\u5723\u8BDE\u6811\u2026`,2200);for(let o of i)try{if(o.size>25*1024*1024){_n(`\u300C${o.name}\u300D\u5927\u4E8E 25MB\uFF0C\u5DF2\u8DF3\u8FC7`);continue}let a=await p4(o),l=await m4(a),c=(o.name||"My memory").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim().slice(0,28)||"My memory",h=/[\u3400-\u9fff]/.test(c);we.addPhoto({src:l,caption:c,cn:c,isCn:h}),r++;let u={id:`u_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,src:l,caption:c,isCn:h,createdAt:Date.now()};try{await XA(u)}catch(d){console.warn("[NOEL] could not persist photo",d)}Hm()}catch(a){console.warn("[NOEL] upload failed for",o&&o.name,a),_n(`\u300C${o&&o.name?o.name:"\u56FE\u7247"}\u300D\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u8DF3\u8FC7`,3e3)}oc.value="",r>0&&(we.pulse(.4),_n(`\u2728 \u5DF2\u6302\u4E0A ${r} \u5F20\u65B0\u8BB0\u5FC6\uFF0C\u73B0\u5728\u5171\u6709 ${we.getPhotoCount()} \u5F20 \u2728${s?"\uFF08\u5DF2\u8FBE 12 \u5F20\u4E0A\u9650\uFF09":"\uFF08\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF09"}`,3600),en.chime("star"))}async function g4(){try{let t=await WA();if(!t||!t.length)return;t.sort((n,i)=>(n.createdAt||0)-(i.createdAt||0));let e=0;for(let n of t){if(we.getPhotoCount()>=G2)break;try{we.addPhoto({src:n.src,caption:n.caption||"My memory",cn:n.caption||"",isCn:!!n.isCn}),e++}catch(i){console.warn("[NOEL] restore failed",i)}}Hm(),e&&setTimeout(()=>_n(`\u5DF2\u4ECE\u672C\u673A\u6062\u590D\u4F60\u4E0A\u4F20\u7684 ${e} \u5F20\u7167\u7247 \u2728`,2800),600)}catch(t){console.warn("[NOEL] idb load skipped",t)}}function v4(t){let e=(1-Ya(t,0,1))*100;Om.style.clipPath=`inset(-30% ${e.toFixed(2)}% -30% 0)`,Um.classList.toggle("visible",!0)}function _4(t){let e=Ya((t-5.65)/1.85,0,1),n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;v4(n);let i=t<1.55?"\u2726 \u661F\u5149\u8E2E\u811A\uFF0C\u5728\u51AC\u591C\u8F7B\u8F7B\u4E00\u8DC3":t<3.95?"\u6BCF\u4E00\u6B21\u843D\u4E0B\uFF0C\u90FD\u6E85\u8D77\u4E00\u5708\u661F\u8F89":"\u4E07\u70B9\u661F\u5C51\u5FAA\u5149\u800C\u6765\uFF0C\u51DD\u6210\u5723\u8BDE\u6811";Cm.textContent!==i&&(Cm.textContent=i),Cm.classList.toggle("show",t>.45&&t<6.15)}function ey(){H.mode="intro",H.introT=0,H.introStart=performance.now(),H.turbo=!1,we.state.turbo=!1,H.selected=-1,H.memoryIndex=0,H.memoryZoom=1,we.state.memoryZoom=1,H.wishIndex=0,H.lang="en",clearTimeout(H.wishTimer),document.body.dataset.mode="intro",document.body.classList.remove("intro-done"),we.setTheme(H.theme),we.resetIntro(),Di&&Di.clear(),we.state.memoryZoom=1,Wa.classList.remove("in"),Om.style.clipPath="inset(-30% 100% -30% 0)",Um.classList.remove("visible"),Co={name:"",sub:"",pct:-1},wi()}function ju(t=!1){H.mode==="intro"&&(H.mode="compact",H.introT=0,document.body.dataset.mode="compact",document.body.classList.add("intro-done"),we.setIntroTime(null),we.skipIntro(),we.setMode("compact"),Um.classList.add("visible"),Om.style.clipPath="inset(-30% 0% -30% 0)",wi(),j2(),H.welcomed||(H.welcomed=!0,setTimeout(()=>{H.mode==="compact"&&Xa.getAttribute("aria-pressed")!=="true"&&_n(k2(vn),4200)},1300)),en.chime("star"))}function Gm(t){H.theme=t==="rose"||t==="pine"?t:"aurora",document.documentElement.dataset.theme=H.theme,we.setTheme(H.theme),Di&&Di.setTheme(H.theme),Fm.querySelectorAll("button").forEach(n=>n.classList.toggle("active",n.dataset.theme===H.theme));let e={rose:{open:"\u73AB\u7470\u76DB\u653E",fist:"\u82B1\u82DE\u6536\u62E2",back:"\u82B1\u74E3\u65CB\u821E",v:"\u5FC3\u613F\u6210\u5FC3",pinch:"\u82B1\u74E3\u8D3A\u5361",swipe:"\u82B1\u74E3\u968F\u98CE"},aurora:{open:"\u661F\u6CB3\u76DB\u653E",fist:"\u6536\u62E2\u6210\u6811",back:"\u6781\u5149\u65CB\u96EA",v:"\u6253\u5F00 / \u5207\u6362\u795D\u798F",pinch:"\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",swipe:"\u5207\u6362\u4E00\u5F20\u7167\u7247"},pine:{open:"\u677E\u679D\u91D1\u7EFD",fist:"\u843D\u96EA\u5F52\u6839",back:"\u91D1\u94C3\u65CB\u821E",v:"\u70DB\u613F\u5347\u7A7A",pinch:"\u661F\u5C51\u793C\u7269",swipe:"\u6D41\u91D1\u96EA\u66B4"}};document.querySelectorAll(".guide-item").forEach(n=>{let i=n.querySelector(".g-text small"),s=e[H.theme][n.dataset.act];i&&s&&i.textContent!==s&&(i.textContent=s)});try{localStorage.setItem("noel-theme",H.theme)}catch{}}Fm.addEventListener("click",t=>{let e=t.target.closest("button[data-theme]");if(!e||e.dataset.theme===H.theme)return;Gm(e.dataset.theme),_n({rose:"\u{1F339} \u73AB\u7470\u661F\u6CB3 \xB7 \u82B1\u74E3\u4E0E\u7C89\u6A31\u661F\u6CB3\u5DF2\u6362\u4E0A",pine:"\u{1F31F} \u677E\u96EA\u938F\u91D1 \xB7 \u5B9E\u4F53\u677E\u6811\u62AB\u4E0A\u6696\u91D1\u706F\u706B\u4E0E\u661F\u96EA",aurora:"\u2744 \u6781\u5149\u70DF\u82B1 \xB7 \u5DF2\u6362\u56DE\u51B0\u84DD\u6781\u5149\u4E0E\u7130\u706B"}[H.theme],2200),Di&&Di.gesture("THEME",{dir:1}),we&&we.playThemeGesture&&we.playThemeGesture("THEME",{dir:1}),en.chime("swipe")});var Io=!1,Zu=!1,sc=null,ty=["pointerdown","touchstart","keydown"];function cc(t){Xa.setAttribute("aria-pressed",t?"true":"false"),Xa.textContent=t?"\u266A \u97F3\u4E50\u5F00":Io?"\u266A \u8F7B\u89E6\u5F00\u542F":"\u266A \u97F3\u4E50",Xa.title=t?"\u6682\u505C\u80CC\u666F\u97F3\u4E50 (S)":Io?"\u8F7B\u89E6\u5C4F\u5E55\u4EFB\u610F\u5904\uFF0CBGM \u4F1A\u81EA\u52A8\u54CD\u8D77\uFF1B\u4E5F\u53EF\u70B9\u6B64\u5F00\u5173 (S)":"\u64AD\u653E / \u6682\u505C\u80CC\u666F\u97F3\u4E50 (S)"}function ny(){if(Zu){Zu=!1;for(let t of ty)window.removeEventListener(t,iy,!0)}}function iy(t){t.type==="keydown"&&String(t.key).toLowerCase()==="s"||t.type!=="keydown"&&t.target&&t.target.closest&&t.target.closest("#btnSound")||Ku()}function sy(){if(!Zu){Zu=!0;for(let t of ty)window.addEventListener(t,iy,{capture:!0,passive:t!=="keydown"})}}async function Ku(){return en.enabled&&en.bgm&&!en.bgm.paused?!0:sc||(sc=(async()=>{try{let t=await en.enable({quiet:!0});return t&&(Io=!1,ny(),cc(!0),en.chime("night"),_n("BGM\u5DF2\u5F00\u542F")),t}finally{sc=null}})(),sc)}cc(!1);Xa.addEventListener("click",async()=>{if(ny(),Io=!1,en.enabled){en.disable(),cc(!1),_n("BGM\u5DF2\u6682\u505C");return}let t=await Ku();t||(t=await Ku()),t||(Io=!0,cc(!1),sy())});async function y4(){await Ku()||(Io=!0,cc(!1),sy(),setTimeout(()=>{Io&&!en.enabled&&_n("\u8F7B\u89E6\u5C4F\u5E55\uFF0C\u8BA9 BGM \u54CD\u8D77",3600)},700))}ut("btnReplay").addEventListener("click",()=>{Vm()});ut("btnHelp").addEventListener("click",ry);ut("helpClose").addEventListener("click",Qu);qa.addEventListener("click",t=>{t.target===qa&&Qu()});var hc=document.createElement("button");hc.type="button";hc.textContent="\u6062\u590D\u8FD9\u4EFD\u793C\u7269\u7684\u7167\u7247";hc.style.cssText="margin-left:14px;padding:4px 10px;border-radius:999px;border:1px solid rgba(246,216,150,.3);background:rgba(246,216,150,.08);color:#f6d896;font-size:10.5px;cursor:pointer;";hc.addEventListener("click",async()=>{try{await $A(),_n("\u5DF2\u6E05\u9664\u672C\u673A\u6DFB\u52A0\u7684\u7167\u7247\uFF0C\u6B63\u5728\u6062\u590D\u8FD9\u4EFD\u793C\u7269\u7684\u7167\u7247\u2026"),setTimeout(()=>location.reload(),1100)}catch{_n("\u6E05\u9664\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u672C\u5730\u5B58\u50A8")}});document.querySelector(".modal-foot").appendChild(hc);function ry(){H.modalOpen=!0,qa.classList.add("open"),qa.setAttribute("aria-hidden","false"),setTimeout(()=>{try{ut("helpClose").focus()}catch{}},60)}function Qu(){H.modalOpen=!1,qa.classList.remove("open"),qa.setAttribute("aria-hidden","true");try{ut("btnHelp").focus({preventScroll:!0})}catch{}}function Vm(){H.modalOpen&&Qu(),ey(),H.camState==="live"||H.camState,en.chime("night"),H.welcomed=!0}async function oy(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{_n("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6682\u65F6\u4E0D\u652F\u6301\u5168\u5C4F")}}ut("btnFull").addEventListener("click",oy);document.addEventListener("fullscreenchange",()=>{let t=ut("btnFull");t.textContent=document.fullscreenElement?"\u2922":"\u26F6"});document.querySelectorAll(".guide-item").forEach(t=>{t.addEventListener("click",()=>{let e=t.dataset.act,n={open:"OPEN_PALM",fist:"FIST",back:"BACK",v:"V",pinch:"PINCH",swipe:"SWIPE"};t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash");let i=performance.now(),s=n[e];if(H.mode==="intro"){ju(!0);return}H.modalOpen||(Im[s]=0,Hr(s,{dir:1,manual:!0}))})});(()=>{let t=ut("guide"),e=ut("guideDots");if(!t||!e)return;let n=Array.from(t.querySelectorAll(".guide-item")),i=n.map(()=>{let o=document.createElement("span");return e.appendChild(o),o}),s=0,r=()=>{if(s=0,!t.clientWidth||t.scrollWidth<=t.clientWidth+1){i.forEach((c,h)=>c.classList.toggle("on",h===0));return}let o=t.scrollLeft+t.clientWidth/2,a=0,l=1/0;n.forEach((c,h)=>{let u=c.offsetLeft+c.offsetWidth/2,d=Math.abs(u-o);d<l&&(a=h,l=d)}),i.forEach((c,h)=>c.classList.toggle("on",h===a))};t.addEventListener("scroll",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),window.addEventListener("resize",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),r()})();ut("uploadBtn").addEventListener("click",()=>oc.click());oc.addEventListener("change",()=>Q2(oc.files));window.addEventListener("dragover",t=>{t.preventDefault()});window.addEventListener("drop",t=>{t.preventDefault(),t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files.length&&Q2(t.dataTransfer.files)});window.addEventListener("pointermove",t=>{if(!we)return;let e=t.clientX/window.innerWidth*2-1,n=-(t.clientY/window.innerHeight*2-1);we.setPointer(e,n)},{passive:!0});window.addEventListener("pointerleave",()=>{we&&we.setPointer(0,0)});window.addEventListener("wheel",t=>{H.mode!=="memory"||H.modalOpen||(t.preventDefault(),Lm(t.deltaY<0?.07:-.07))},{passive:!1});window.addEventListener("keydown",t=>{let e=(t.target&&t.target.tagName||"").toLowerCase();if(e==="input"||e==="textarea")return;let n=t.key;if(n==="Escape"){if(H.modalOpen){Qu();return}if(H.mode==="intro"){ju(!0);return}if(H.mode==="greeting"){ac();return}if(H.mode==="memory"){Yu("galaxy");return}if(H.mode==="galaxy"){km();return}return}if(H.modalOpen)return;if(H.mode==="intro"){(n===" "||n==="Enter")&&(t.preventDefault(),ju(!0));return}let i=n.toLowerCase();if(i==="m")t.preventDefault(),J2();else if(i==="r")Vm();else if(i==="s")Xa.click();else if(i==="h"||n==="?")ry();else if(i==="f")oy();else if(i==="t"){let s=["rose","aurora","pine"],r=s[(s.indexOf(H.theme)+1)%s.length],o=Fm.querySelector(`button[data-theme="${r}"]`);o&&o.click()}else n==="1"?Hr("OPEN_PALM",{manual:!0}):n==="2"?Hr("FIST",{manual:!0}):n==="3"?Hr("BACK",{manual:!0}):n==="4"?Hr("V",{manual:!0}):n==="5"?Hr("PINCH",{manual:!0}):n==="6"?Hr("SWIPE",{dir:1,manual:!0}):n==="ArrowLeft"&&H.mode==="memory"?lc(-1):n==="ArrowRight"&&H.mode==="memory"?lc(1):n==="ArrowLeft"&&H.mode==="greeting"?Lo(-1):n==="ArrowRight"&&H.mode==="greeting"&&Lo(1)});mn.addEventListener("click",J2);document.addEventListener("visibilitychange",()=>{document.hidden&&(H.camState==="live"||H.camState==="loading")&&vi&&vi.stop()});window.addEventListener("beforeunload",()=>{try{vi&&vi.dispose()}catch{}});window.addEventListener("pointerdown",()=>{en.ctx&&en.ctx.state==="suspended"&&en.ctx.resume().catch(()=>{})},{passive:!0});Gm(vn.theme);var H2=performance.now();function ay(t){requestAnimationFrame(ay);let e=Math.min(.05,(t-H2)/1e3);H2=t;let n=t/1e3;H.mode==="intro"&&(H.introT=(t-H.introStart)/1e3,we.setIntroTime(H.introT),_4(H.introT),H.introT>=HA&&ju(!1)),we.update(n,e),j2(),Di&&Di.update(e,n,H.mode),we.render(),Di&&Di.render()}Nm||g4();ey();requestAnimationFrame(ay);y4();V2&&setTimeout(()=>_n("\u8FD9\u4EFD\u793C\u7269\u7684\u914D\u7F6E\u6CA1\u80FD\u52A0\u8F7D\u51FA\u6765\uFF0C\u5148\u4E3A\u4F60\u5C55\u793A\u4E00\u68F5\u793A\u4F8B\u661F\u613F\u6811\u3002",5200),900);setTimeout(()=>{vi&&vi.preloadState==="idle"&&H.camState==="off"&&vi.preload()},50);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
