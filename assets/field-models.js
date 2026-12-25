import * as THREE from 'three';

const material=(color,roughness=.75,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const wood=material(0x69482f,.86),woodDark=material(0x38291f,.92),steel=material(0x68777b,.32,.82),steelEdge=material(0xaab5b5,.24,.9),leather=material(0x493a2b,.94),cloth=material(0x394c48,.95),gold=material(0xe6ae35,.24,.78),rubber=material(0x252a29,.9);
function between(mesh,a,b){mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());mesh.scale.y=a.distanceTo(b);return mesh}
function cylinderBetween(radiusA,radiusB,a,b,mat,segments=12){return between(new THREE.Mesh(new THREE.CylinderGeometry(radiusA,radiusB,1,segments),mat),a,b)}
function addRivet(parent,pos,r=.018){const m=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),steelEdge);m.position.copy(pos);parent.add(m)}
export function createShovel(){
 const root=new THREE.Group();
 const a=new THREE.Vector3(0,.55,0),b=new THREE.Vector3(0,-.52,0);
 root.add(cylinderBetween(.027,.038,a,b,wood,12));
 const grip=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.16,4,8),leather);grip.position.set(0,.58,0);root.add(grip);
 const cross=new THREE.Mesh(new THREE.TorusGeometry(.09,.025,8,16),woodDark);cross.rotation.x=Math.PI/2;cross.position.set(0,.66,0);root.add(cross);
 const socket=cylinderBetween(.065,.048,new THREE.Vector3(0,-.42,0),new THREE.Vector3(0,-.58,0),steel,12);root.add(socket);
 const shape=new THREE.Shape();shape.moveTo(-.06,-.48);shape.quadraticCurveTo(-.22,-.72,-.19,-.91);shape.quadraticCurveTo(0,-1.04,.19,-.91);shape.quadraticCurveTo(.22,-.72,.06,-.48);shape.closePath();
 const blade=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.012,bevelThickness:.012}),steel);blade.position.z=-.02;root.add(blade);
 const edge=new THREE.Mesh(new THREE.BoxGeometry(.34,.025,.045),steelEdge);edge.position.set(0,-.91,0);root.add(edge);
 for(const x of [-.045,.045])addRivet(root,new THREE.Vector3(x,-.55,.028),.016);
 // Forearm, cuff and a shaped leather glove.
 const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.34,5,10),cloth);arm.rotation.x=-.32;arm.position.set(.28,-.2,.02);root.add(arm);
 const cuff=new THREE.Mesh(new THREE.CylinderGeometry(.112,.115,.09,12),leather);cuff.rotation.x=-.32;cuff.position.set(.28,-.42,.02);root.add(cuff);
 const palm=new THREE.Mesh(new THREE.BoxGeometry(.19,.16,.13),leather);palm.position.set(.2,-.48,-.02);palm.rotation.z=-.2;root.add(palm);
 for(let i=0;i<4;i++){const finger=new THREE.Mesh(new THREE.CapsuleGeometry(.025,.075,3,6),leather);finger.position.set(.13+i*.045,-.57,-.065);finger.rotation.z=-.12;root.add(finger)}
 const thumb=new THREE.Mesh(new THREE.CapsuleGeometry(.03,.07,3,6),leather);thumb.position.set(.31,-.49,-.02);thumb.rotation.z=.8;root.add(thumb);
 root.scale.setScalar(.78);root.position.set(.32,-.12,-.62);root.rotation.x=-.12;
 root.userData.blade=blade;return root;
}
export function createGoldPan(){
 const root=new THREE.Group(),panMat=material(0x303b3b,.42,.62),inside=material(0x77766b,.65,.25);
 const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.43,.29,.12,40,1,true),panMat);bowl.position.y=.06;root.add(bowl);
 const base=new THREE.Mesh(new THREE.CircleGeometry(.29,40),inside);base.rotation.x=-Math.PI/2;base.position.y=.005;root.add(base);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.43,.027,10,48),steelEdge);rim.rotation.x=Math.PI/2;rim.position.y=.12;root.add(rim);
 for(let i=0;i<12;i++){const riffle=new THREE.Mesh(new THREE.BoxGeometry(.48,.018,.025),panMat);riffle.position.set(0,.045,-.19+i*.032);riffle.rotation.x=-.08;root.add(riffle)}
 root.userData.isGoldPan=true;return root;
}
export function createMetalDetector(){
 const root=new THREE.Group(),shaft=material(0x3e4947,.4,.7);
 root.add(cylinderBetween(.022,.03,new THREE.Vector3(0,.05,0),new THREE.Vector3(0,.82,0),shaft));
 const grip=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.2,12),rubber);grip.position.y=.7;root.add(grip);
 const coil=new THREE.Mesh(new THREE.TorusGeometry(.29,.035,10,40),rubber);coil.rotation.x=Math.PI/2;coil.position.y=-.04;root.add(coil);
 const inner=new THREE.Mesh(new THREE.CircleGeometry(.25,32),material(0x52615b,.5,.45));inner.rotation.x=-Math.PI/2;inner.position.y=-.045;root.add(inner);
 const screen=new THREE.Mesh(new THREE.BoxGeometry(.16,.1,.045),material(0x172321,.35,.4));screen.position.set(0,.55,.045);root.add(screen);
 return root;
}
export function createSluiceBox(){
 const root=new THREE.Group(),woodTop=material(0x775333,.83),woodSide=material(0x493624,.9),riffle=material(0x596568,.36,.72);
 const bed=new THREE.Mesh(new THREE.BoxGeometry(.82,.09,2.25),woodTop);bed.position.y=.48;root.add(bed);
 for(const x of [-.43,.43]){const rail=new THREE.Mesh(new THREE.BoxGeometry(.1,.2,2.3),woodSide);rail.position.set(x,.57,0);root.add(rail)}
 for(let i=0;i<9;i++){const bar=new THREE.Mesh(new THREE.BoxGeometry(.7,.045,.055),riffle);bar.position.set(0,.55,-.92+i*.22);root.add(bar)}
 for(const x of [-.32,.32])for(const z of [-.82,.82]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.08),woodSide);leg.position.set(x,.22,z);root.add(leg)}
 const hopper=new THREE.Mesh(new THREE.BoxGeometry(.9,.12,.45),woodTop);hopper.position.set(0,.63,1.18);root.add(hopper);
 return root;
}
export function createGoldNugget(scale=1){
 const geo=new THREE.IcosahedronGeometry(1,1),pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++){const k=.82+Math.random()*.35;pos.setXYZ(i,pos.getX(i)*k,pos.getY(i)*(.55+Math.random()*.3),pos.getZ(i)*k)}
 geo.computeVertexNormals();const nugget=new THREE.Mesh(geo,gold);nugget.scale.set(.12*scale,.075*scale,.095*scale);return nugget;
}
export function createRock(scale=1,seed=0){
 const geo=new THREE.IcosahedronGeometry(1,2),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const n=1+.12*Math.sin(i*12.9898+seed*78.2);p.setXYZ(i,p.getX(i)*n,p.getY(i)*n,p.getZ(i)*n)}
 geo.computeVertexNormals();const rock=new THREE.Mesh(geo,material(0x666b67,.94));rock.scale.set(.7*scale,.48*scale,.62*scale);return rock;
}


