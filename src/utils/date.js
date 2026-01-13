export function formatDateTime(iso) {
  const date = new Date(iso)

  const day = date.toLocaleDateString('pl-PL')
  const time = date.toLocaleTimeString('pl-PL', {
    hour: '2-digit',
    minute: '2-digit'
  })

  return { day, time }
}
