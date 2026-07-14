import Sidebar from '../components/Sidebar'
import Card from '../components/Card'

function Dashboard() {
  return (
    <div style={{display: 'flex'}}>
      <Sidebar />
      <div style={{padding: '20px', flex: 1}}>
        <h2>Admin Dashboard</h2>
        <div style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
          <Card title="Total Students" value="250" />
          <Card title="Total Companies" value="40" />
          <Card title="Placements" value="120" />
        </div>
      </div>
    </div>
  )
}
export default Dashboard