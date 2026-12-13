import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
})

export async function fetchEmployees() {
  const response = await api.get('/users', { params: { limit: 0 } })
  return response.data
}

export async function createEmployee(employee) {
  const response = await api.post('/users/add', employee)
  return response.data
}