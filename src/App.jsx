
import { useState } from 'react'
import './App.css'
import LoginPage from './component/LoginPage'
import StudentList from './component/StudenList'

function App() {
  const [studentdata, setStudentData]= useState([])
  

  return (
    <>
      <LoginPage setStudentData={setStudentData}></LoginPage>
      <StudentList studentdata={studentdata} setStudentData={setStudentData} ></StudentList>
    </>
  )
}

export default App
