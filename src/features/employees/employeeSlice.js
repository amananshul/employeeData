import { createSlice } from '@reduxjs/toolkit'
import { createEmployee, fetchEmployees } from './employeeThunks'

const initialState = {
  serverEmployees: [],
  localEmployees: [],
  fetchStatus: 'idle',
  fetchError: null,
  createStatus: 'idle',
  createError: null,
  createSuccessMessage: null,
  lastRefreshed: null,
}

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    clearCreateFeedback(state) {
      state.createError = null
      state.createSuccessMessage = null
      if (state.createStatus !== 'loading') {
        state.createStatus = 'idle'
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.fetchStatus = 'loading'
        if (state.serverEmployees.length === 0) {
          state.fetchError = null
        }
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.fetchStatus = 'succeeded'
        state.serverEmployees = action.payload.users
        state.fetchError = null
        state.lastRefreshed = new Date().toISOString()
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        const message = action.payload || action.error.message
        if (state.serverEmployees.length > 0) {
          state.fetchStatus = 'succeeded'
          state.fetchError = message
        } else {
          state.fetchStatus = 'failed'
          state.fetchError = message
        }
      })
      .addCase(createEmployee.pending, (state) => {
        state.createStatus = 'loading'
        state.createError = null
        state.createSuccessMessage = null
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.createStatus = 'succeeded'
        state.localEmployees.push(action.payload)
        state.createSuccessMessage = 'Employee added successfully.'
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.createStatus = 'failed'
        state.createError = action.payload || action.error.message
      })
  },
})

export const { clearCreateFeedback } = employeeSlice.actions
export default employeeSlice.reducer