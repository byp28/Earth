import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const scene = new THREE.Scene();


scene.background = new THREE.Color(0x121212);
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.y = 2;
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(300, 300); // Ajuster à la taille de la div
    document.getElementById('myDiv').appendChild(renderer.domElement); // Ajouter le rendu à la div

const loader = new GLTFLoader();
loader.load('./public/assets/scene/sword.gltf', function(gltf) {
      scene.add(gltf.scene);
      const loadedObject = gltf.scene.getObjectByName('Sas');
      
      if (loadedObject) {
        console.log("Objet trouvé :", loadedObject);
      } else {
        console.log("Objet non trouvé.");
      }
    }, undefined, function(error) {
      console.error(error);
    });


    function animate() {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    }

animate();