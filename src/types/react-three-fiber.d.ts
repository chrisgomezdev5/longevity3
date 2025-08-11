import { Object3D } from 'three'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      primitive: {
        object: Object3D
        [key: string]: any
      }
      ambientLight: {
        intensity?: number
        color?: string | number
        [key: string]: any
      }
      directionalLight: {
        intensity?: number
        color?: string | number
        position?: [number, number, number]
        [key: string]: any
      }
      pointLight: {
        intensity?: number
        color?: string | number
        position?: [number, number, number]
        [key: string]: any
      }
      mesh: {
        position?: [number, number, number]
        rotation?: [number, number, number]
        scale?: [number, number, number]
        [key: string]: any
      }
      group: {
        position?: [number, number, number]
        rotation?: [number, number, number]
        scale?: [number, number, number]
        [key: string]: any
      }
    }
  }
}
