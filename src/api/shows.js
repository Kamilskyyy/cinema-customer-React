import { http } from './http'

export function getShowsForFilm(filmId) {
  return http(
    `/reservation/public/getSeanseForFilm/${filmId}?zaczynajacOd=0&iloscRekordow=-1`
  )
}