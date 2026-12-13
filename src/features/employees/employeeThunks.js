import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  createEmployee as createEmployeeApi,
  fetchEmployees as fetchEmployeesApi,
} from '../../services/employeeService'

export const fetchEmployees = createAsyncThunk(
  'employees/fetchEmployees',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchEmployeesApi()
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch employees'
      return rejectWithValue(message)
    }
  },
  {
    condition: (_, { getState }) => {
      const { fetchStatus } = getState().employees
      return fetchStatus !== 'loading'
    },
  },
)

export const createEmployee = createAsyncThunk(
  'employees/createEmployee',
  async (employeePayload, { rejectWithValue }) => {
    try {
      return await createEmployeeApi(employeePayload)
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to add employee'
      return rejectWithValue(message)
    }
  },
  {
    condition: (_, { getState }) => {
      const { createStatus } = getState().employees
      return createStatus !== 'loading'
    },
  },
)