function Navbar() {
  return (
    <nav style={{background: '#2563eb', color: 'white', padding: '15px', display: 'flex', justifyContent: 'space-between'}}>
      <h2>Placement Management System</h2>
      <div style={{display: 'flex', gap: '15px'}}>
        <a href="/" style={{color: 'white'}}>Home</a>
        <a href="/dashboard" style={{color: 'white'}}>Dashboard</a>
        <a href="/login" style={{color: 'white'}}>Login</a>
      </div>
    </nav>
  )
}
export default Navbar