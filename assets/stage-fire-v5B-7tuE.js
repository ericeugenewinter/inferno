import{C as e,P as t,Tt as n,f as r,j as i,lt as a,mt as o,s,tt as c}from"./three.module-Cb7-wLjN.js";function l(){let t=[[0,.31,.01],[.15,.92,0],[.42,.75,-.13],[.65,.45,.15],[.82,.22,.29],[1,.014,.55]],n=[],r=[];for(let[e,[i,a,o]]of t.entries())for(let s=0;s<6;s++){let c=s/6*Math.PI*2;if(n.push(o+a*Math.cos(c),i,.68*a*Math.sin(c)),e===t.length-1)continue;let l=e*6+s,u=e*6+(s+1)%6;r.push(l,l+6,u,u,l+6,u+6)}let i=new s;return i.setAttribute(`position`,new e(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function u(s,u){let d=l(),f=new a,p=[];for(let e of[[5,2.3,.48],[4.5,1.22,.14],[3.7,.46,.036],[2.6,.12,.012],[1.28,.038,.002],[.65,.006,.002]])for(let t=0;t<6;t++)p.push(...e);d.setAttribute(`color`,new e(p,3));let m=new c({vertexColors:!0,side:2,fog:!1});m.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float t=position.y;
      transformed.x+=.43*t*t*sin(t*8.+instanceMatrix[3].z*3.);
      transformed.z+=.31*t*t*cos(t*7.+instanceMatrix[3].x*4.);
    `)};let h=new t(d,m,u.length*3),g=new t(new o(1,1),new n({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 vUV;
      void main() {
        vUV=uv;
        vec4 center=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
        center.xy+=position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 vUV;
      void main(){
        float a=pow(max(0.,1.-length(2.*vUV-1.)),3.);
        gl_FragColor=vec4(1.,.156,.013,.58*a);
      }`}),u.length);s.add(h,g),h.frustumCulled=g.frustumCulled=!1;let _=new t(new i(1),new c({color:new r(4,1.33,.19),toneMapped:!1}),u.length*4);return _.frustumCulled=!1,s.add(_),e=>{for(let[t,{x:n,y:r,z:i,heat:a,phase:o}]of u.entries()){let s=.87+.14*Math.sin(e*6.8+o)+.1*Math.sin(e*12.9-o),c=Math.sin(e*3.8+o),l=(.66+a*.62)*s;for(let s=0;s<3;s++){let u=s-1,d=Math.sin(e*8.4+o+s*2.4),p=u===0?.153+.057*a:.089+.04*a;f.position.set(n+u*.135,r,i+u*.099),f.rotation.set(.09*c,o+.64*c,.23*c+.22*u*d),f.scale.set(p,u===0?l:l*(.54+.21*d),p),f.updateMatrix(),h.setMatrixAt(t*3+s,f.matrix)}f.position.set(n,r+l*.36,i),f.scale.set(2.2*l,2.7*l,1),f.updateMatrix(),g.setMatrixAt(t,f.matrix);for(let s=0;s<4;s++){let l=(e*(.44+.1*a+.031*s)+o+.24*s)%1,u=(.017+.016*a)*Math.sin(l*Math.PI);f.position.set(n+(.57*c+.32*Math.sin(s*2.13))*l,r+.34+2.16*l,i+.57*l*Math.cos(o+s)),f.scale.set(u,u*1.68,u),f.updateMatrix(),_.setMatrixAt(t*4+s,f.matrix)}}h.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0}}export{l as n,u as t};