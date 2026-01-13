import { http } from './http'

export function getRepertoire() {
  return http('/reservation/public/getRepertuar')
}
