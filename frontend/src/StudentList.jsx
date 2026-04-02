import { useEffect, useState } from 'react'
import axios from 'axios'

function StudentList({ refresh }) {
  const [students, setStudents] = useState([])

  useEffect(() => {
    fetchStudents()
  }, [refresh])

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:8080/students')
      setStudents(response.data)
    } catch (error) {
      console.error(error)
      alert('Error fetching students')
    }
  }

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`)
      fetchStudents()
    } catch (error) {
      console.error(error)
      alert('Error deleting student')
    }
  }

  return (
    <div>
      <h2>Student List</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5">No students available</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>
                  <button>Edit</button>
                  <button onClick={() => deleteStudent(student.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default StudentList