/**
 * Layered conifer asset built as a continuous, faceted mesh.
 * The foliage profile has distinct branch whorls instead of stacked primitive cones.
 */
export function createPine(scale=1,seed=1){
 const root=new THREE.Group();
 const bark=material(0x514033,.96), needles=material(0x29463a,.96), tips=material(0x3d5b48,.98);
 const trunkGeo=new THREE.CylinderGeometry(.105,.22,3.9,9,3);
 const trunk=new THREE.Mesh(trunkGeo,bark);trunk.position.y=1.95;root.add(trunk);
 // A single custom mesh with five overlapping, irregular branch skirts.
 const positions=[],indices=[],colors=[];
 const tiers=5,segments=13;
 for(let tier=0;tier<tiers;tier++){
   const baseY=.72+tier*.57, height=1.48-tier*.105;
   const baseR=1.12-tier*.145, rings=5;
   const start=positions.length/3;
   for(let ring=0;ring<=rings;ring++){
     const t=ring/rings;
     const radius=baseR*(1-t)*(.82+.18*Math.sin(t*Math.PI)) + .025;
     for(let j=0;j<segments;j++){
       const a=j/segments*Math.PI*2;
       const wave=1+.105*Math.sin(j*2.17+tier*4.3+seed)+.045*Math.cos(j*4.1+seed*2);
       const y=baseY+t*height + .10*Math.sin(a*3+seed+tier)* (1-t);
       positions.push(Math.cos(a)*radius*wave,y,Math.sin(a)*radius*wave);
       const shade=.86+.14*Math.sin(j*1.7+tier*2.1+seed);
       colors.push(.16*shade,.29*shade,.22*shade);
     }
   }
   for(let ring=0;ring<rings;ring++)for(let j=0;j<segments;j++){
     const a=start+ring*segments+j,b=start+ring*segments+(j+1)%segments;
     const c=start+(ring+1)*segments+j,d=start+(ring+1)*segments+(j+1)%segments;
     indices.push(a,c,b,b,c,d);
   }
   // Small outward branch tips create a broken, natural silhouette.
   const tipY=baseY+.12;
   for(let j=0;j<segments;j++){
     const a=j/segments*Math.PI*2, r=baseR*(.88+.08*Math.sin(j*2.1+seed));
     const x=Math.cos(a)*r,z=Math.sin(a)*r;
     positions.push(x,tipY,z);colors.push(.22,.34,.25);
   }
 }
 const foliageGeo=new THREE.BufferGeometry();
 foliageGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 foliageGeo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 foliageGeo.setIndex(indices);foliageGeo.computeVertexNormals();
 const foliage=new THREE.Mesh(foliageGeo,new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.98,side:THREE.DoubleSide}));
 foliage.castShadow=true;root.add(foliage);
 // Scattered small branch fans on the outer edge, merged into one buffer.
 const fanPos=[],fanIdx=[];let offset=0;
 for(let tier=0;tier<5;tier++)for(let j=0;j<7;j++){
   const a=j/7*Math.PI*2+tier*.39,r=1.0-tier*.14;
   const x=Math.cos(a)*r,z=Math.sin(a)*r,y=.95+tier*.56;
   const len=.34+(j%3)*.055,dx=Math.cos(a)*len,dz=Math.sin(a)*len;
   fanPos.push(x,y,z,x+dx,y+.13,z+dz,x+dx*.72,y+.24,z+dz*.72);
   fanIdx.push(offset,offset+1,offset+2);offset+=3;
 }
 const fanGeo=new THREE.BufferGeometry();fanGeo.setAttribute('position',new THREE.Float32BufferAttribute(fanPos,3));fanGeo.setIndex(fanIdx);fanGeo.computeVertexNormals();
 const fans=new THREE.Mesh(fanGeo,tips);fans.material.side=THREE.DoubleSide;root.add(fans);
 root.scale.setScalar(scale);root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return root;
}


