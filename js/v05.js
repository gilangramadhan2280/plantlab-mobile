/* PlantLab v0.5: interactive anatomy atlas and formative assessment */
(()=>{
'use strict';
const root=document.getElementById('atlas');
if(!root)return;
const $=id=>document.getElementById(id);
const data={
 root:{name:'Meristem apikal akar',summary:'Meristem apikal akar terletak di ujung akar, tepat di belakang tudung akar (kaliptra). Sel-selnya relatif kecil, berdinding tipis, dan aktif membelah. Aktivitasnya berkontribusi pada pertumbuhan primer akar.',parts:[['Tudung akar','Melindungi jaringan meristem saat akar menembus tanah.'],['Zona pembelahan','Sel meristem aktif menjalani mitosis dan menghasilkan sel baru.'],['Zona pemanjangan','Sel hasil pembelahan bertambah panjang sehingga akar memanjang.'],['Zona diferensiasi','Sel berkembang menjadi jaringan khusus, termasuk epidermis, korteks, dan silinder pusat.']]},
 shoot:{name:'Meristem apikal batang',summary:'Meristem apikal pucuk berada di ujung batang. Meristem ini menghasilkan jaringan primer serta berperan dalam pembentukan primordia daun dan bakal tunas.',parts:[['Meristem pucuk','Daerah sel aktif membelah pada ujung batang.'],['Primordia daun','Tonjolan bakal daun yang terbentuk pada sisi meristem pucuk.'],['Jaringan primer','Hasil diferensiasi yang membentuk sistem jaringan batang muda.']]},
 cambium:{name:'Kambium vaskular',summary:'Kambium vaskular adalah meristem lateral berbentuk silinder pada organ tertentu. Pembelahan periklinalnya menghasilkan xilem sekunder ke arah dalam dan floem sekunder ke arah luar.',parts:[['Floem sekunder','Jaringan hasil aktivitas kambium ke arah luar; berperan dalam transportasi hasil fotosintesis.'],['Kambium vaskular','Lapisan meristematik yang membelah dan menambah jaringan vaskular sekunder.'],['Xilem sekunder','Jaringan hasil aktivitas kambium ke arah dalam; berperan dalam transportasi air dan penopang.']]}
};
let selected='root',renderer=null,scene=null,camera=null,model=null,raf=null,zoom=1,drag=false,lastX=0,lastY=0;
function material(color){return new THREE.MeshStandardMaterial({color,roughness:.78,metalness:0});}
function mesh(geo,color,x,y,z,parent=model){const m=new THREE.Mesh(geo,material(color));m.position.set(x,y,z);parent.add(m);return m;}
function clearModel(){if(!model)return;while(model.children.length){const o=model.children[0];model.remove(o);o.geometry?.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}}}
function build(kind){
 if(!window.THREE||!renderer)return;
 clearModel();
 if(kind==='root'){
  mesh(new THREE.CylinderGeometry(.13,.24,2.5,32),0xe6d3a7,0,-.05,0);
  mesh(new THREE.ConeGeometry(.24,.48,32),0xd2b783,0,-1.54,0);
  mesh(new THREE.CylinderGeometry(.145,.145,.44,32),0x78a85f,0,1.2,0);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;mesh(new THREE.ConeGeometry(.025,.42,8),0xd7c49a,Math.cos(a)*.18,-.35,Math.sin(a)*.18).rotation.z=Math.cos(a)*-.45;}
  mesh(new THREE.SphereGeometry(.12,20,16),0x4f9655,0,1.34,0);
 }else if(kind==='shoot'){
  mesh(new THREE.CylinderGeometry(.16,.2,2.3,32),0x72a65d,0,-.05,0);
  mesh(new THREE.SphereGeometry(.22,24,18),0x3f874b,0,1.2,0);
  for(let i=0;i<5;i++){const y=.2+i*.22,a=i*2.4;const leaf=mesh(new THREE.SphereGeometry(1,18,12),0x4d9954,Math.cos(a)*.3,y,Math.sin(a)*.3);leaf.scale.set(.12,.035,.38);leaf.rotation.z=Math.cos(a)*.7;leaf.rotation.x=Math.sin(a)*.7;}
  for(let i=0;i<3;i++){const bud=mesh(new THREE.SphereGeometry(.12,16,12),0x8fbd70,Math.cos(i*2.1)*.22,.8+i*.13,Math.sin(i*2.1)*.22);bud.scale.set(.8,1.2,.8);}
 }else{
  const colors=[0x8d694b,0xe4c28a,0xd39a61,0xe7d4a8,0x9b714b];
  [1.25,1.04,.82,.58,.34].forEach((r,i)=>{const ring=mesh(new THREE.CylinderGeometry(r,r,1.55,64,1,true),colors[i],0,0,0);ring.material.side=THREE.DoubleSide;});
  const camb=mesh(new THREE.CylinderGeometry(.83,.83,1.58,64,1,true),0x4e9654,0,0,0);camb.material.side=THREE.DoubleSide;
  mesh(new THREE.CylinderGeometry(.28,.28,1.58,48),0xc58d56,0,0,0);
 }
 model.rotation.set(.12,-.35,0);
}
function init(){
 if(!window.THREE){$('atlas-status').textContent='Pustaka 3D belum termuat. Periksa koneksi internet lalu muat ulang halaman.';return;}
 const host=$('atlas-viewer');if(!host||renderer)return;if(host.clientWidth===0)return;
 scene=new THREE.Scene();scene.background=new THREE.Color(0xe7f0e2);
 camera=new THREE.PerspectiveCamera(38,host.clientWidth/300,.1,100);camera.position.set(3.2,2.5,5.2);
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.domElement.id='atlas-canvas';renderer.domElement.setAttribute('aria-label','Model anatomi tumbuhan tiga dimensi yang dapat diputar');host.prepend(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xffffff,0x728b68,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(3,5,4);scene.add(light);
 model=new THREE.Group();scene.add(model);build(selected);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(2.4,48),new THREE.MeshStandardMaterial({color:0xd9e8d2,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.9;scene.add(floor);
 const render=()=>{raf=requestAnimationFrame(render);if(model)model.rotation.y+=drag?0:.0015;renderer.render(scene,camera);};render();
 renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
 renderer.domElement.addEventListener('pointermove',e=>{if(!drag)return;model.rotation.y+=(e.clientX-lastX)*.009;model.rotation.x+=(e.clientY-lastY)*.006;lastX=e.clientX;lastY=e.clientY;});
 renderer.domElement.addEventListener('pointerup',()=>drag=false);renderer.domElement.addEventListener('pointercancel',()=>drag=false);
 renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.65,Math.min(1.65,zoom*(e.deltaY>0?.92:1.08)));camera.position.set(3.2/zoom,2.5/zoom,5.2/zoom);},{passive:false});
 window.addEventListener('resize',resize);
 $('atlas-status').textContent='Model 3D siap. Geser untuk memutar; gunakan tombol zoom atau cubit layar.';
}
function resize(){if(!renderer)return;const host=$('atlas-viewer');camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);}
function select(kind){selected=kind;root.querySelectorAll('.atlas-choice').forEach(b=>b.classList.toggle('active',b.dataset.kind===kind));$('atlas-title').textContent=data[kind].name;$('atlas-summary').textContent=data[kind].summary;$('atlas-parts').innerHTML=data[kind].parts.map((p,i)=>'<div style="padding:8px 0;border-bottom:1px solid #e2eadf"><b>'+(i+1)+'. '+p[0]+'</b><div class="atlas-small">'+p[1]+'</div></div>').join('');if(!renderer)init();build(kind);}
root.querySelectorAll('.atlas-choice').forEach(b=>b.addEventListener('click',()=>select(b.dataset.kind)));
$('atlas-zoom-in').addEventListener('click',()=>{zoom=Math.min(1.65,zoom*1.12);if(camera)camera.position.set(3.2/zoom,2.5/zoom,5.2/zoom);});
$('atlas-zoom-out').addEventListener('click',()=>{zoom=Math.max(.65,zoom/1.12);if(camera)camera.position.set(3.2/zoom,2.5/zoom,5.2/zoom);});
$('atlas-reset').addEventListener('click',()=>{zoom=1;if(camera)camera.position.set(3.2,2.5,5.2);if(model)model.rotation.set(.12,-.35,0);});
select('root');
window.PlantLabAtlasOpen=()=>{if(!renderer)init();resize();};
const questions=[
 {q:'Meristem apikal akar terutama berperan dalam …',a:['Pertambahan diameter akar','Pertumbuhan primer akar','Pembentukan gabus','Transportasi hasil fotosintesis'],c:1,e:'Meristem apikal menghasilkan sel baru yang mendukung pertambahan panjang akar.'},
 {q:'Jaringan yang melindungi ujung akar saat menembus tanah adalah …',a:['Endodermis','Floem','Kaliptra','Kambium'],c:2,e:'Kaliptra atau tudung akar melindungi daerah meristem apikal akar.'},
 {q:'Kambium vaskular menghasilkan xilem sekunder ke arah …',a:['Dalam','Luar','Permukaan daun','Ujung akar'],c:0,e:'Secara umum, kambium vaskular menghasilkan xilem sekunder ke arah dalam dan floem sekunder ke arah luar.'},
 {q:'Pertumbuhan sekunder terutama menyebabkan …',a:['Pemanjangan akar','Pertambahan diameter organ','Pembentukan radikula','Pembukaan stomata'],c:1,e:'Pertumbuhan sekunder menambah diameter organ melalui aktivitas meristem lateral.'},
 {q:'Zona diferensiasi akar ditandai oleh …',a:['Sel mulai memiliki struktur dan fungsi khusus','Semua sel berhenti hidup','Tidak ada aktivitas metabolisme','Terbentuknya biji'],c:0,e:'Pada zona diferensiasi, sel berkembang menjadi jaringan khusus; rambut akar dapat terbentuk.'}
];
let qi=0,correct=0,locked=false;
function drawQ(){const q=questions[qi];$('atlas-q-count').textContent='Soal '+(qi+1)+' dari '+questions.length;$('atlas-q').textContent=q.q;$('atlas-answers').innerHTML=q.a.map((a,i)=>'<button class="atlas-answer" data-i="'+i+'">'+String.fromCharCode(65+i)+'. '+a+'</button>').join('');$('atlas-feedback').hidden=true;$('atlas-next').disabled=true;locked=false;root.querySelectorAll('.atlas-answer').forEach(b=>b.addEventListener('click',()=>{if(locked)return;locked=true;const ok=+b.dataset.i===q.c;if(ok)correct++;b.classList.add(ok?'correct':'wrong');if(!ok)root.querySelector('.atlas-answer[data-i="'+q.c+'"]').classList.add('correct');$('atlas-feedback').textContent=(ok?'Benar. ':'Belum tepat. ')+q.e;$('atlas-feedback').hidden=false;$('atlas-next').disabled=false;$('atlas-next').textContent=qi===questions.length-1?'Lihat hasil':'Soal berikutnya';$('atlas-score').textContent='Jawaban benar sementara: '+correct; }));}
let finished=false;
$('atlas-next').addEventListener('click',()=>{if(finished){qi=0;correct=0;finished=false;$('atlas-score').textContent='';$('atlas-next').textContent='Periksa jawaban';drawQ();return;}if(qi<questions.length-1){qi++;drawQ();}else{finished=true;$('atlas-q').textContent='Latihan selesai. Skor Anda '+correct+' dari '+questions.length+' ('+Math.round(correct/questions.length*100)+'%).';$('atlas-answers').innerHTML='';$('atlas-feedback').textContent='Pelajari kembali bagian yang belum tepat, lalu ulangi latihan untuk memperkuat pemahaman.';$('atlas-feedback').hidden=false;$('atlas-next').disabled=false;$('atlas-next').textContent='Ulangi latihan';}});
drawQ();
})();
