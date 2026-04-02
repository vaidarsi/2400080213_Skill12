import { useState } from 'react'
import AddStudent from './AddStudent.jsx'
import StudentList from './StudentList.jsx'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('list')
  const [refresh, setRefresh] = useState(false)

  const handleStudentAdded = () => {
    setRefresh(!refresh)
    setActiveTab('list')
  }

  return (
    <div className="app-bg">
      <div className="main-container">
        <h1 className="main-title">Student Management System</h1>

        <div className="tab-buttons">
          <button
            className={activeTab === 'list' ? 'tab active-tab' : 'tab'}
            onClick={() => setActiveTab('list')}
          >
            Student List
          </button>

          <button
            className={activeTab === 'add' ? 'tab active-tab' : 'tab'}
            onClick={() => setActiveTab('add')}
          >
            Add Student
          </button>
        </div>

        <hr />

        {activeTab === 'list' ? (
          <>
            <StudentList refresh={refresh} />
            <div className="center-btn">
              <button className="add-new-btn" onClick={() => setActiveTab('add')}>
                Add New Student
              </button>
            </div>
          </>
        ) : (
          <AddStudent onStudentAdded={handleStudentAdded} />
        )}
      </div>
    </div>
  )
}

export default App