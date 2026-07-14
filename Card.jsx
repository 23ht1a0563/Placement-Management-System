function Card({title, value}) {
  return (
    <div style={{border: '1px solid #ccc', borderRadius: '8px', padding: '20px', width: '200px', boxShadow: '2px 2px 5px #ddd'}}>
      <h4>{title}</h4>
      <p style={{fontSize: '24px', fontWeight: 'bold'}}>{value}</p>
    </div>
  )
}
export default Card