/** Rugged field prospector NPC with layered clothing, straps, pack and gear. */
export function createProspector(scale=1){
 const root=new THREE.Group();
 const jacket=material(0x52635a,.94), jacketDark=material(0x35443e,.98), canvas=material(0x9a8058,.98), leatherBrown=material(0x493629,.95), bootMat=material(0x292c29,.9), skin=material(0xb98561,.92), metalTrim=material(0x9b8b65,.48,.45), lens=material(0x242d2b,.2,.5);
 const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;root.add(m);return m};
 // Boots, trousers and articulated-looking legs.
 for(const side of [-1,1]){
   add(new THREE.BoxGeometry(.28,.17,.43),bootMat,side*.19,.13,.055,-.04,0,0);
   add(new THREE.CylinderGeometry(.105,.13,.18,9),leatherBrown,side*.19,.22,.04);
   const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.48,5,9),jacketDark);leg.position.set(side*.19,.62,0);leg.rotation.z=side*-.035;root.add(leg);
   add(new THREE.BoxGeometry(.13,.1,.16),metalTrim,side*.19,.39,.11);
 }
 // Torso has a tapered silhouette with a separate shoulder yoke.
 const torsoGeo=new THREE.CylinderGeometry(.29,.37,.78,10,1);
 const torso=add(torsoGeo,jacket,0,1.34,0);
 torso.scale.z=.72;
 add(new THREE.BoxGeometry(.57,.18,.36),jacketDark,0,1.68,0);
 add(new THREE.BoxGeometry(.17,.7,.045),canvas,0,1.36,.27);
 // Collar, neck and head.
 add(new THREE.CylinderGeometry(.105,.12,.16,10),skin,0,1.82,0);
 add(new THREE.SphereGeometry(.235,14,12),skin,0,2.08,.015);
 add(new THREE.SphereGeometry(.24,12,8,0,Math.PI*2,0,Math.PI*.43),leatherBrown,0,2.19,0);
 // Broad-brimmed battered prospector hat.
 add(new THREE.CylinderGeometry(.37,.34,.055,16),canvas,0,2.28,0);
 add(new THREE.CylinderGeometry(.205,.22,.19,12),leatherBrown,0,2.37,0);
 add(new THREE.TorusGeometry(.215,.018,6,16),metalTrim,0,2.3,0);
 // Goggles and simple face details.
 for(const side of [-1,1]){
   add(new THREE.SphereGeometry(.048,8,6),lens,side*.09,2.09,.205);
   add(new THREE.SphereGeometry(.022,7,5),metalTrim,side*.09,2.09,.245);
   const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.085,.36,4,7),jacket);arm.position.set(side*.36,1.48,0);arm.rotation.z=side*.22;root.add(arm);
   add(new THREE.CylinderGeometry(.085,.09,.12,9),leatherBrown,side*.42,1.13,0,0,0,side*.22);
   add(new THREE.SphereGeometry(.105,9,7),leatherBrown,side*.45,1.04,.03);
   // Gloves.
   add(new THREE.BoxGeometry(.14,.12,.15),bootMat,side*.45,.98,.07);
 }
 // Backpack with rolled bedroll, straps and side canteen.
 add(new THREE.BoxGeometry(.43,.58,.25),canvas,0,1.42,-.24);
 add(new THREE.BoxGeometry(.46,.13,.28),leatherBrown,0,1.73,-.24);
 add(new THREE.CylinderGeometry(.095,.095,.52,10),canvas,0,1.91,-.31,Math.PI/2,0,0);
 for(const side of [-1,1]){
   const strap=add(new THREE.BoxGeometry(.07,.62,.055),leatherBrown,side*.19,1.42,.2,0,0,side*.1);
   add(new THREE.BoxGeometry(.09,.12,.09),metalTrim,side*.24,1.42,.245);
 }
 add(new THREE.CylinderGeometry(.075,.075,.22,10),metalTrim,-.29,1.39,-.24,0,0,Math.PI/2);
 // Belt, buckle, utility pouches and hanging pick.
 add(new THREE.BoxGeometry(.63,.09,.42),leatherBrown,0,1.02,0);
 add(new THREE.BoxGeometry(.12,.12,.035),metalTrim,0,1.02,.225);
 for(const side of [-1,1])add(new THREE.BoxGeometry(.16,.2,.13),canvas,side*.31,.92,.02);
 const pickHandle=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.62,8),wood);pickHandle.position.set(-.53,1.35,-.04);pickHandle.rotation.z=-.25;root.add(pickHandle);
 const pickHead=add(new THREE.BoxGeometry(.38,.065,.09),steel,-.6,1.67,-.04,0,0,-.18);
 root.userData.leftArm=root.children.find(o=>o.isMesh&&o.geometry.type==='CapsuleGeometry'&&o.position.x<0&&o.position.y>1.4);
 root.userData.rightArm=root.children.find(o=>o.isMesh&&o.geometry.type==='CapsuleGeometry'&&o.position.x>0&&o.position.y>1.4);
 root.userData.leftLeg=root.children.find(o=>o.isMesh&&o.geometry.type==='CapsuleGeometry'&&o.position.x<0&&o.position.y<1);
 root.userData.rightLeg=root.children.find(o=>o.isMesh&&o.geometry.type==='CapsuleGeometry'&&o.position.x>0&&o.position.y<1);
 root.userData.scale=scale;root.scale.setScalar(scale);
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 return root;
}

