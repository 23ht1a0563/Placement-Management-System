import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Login() {
  const [role, setRole] = useState('student')
  const navigate = useNavigate()

  const handleLogin = () => {
    if(role === 'student') {
      navigate('/dashboard')
    } else {
      navigate('/dashboard') // ippudu admin ki kuda dashboard ke pampisthunam
    }
  }

  return (
    <div style={{display: 'flex', justifyContent: 'center', marginTop: '80px'}}>
      <div style={{border: '1px solid #ccc', padding: '30px', borderRadius: '8px', width: '350px', boxShadow: '0 2px 10px #ddd'}}>
        <h2 style={{textAlign: 'center', marginBottom: '20px'}}>Login</h2>
        
        <label>Select Role:</label>
        <select 
          value={role} 
          onChange={(e)=>setRole(e.target.value)} 
          style={{width: '100%', padding: '10px', marginBottom: '15px', marginTop: '5px'}}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <label>Username:</label>
        <input 
          type="text" 
          placeholder="Enter Username" 
          style={{width: '100%', padding: '10px', marginBottom: '15px', marginTop: '5px'}} 
        />

        <label>Password:</label>
        <input 
          type="password" 
          placeholder="Enter Password" 
          style={{width: '100%', padding: '10px', marginBottom: '20px', marginTop: '5px'}} 
        />

        <button 
          onClick={handleLogin} 
          style={{background: '#2563eb', color: 'white', width: '100%', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px'}}
        >
          Login
        </button>
      </div>
    </div>
  )
}
export default Login