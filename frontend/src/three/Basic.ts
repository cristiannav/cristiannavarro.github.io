/**
 * Crea los 4 pilares de Three.js:
 * escena, cámara, renderer y controles
 */

import * as THREE from 'three';

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';


// Radio (en unidades de escena) que debe quedar siempre visible: globo de 70 + halo.
// Con 104 el encuadre en contenedores apaisados es el mismo que antes (cámara a ~252).
const FIT_RADIUS = 104

export class Basic {
  public scene!: THREE.Scene;
  public camera!: THREE.PerspectiveCamera;
  public renderer!: THREE.WebGLRenderer;
  public controls!: OrbitControls;
  public dom: HTMLElement;

  constructor(dom: HTMLElement) {
    this.dom = dom
    this.initScenes()
    this.setControls()
  }

  /**
   * Inicializa la escena
   */
  /**
   * Dimensiones del contenedor (no de la ventana), para que el canvas
   * se ajuste al hueco donde se monta.
   */
  private getSize() {
    const width = this.dom.clientWidth || window.innerWidth
    const height = this.dom.clientHeight || window.innerHeight
    return { width, height }
  }

  initScenes() {
    this.scene = new THREE.Scene();

    const { width, height } = this.getSize()

    this.camera = new THREE.PerspectiveCamera(
      45,
      width / height,
      1,
      100000
    );
    this.camera.position.set(0, 30, -250)
    this.fit(width, height)


    this.renderer = new THREE.WebGLRenderer({
      alpha: true, // transparente
      antialias: true, // antialiasing
    });
    // Tope en 2x: en pantallas 3x el costo sube mucho sin diferencia visible.
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height); // Ajusta el renderer al tamaño del contenedor
    this.dom.appendChild(this.renderer.domElement); // Agrega el canvas al DOM
  }

  /**
   * Ajusta cámara y renderer al contenedor. La cámara se aleja lo justo para que
   * el globo (con su halo) entre entero tanto a lo alto como a lo ancho, así no se
   * recorta en contenedores angostos (mobile) ni cambia en los anchos (desktop).
   */
  fit(width: number, height: number) {
    if (!width || !height) return
    const aspect = width / height
    const halfV = THREE.MathUtils.degToRad(this.camera.fov / 2)
    const halfH = Math.atan(Math.tan(halfV) * aspect)
    const distance = FIT_RADIUS / Math.tan(Math.min(halfV, halfH))
    this.camera.aspect = aspect
    this.camera.position.setLength(distance)
    this.camera.updateProjectionMatrix()
    this.renderer?.setSize(width, height)
  }

  /**
   * Configura el controlador de órbita
   */
  setControls() {
    // Control de ratón: cámara y DOM de renderizado
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);

    // El globo no debe poder manipularse con el ratón: se desactiva toda
    // interacción (rotación con arrastre, zoom y desplazamiento). La rotación
    // automática del globo se gestiona aparte en el bucle de render
    // (earthGroup.rotation.y), así que sigue girando por sí solo.
    this.controls.enableRotate = false;
    this.controls.enableZoom = false;
    this.controls.enablePan = false;
    this.controls.enabled = false;
  }
}