/** Quartz-bearing outcrop with exposed, irregular metallic gold seams. */
export function createOreVein(scale=1,seed=1){
 const root=new THREE.Group();
 const host=material(0x62635d,.96),quartz=material(0xb9b9a8,.72),darkQuartz=material(0x777e79,.88),nativeGold=material(0xd9a12f,.27,.82);
 const geo=new THREE.IcosahedronGeometry(1,2),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const n=.86+.18*Math.sin(i*7.13+seed*2.7);p.setXYZ(i,p.getX(i)*n,p.getY(i)*n*.72,p.getZ(i)*n)}
 geo.computeVertexNormals();
 const core=new THREE.Mesh(geo,host);core.scale.set(1.05,.72,.82);core.position.y=.34;root.add(core);
 // Quartz ribs cross the fractured host stone as tapered, angled outcrops.
 for(let i=0;i<4;i++){
   const rib=new THREE.Mesh(new THREE.CapsuleGeometry(.105+Math.random()*.045,.72+Math.random()*.3,4,7),i%2?quartz:darkQuartz);
   rib.position.set((i-1.5)*.24,.48,(Math.random()-.5)*.42);
   rib.rotation.z=(Math.random()-.5)*.9;rib.rotation.x=(Math.random()-.5)*.45;root.add(rib);
 }
 // Thin metallic seams follow the exposed face; each is a faceted tapered strip.
 for(let i=0;i<7;i++){
   const length=.28+Math.random()*.62;
   const seam=new THREE.Mesh(new THREE.BoxGeometry(.025+Math.random()*.035,length,.035),nativeGold);
   seam.position.set((Math.random()-.5)*.9,.82+Math.random()*.06,(Math.random()-.5)*.62);
   seam.rotation.z=(Math.random()-.5)*1.15;seam.rotation.x=(Math.random()-.5)*.35;root.add(seam);
 }
 for(let i=0;i<9;i++){
   const fleck=new THREE.Mesh(new THREE.DodecahedronGeometry(.035+Math.random()*.035,0),nativeGold);
   fleck.position.set((Math.random()-.5)*1.25,.78+Math.random()*.12,(Math.random()-.5)*.78);root.add(fleck);
 }
 root.scale.setScalar(scale);root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return root;
}
