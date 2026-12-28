
import './App.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">SOVARA</h2>

      <p className="menu-label">MENU</p>

      <nav>
        <a className="active" href="#">Dashboard</a>
        <a href="#">Transactions</a>
        <a href="#">Analytics</a>
        <a href="#">Risk Analysis</a>
        <a href="#">Settings</a>
      </nav>

      <div className="sidebar-footer">
        Financial Intelligence
      </div>
    </aside>
  )
}

function App() {
  return (
    <div className="app">
      <Sidebar />

      
<main className="main-content">
  <h1>Overview</h1>
  <p>Your financial intelligence dashboard.</p>

  <section className="stats-grid">

    <div className="stat-card">
      <p>TOTAL INCOME</p>
      <h2>₹85,000</h2>
      <span>Illustrative data</span>
    </div>

    <div className="stat-card">
      <p>TOTAL EXPENSES</p>
      <h2>₹42,500</h2>
      <span>Illustrative data</span>
    </div>

    <div className="stat-card">
      <p>NET SAVINGS</p>
      <h2>₹42,500</h2>
      <span>Illustrative data</span>
    </div>

    <div className="stat-card">
      <p>RISK SCORE</p>
      <h2>Low</h2>
      <span>Demo indicator</span>
    </div>

  </section>
</main>
    
    </div>
  )
}

export default App
