export default function App() {
  return (
    <main className="page">
      <div className="card">
        <span className="tag">React + Vite</span>
        <h1>App 3</h1>
        <p>Este site está publicado em um NGINX estático na raiz <strong>/</strong>.</p>
        <ul>
          <li>Acesso direto: <code>http://localhost:8083/</code></li>
          <li>Acesso via proxy: <code>https://localhost:8443/app3</code></li>
        </ul>
      </div>
    </main>
  )
}
