export default function Container({ children }) {
  return (
    <div
      style={{
        maxWidth: 800,
        margin: '40px auto',
        background: 'white',
        padding: 24,
        borderRadius: 6,
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
      }}
    >
      {children}
    </div>
  )
}
