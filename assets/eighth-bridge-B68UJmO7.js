import{Bt as e,C as t,Lt as n,P as r,Q as i,Rt as a,Tt as o,b as s,et as c,f as l,lt as u,mt as d,s as f,zt as p}from"./three.module-Cb7-wLjN.js";import{n as m,t as h}from"./carving-De6ZPZ2T.js";import{d as g,m as _,v}from"./diviners-score-Bo8QbnVW.js";import{r as y,u as b}from"./inferno-malebolge-terrain-DNpOabFM.js";import{c as x,l as S}from"./scaling-4kl3dJ3q.js";import{t as C}from"./stage-people-BudvhwW8.js";import{_ as w,g as T,l as E,o as D,t as O}from"./flames-score-Bl7Q7jdj.js";import{g as k,ot as A}from"./index-eA0pB2w2.js";import{r as j}from"./inferno-thieves-DcB_BHbL.js";var{cos:M,sin:N,PI:P}=Math,{smoothstep:F,lerp:I}=i,L=P*2;function R(e){let n=e!==`file`,r=e===`greeks`,i=[],a=[],o=[];function s(e,t,n,r,s=0){for(let c=0;c<e.length;c++){let[l,u,d,f,p=f]=e[c],m=i.length/3;for(let e=0;e<t;e++){let h=L*e/t+c*.216+r,g=.938+.099*N(h*3+r);if(i.push(u+N(h)*f*g,l,d+M(h)*p*g),a.push(n,r,s+.126*N(h*3+r)),c){let n=m+e,r=m+(e+1)%t;o.push(n-t,r-t,r,r,n,n-t)}}}}if(n){s([[0,0,0,.017],[.042,-.074,0,.478,.439],[.132,.043,0,.563,.514],[.211,.107,0,.537,.474],[.339,-.013,.034,.543,.416],[.453,-.113,0,.382,.316],[.596,-.248,-.057,.019]],14,0,1),r&&s([[.123,0,0,.34],[.232,.219,.04,.376],[.337,.329,.037,.327],[.461,.486,.047,.237],[.592,.533,.052,.177],[.691,.439,.045,.095],[.762,.457,.006,.043],[.808,.513,-.034,.002]],10,-1,.94,.074),s([[.226,.028,.034,.382],[.319,-.09,-.053,.473,.417],[.43,r?-.287:-.14,-.062,.396],[.551,r?-.417:-.136,.021,.297],[.684,r?-.453:-.081,.062,.218],[.746,r?-.391:-.005,.055,.177],[.827,r?-.281:.037,.046,.124],[.908,r?-.298:.013,.038,.097],[.977,r?-.411:-.033,.026,.043],[1,r?-.513:-.087,0,.001]],12,1,1.873);for(let e=0;e<21;e++){let t=L*e/21,n=(e,n,r)=>[e*N(t)-r*M(t),n,e*M(t)+r*N(t)],r=.061+.19*(e*887%21)/21,i=.174+.127*M(e*2.74)**2,a=[];for(let[e,t,o,s]of[[0,.311,.09,.103],[.237,.417,.037,.204],[.425,.547,-.059,.136],[.676,.596,-.167,.091],[.928,.689,-.148,.034],[1,.7,-.082,.001]]){let[c,l,u]=n(t,r+e*i,o);a.push([l,c,u,s])}s(a,5,0,e*.43,e%3?.127:-.17)}}else{s([[0,0,0,.014],[.086,0,0,.821],[.268,.134,.02,1],[.488,-.071,-.016,.697],[.736,-.221,.166,.463],[.92,-.076,.039,.194],[1,.127,.026,.006]],6,0,1.32);for(let e of[-1,1])s([[.076,.179*e,0,.372],[.219,.718*e,.057,.529],[.373,1.031*e,.134,.302],[.579,1.122*e,.133,.003]],4,0,1.596*e,.162)}let c=new f;return c.setAttribute(`position`,new t(i,3)),c.setAttribute(`fold`,new t(a,3)),c.setIndex(o),c}function z(e,t,r){let i=a.merge([n.fog]);Object.assign(i,{air:t,voice:r});let s=new o({uniforms:i,fog:!0,side:2,vertexShader:`
      #include <fog_pars_vertex>
      uniform float air;
      uniform vec2 voice;
      attribute vec3 fold;
      varying vec3 p;
      varying float tone;
      void main(){
        vec3 q=position;
        float h=q.y;
        #ifdef MANY
          float phase=instanceMatrix[3].x*137.2+instanceMatrix[3].z*13.29;
          float s=sin(phase+air*3.38);
          float k=phase*.67;
        #else
          float phase=2.447;
          float s=sin(air*1.713+phase);
          float k=0.;
        #endif
        float u=h*8.71-air*5.+phase*.343;
        float signal=sin(u+fold.y)*.53+cos(u*.597+fold.y*1.843)*.47;
        float hot=h+.094*sin(2.385*position.x+fold.y-1.44*air)+fold.z+.074*signal;
        #ifdef MANY
          q.y*=1.+.078*sin(u*.836)+.147*s;
          q.x+=h*(.743*signal+.419*s);
          q.z+=.85*h*sin(u*.714+k);
          q=(instanceMatrix*vec4(q,1.)).xyz;
          hot+=.063*s;
        #else
          float tip=smoothstep(.42,1.,h);
          float roll=(1.-tip)*.071*sin(3.1*air+fold.y+position.x*2.1);
          q.x+=.154*h*sin(u+.451*position.x)+.129*tip*s+roll;
          q.z+=.097*h*sin(7.8*h+3.24*air+position.z*1.721)+roll;
          q.y+=h*(.041*signal+.028*cos(9.1*air+fold.y+q.x))*(1.-.67*tip);
          float speak=tip*max(0.,fold.x);
          q.x+=speak*voice.x;
          q.z+=speak*.109*cos(5.36*air);
          q.y+=speak*(.027*voice.y+.018*voice.x);
          hot-=.148*speak*voice.y;
        #endif
        tone=hot;
        p=q;
        vec4 mvPosition=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying float tone;
      varying vec3 p;
      void main(){
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        float v=tone+.073*n.x-.084*n.z+.071*n.y;
        vec3 ivory=vec3(3.25,2.19,.814);
        vec3 c=mix(ivory,vec3(3.06,1.19,.084),smoothstep(.016,.246,v));
        c=mix(c,vec3(2.791,.418,.036),smoothstep(.316,.343,v));
        c=mix(c,vec3(2.368,.143,.018),smoothstep(.541,.568,v));
        c=mix(c,vec3(1.364,.026,.027),smoothstep(.692,.717,v));
        c=mix(c,vec3(.621,.009,.037),smoothstep(.869,1.264,v));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return e||(s.defines={MANY:1}),s}function B(e,t,n,i){let a=new d(1,1),c=new o({transparent:!0,side:2,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 v;
      varying float power;
      void main(){
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 c=m[3];
        v=uv*2.-1.;
        ${n?`c=m*vec4(position,1.);`:`c.xy+=position.xy*vec2(length(m[0].xyz),length(m[1].xyz));`}
        power=1.-smoothstep(11.,46.,-c.z);
        gl_Position=projectionMatrix*c;
      }`,fragmentShader:`
      varying vec2 v;
      varying float power;
      void main(){
        float d=length(v);
        ${n?`d+=.037*sin(18.*v.x-14.*v.y)+.039*cos(31.*v.y+11.*v.x);`:``}
        float a=max(0.,1.-d);
        gl_FragColor=vec4(1.,.214*a,.039,a*a*power*${n?`.86`:i?`.227`:`.199`});
      }`}),l=new r(a,c,t);return l.name=n?`What the moving light touches`:`Air around the light`,l.instanceMatrix.setUsage(s),l.frustumCulled=!1,e.add(l),l}function*V(e,t=`greeks`){let n=k(e);n.name=t===`greeks`?`Two in one fire`:`The question from Romagna`;let r={value:0},i={value:new p},a=new c(R(t),z(!0,r,i));a.name=`The burning mantle`,n.add(a);let o=B(n,2,!1,!0),s=B(n,1,!0,!0);yield;let l=new u,d=m(26315),f=A(n,Array.from({length:169},()=>{let e=L*d(),t=d(),n=.318+d()*.325;return[N(e)*n,.591+t*1.515,M(e)*n,.396+d()*.861]}),{size:.033,pace:.43,spread:.638,rise:2.183,seed:262147});function h(e,t,n,r,i,a,o,s=0){l.position.set(n,r,i),l.rotation.x=s,l.scale.set(a,o,1),l.updateMatrix(),e.setMatrixAt(t,l.matrix)}function _(e,t,c,{wave:l=0,level:u=0,height:d=3.856,yaw:p=.121,lift:m=0}={}){n.position.set(...O(e,t,.063+m)),n.rotation.y=g(e,t,S)+p,a.scale.set(1,d,1),a.position.y=.098+.106*N(c*2.073),r.value=c,i.value.set(l,u);let _=1+.117*N(c*3.416)+.08*u;h(o,0,0,d*.413,0,3.416*_,d*1.91),h(o,1,0,.47,0,3.166,2.128),h(s,0,0,-m,0,3.716,3.841*_,-P*.5),s.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,f(c,.861+.129*u)}return{root:n,pose:_,signal:i}}function*H(e){let t=m(26392),n={value:0},i={value:new p},a=new r(R(`file`),z(!1,n,i),696);a.name=`Lights going along the trench`,a.frustumCulled=!1,a.instanceMatrix.setUsage(s),e.add(a);let o=B(e,696,!1,!1),c=B(e,696,!0,!1),l=new u,d=Array.from({length:696},(e,n)=>{let r=n%4;return{d:62.871+.779*r+.218*t(),phase:L*(Math.floor(n/4)+t()*.696+.417*r)/174,h:.847+t()**1.76*1.329,w:.133+.127*t(),rate:.0162+426e-6*r,a:L*t()}});yield;function f(e,t,n,r,i,a=0,o=0){l.scale.set(n,r,i),l.rotation.set(a,o,0),l.updateMatrix(),e.setMatrixAt(t,l.matrix)}function h(e,t,r){n.value=t;let i=0;for(let{d:n,phase:s,h:u,w:p,rate:m,a:h}of d){let d=s-e*m,g=Math.atan2(N(d),M(d))*(101.5-n);if(Math.abs(g)>49.576)continue;let _=n+.119*N(t*1.16+h),v=1;for(let e of r){let t=1-F(Math.hypot(g-e,.694*(_-63.62)),1.141,3.764);_=I(_,65.109+(_-62.7)*.263,t),v*=1-.519*t}let y=1-F(Math.abs(g),40,49.55),b=v*y;if(b<.016)continue;let x=u*(.936+.046*N(h*3.746+t*2.1))*b;l.position.set(...O(_,g,.057)),f(c,i,p*8.7*b,p*10.57*b,1,-P*.5),l.position.y+=.244+.103*N(t*1.767+h),f(a,i,p*b,x,p*b,0,S+d+h),l.position.y+=x*.436,f(o,i,p*8.741*b,x*2.37,1),i++}for(let e of[a,o,c])e.count=i,e.instanceMatrix.needsUpdate=!0}return h}var{sin:U,cos:W}=Math,{lerp:G}=i,K=[`#352039`,`#542844`,`#95474b`,`#e28354`,`#43324a`,`#395376`,`#d3905b`];function*q(e){let t=m(26317),n=h(),r=h();for(let e=0;e<463;e++){let i=e%2?1:-1,a=59.634+t()*8.421,o=t()**5,s=i*(.451+.588*t()),c=.033+t()*.184,l=.068+o*(s<0?.299:.167),u=y(a)-.117*Math.abs(s),d=x(a-c,u-.077,s),f=x(a+c,u-.078,s),p=x(a+.073,u+l,s+.06*i),m=x(a-.077,u-l-.072,s+i*c),h=x(a+.093,u-.078,s-i*c);n.face(d,f,m,K[1]),n.face(d,p,m,K[0]),n.face(p,f,m,K[2]),n.face(d,h,p,K[e%2?4:5]),n.face(h,f,p,K[e%3*2]),e%4==0&&r.face(d,p,x(a+.093,u+l*.731,s+.071*i),K[e%3?3:6])}n.finish(e,`Splinters from the spine of the bridge`),r.finish(e,`Amber edges of the chips`,{emissive:K[2],emissiveIntensity:.147}),yield;let i=h(),a=h();function o([e,n,r],o,s,c){let l=c%2?1:-1,u=(t,i,a,c,l=c*.911)=>[e+t*o,n+i*s,r+a*o,c*o,l*o],d=[u(-l*.47,-1.341,-.33,1.579),u(l*.077,-.757,-.216,1.072),u(l*.439,-.407,-.061,.992),u(l*.267,-.125,.016,.654),u(0,-.027,0,.318),u(0,-.004,0,.229)];i.lathe(d,7,(e,t)=>t===5?K[3]:t===4&&e%2?K[2]:K[[0,2,1,4,0,5,4][e]],null,.302*c);for(let c=0;c<9;c++){let u=c*2.39,d=.89+.232*t(),f=e+o*d*U(u),p=n-s*(.149+t()*.431),m=r+o*d*W(u),h=.083+.196*t();i.sweep([[e,n-s*.994,r,o*.246],[f,p-.169*s,m,o*.388],[f+.061*l,p+h,m-.052,o*.016]],K[4],K[c%3?5:2],K[0],6),c%3==0&&a.face([f,p,m],[f+.061*l,p+h,m-.052],[f+o*.182,p-.176,m+o*.071],K[6])}}E.forEach((e,t)=>o(D(e),.234,.919,t)),o(w,.297,1.069,5),i.finish(e,`Handholds and the spur that catches Dante`),a.finish(e,`Firelight along fractures`,{emissive:`#ff6227`,emissiveIntensity:.074}),yield}function*J(e){return yield*b(e,C()),yield*_(e,7,4.8,[`#4b2f43`,`#744047`,`#572635`,`#ee8147`],S,37),yield*q(e),{procession:yield*H(e),pair:yield*V(e)}}var Y=new l(`#0e1026`);function X(e,t,n,r=1){j(e,t,n),e.fog.color.lerp(Y,r),e.fog.density=G(e.fog.density,.0527,r),n.intensity=G(n.intensity,.883,r),t.intensity=G(t.intensity,.382,r)}var Z=[`#dda373`,`#ad86dd`,`#fb4c19`,`#fb8c34`,`#ff6e18`].map(e=>new l(e)),Q=[`#70d8da`,`#c075b4`,`#ffc04c`,`#72e6ae`,`#ffbc73`].map(e=>new l(e));function $(t){let n=Z.map((e,n)=>v(t,e,1,[58,32.2,20,26,16][n],x(61,2.5,1.181)));return(t,r,i,a=1,o=T,s=2.227,c=0)=>{function l(t,r,i,o,s,c,l){let u=n[t];u.position.set(...x(58.631+o,1.529+s,1.337+c)).lerp(new e(...r),a),u.color.copy(Q[t]).lerp(Z[t],a),u.intensity=G(l,i,a)}l(0,x(59.086,4.226,4.263),62,-2.38,4.49,-4.134,51.556),l(1,x(66.418,5.136,-4.242),61,3.775,4.054,3.925,27.534),l(2,O(64.012,-4.571,2.436),38+2.171*U(r*5.3),1.719,1.754,-2.723,21.986+1.135*U(r*2.33)),l(3,O(64.118,i+7.212,2.883),45+2.118*W(r*3.648),-2.644,1.056,2.57,22.147),l(4,O(o,i,s),23.41+1.436*U(r*6.353)+2.917*c,1.162,.855,-.894,6.175)}}export{V as i,X as n,$ as r,J as t};