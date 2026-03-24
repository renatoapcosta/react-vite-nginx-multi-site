export default function App() {
  return (
    <main className="page">
      <div className="card">
        <span className="tag">React + Vite</span>
        <h1>App 1</h1>
        <p>Este site está publicado em um NGINX estático no caminho <strong>/app1</strong>.</p>
        <ul>
          <li>Acesso direto: <code>http://localhost:8081/app1</code></li>
          <li>Acesso via proxy: <code>https://localhost:8443/app1</code></li>
        </ul>
      </div>
    </main>
  )
}
