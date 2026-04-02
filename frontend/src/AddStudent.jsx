import { useState } from 'react'
import axios from 'axios'

function AddStudent({ onStudentAdded }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name || !email || !course) {
      alert('Please fill all fields')
      return
    }

    try {
      await axios.post('http://localhost:8080/students', {
        name,
        email,
        course
      })

      alert('Student added successfully')
      setName('')
      setEmail('')
      setCourse('')

      if (onStudentAdded) {
        onStudentAdded()
      }
    } catch (error) {
      console.error(error)
      alert('Error adding student')
    }
  }

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <br /><br />

        <button type="submit">Save Student</button>
      </form>
    </div>
  )
}

export default AddStudent