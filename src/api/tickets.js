import { http } from './http'

export function getMyTickets() {
  return http('/reservation/getBiletyKlienta')
}

export function getPriceList(seansId) {
  return http(`/reservation/getCennik/${seansId}`)
}

export function buyTicket({ seansId, paymentType, normalAmount, discounted }) {
  return http(
    `/reservation/buyTicket?seansId=${seansId}&paymentType=${paymentType}&normalTicketsAmount=${normalAmount}`,
    {
      method: 'POST',
      body: JSON.stringify({
        discountedTickets: discounted
      })
    }
  )
}