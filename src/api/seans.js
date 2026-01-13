import { http } from './http'

export function getSeansInfo(seansId) {
  return http(`/reservation/getSeansInfo/${seansId}`)
}
