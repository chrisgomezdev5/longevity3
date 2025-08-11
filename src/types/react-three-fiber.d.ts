import { Object3D, ColorRepresentation } from 'three'
import { ReactThreeFiber } from '@react-three/fiber'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      primitive: {
        object: Object3D
        position?: ReactThreeFiber.Vector3
        rotation?: ReactThreeFiber.Euler
        scale?: ReactThreeFiber.Vector3
        [key: string]: unknown
      }
      ambientLight: {
        intensity?: number
        color?: ColorRepresentation
        position?: ReactThreeFiber.Vector3
        [key: string]: unknown
      }
      directionalLight: {
        intensity?: number
        color?: ColorRepresentation
        position?: ReactThreeFiber.Vector3
        [key: string]: unknown
      }
      pointLight: {
        intensity?: number
        color?: ColorRepresentation
        position?: ReactThreeFiber.Vector3
        [key: string]: unknown
      }
      mesh: {
        position?: ReactThreeFiber.Vector3
        rotation?: ReactThreeFiber.Euler
        scale?: ReactThreeFiber.Vector3
        [key: string]: unknown
      }
      group: {
        position?: ReactThreeFiber.Vector3
        rotation?: ReactThreeFiber.Euler
        scale?: ReactThreeFiber.Vector3
        [key: string]: unknown
      }
    }
  }
}
