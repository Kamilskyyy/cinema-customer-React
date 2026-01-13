import { http } from './http'

export async function getSnacks() {
  return http('/reservation/public/przekaski')
}