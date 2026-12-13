import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearCreateFeedback } from '../features/employees/employeeSlice'
import { createEmployee } from '../features/employees/employeeThunks'
import './AddEmployee.css'

const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Support',
  'Marketing',
  'Sales',
  'Product Management',
  'Research and Development',
]

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  age: '',
  gender: '',
  phone: '',
  department: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}

  if (!values.firstName.trim()) {
    errors.firstName = 'First name is required.'
  }

  if (!values.lastName.trim()) {
    errors.lastName = 'Last name is required.'
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (values.age === '' || values.age === null) {
    errors.age = 'Age is required.'
  } else {
    const ageNum = Number(values.age)
    if (Number.isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum <= 0) {
      errors.age = 'Enter a valid age.'
    }
  }

  if (!values.gender) {
    errors.gender = 'Gender is required.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone is required.'
  }

  if (!values.department.trim()) {
    errors.department = 'Department is required.'
  }

  return errors
}

function AddEmployee() {
  const dispatch = useDispatch()
  const { createStatus, createError, createSuccessMessage } = useSelector(
    (state) => state.employees,
  )

  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldErrors, setFieldErrors] = useState({})

  useEffect(() => {
    return () => {
      dispatch(clearCreateFeedback())
    }
  }, [dispatch])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(clearCreateFeedback())

    const errors = validate(form)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      age: Number(form.age),
      gender: form.gender,
      phone: form.phone.trim(),
      company: {
        department: form.department.trim(),
      },
    }

    dispatch(createEmployee(payload))
      .unwrap()
      .then(() => {
        setForm(INITIAL_FORM)
        setFieldErrors({})
      })
      .catch(() => {})
  }

  const isSubmitting = createStatus === 'loading'

  return (
    <main className="add-employee">
      <h1>Add Employee</h1>
      <p className="add-employee-intro">Register a new employee record.</p>

      {createSuccessMessage && (
        <div className="add-employee-banner add-employee-banner-success" role="status">
          {createSuccessMessage}
        </div>
      )}

      {createError && (
        <div className="add-employee-banner add-employee-banner-error" role="alert">
          {createError}
        </div>
      )}

      <form className="add-employee-form" onSubmit={handleSubmit} noValidate>
        <div className="add-employee-field">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={form.firstName}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {fieldErrors.firstName && (
            <span className="add-employee-field-error">{fieldErrors.firstName}</span>
          )}
        </div>

        <div className="add-employee-field">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={form.lastName}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {fieldErrors.lastName && (
            <span className="add-employee-field-error">{fieldErrors.lastName}</span>
          )}
        </div>

        <div className="add-employee-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {fieldErrors.email && (
            <span className="add-employee-field-error">{fieldErrors.email}</span>
          )}
        </div>

        <div className="add-employee-field">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            value={form.age}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {fieldErrors.age && (
            <span className="add-employee-field-error">{fieldErrors.age}</span>
          )}
        </div>

        <div className="add-employee-field">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            name="gender"
            value={form.gender}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {fieldErrors.gender && (
            <span className="add-employee-field-error">{fieldErrors.gender}</span>
          )}
        </div>

        <div className="add-employee-field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {fieldErrors.phone && (
            <span className="add-employee-field-error">{fieldErrors.phone}</span>
          )}
        </div>

        <div className="add-employee-field">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={form.department}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {fieldErrors.department && (
            <span className="add-employee-field-error">{fieldErrors.department}</span>
          )}
        </div>

        <button type="submit" className="add-employee-submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting…' : 'Add Employee'}
        </button>
      </form>
    </main>
  )
}

export default AddEmployee