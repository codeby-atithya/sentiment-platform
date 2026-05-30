import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const analyzeText = (text) => api.post('/analyze', { text })
export const analyzeBulk = (file) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/bulk', form)
}
export const getHistory = (limit = 50) => api.get(`/history?limit=${limit}`)
export const getStats = () => api.get('/stats')

export default api
