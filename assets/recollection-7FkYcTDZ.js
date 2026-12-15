import{Tt as e,et as t,f as n,mt as r}from"./three.module-Cb7-wLjN.js";function i(i,a=[`#661431`,`#c6302f`,`#f88b39`,`#ffe079`]){let o={amount:{value:0},time:{value:0},aspect:{value:1},lo:{value:new n(a[0])},mid:{value:new n(a[1])},high:{value:new n(a[2])},pale:{value:new n(a[3])}},s=new e({uniforms:o,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 v;
      void main(){
        v=position.xy;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      varying vec2 v;
      uniform float amount;
      uniform float time;
      uniform float aspect;
      uniform vec3 lo,mid,high,pale;
      void main(){
        vec2 p=v*vec2(min(aspect,1.),min(1./aspect,1.));
        float a=atan(p.x,p.y);
        float stepA=floor(a*12./3.141593);
        float angle=(stepA+.5)*3.141593/12.;
        float u=abs(fract(a*12./3.141593)-.5);
        float fold=sin(angle*5.+time*1.92);
        float r=length(p);
        float rim=.127*fold+.113*sin(angle*7.-time*2.93)-.23*u;
        float d=amount*2.311-r-.39+rim;
        float ink=.29+.086*fold+.187*sin(a*7.-time*1.82)+.158*cos(r*9.+time*3.44);
        ink+=.217*u+.29*(1.-smoothstep(0.,.461,d));
        vec3 c=mix(lo,mid,smoothstep(.13,.29,ink));
        c=mix(c,high,smoothstep(.472,.493,ink));
        c=mix(c,pale,smoothstep(.693,.732,ink));
        gl_FragColor=vec4(c,smoothstep(-.238,.026,d));
        #include <colorspace_fragment>
      }`}),c=new t(new r(2,2),s);return c.name=`The threshold of the account`,c.frustumCulled=!1,c.renderOrder=900,i.add(c),(e,t,n)=>{c.visible=e>.002,o.time.value=t,o.aspect.value=n,o.amount.value=e}}export{i as t};