import './App.css'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const kpiCards = [
  { label: 'Active Services', value: '128', delta: '+4 today', tone: 'good' },
  { label: 'Open Incidents', value: '7', delta: '2 critical', tone: 'warn' },
  { label: 'Threat Events', value: '312', delta: '-18% vs avg', tone: 'good' },
  { label: 'Fleet Availability', value: '99.982%', delta: 'Within SLA', tone: 'good' },
]

const trafficData = [
  { time: '00:00', ingress: 42, egress: 28 },
  { time: '04:00', ingress: 58, egress: 37 },
  { time: '08:00', ingress: 93, egress: 55 },
  { time: '12:00', ingress: 118, egress: 74 },
  { time: '16:00', ingress: 110, egress: 68 },
  { time: '20:00', ingress: 76, egress: 44 },
]

const uptimeData = [
  { day: 'Mon', availability: 99.96 },
  { day: 'Tue', availability: 99.91 },
  { day: 'Wed', availability: 99.98 },
  { day: 'Thu', availability: 99.99 },
  { day: 'Fri', availability: 99.97 },
  { day: 'Sat', availability: 99.95 },
  { day: 'Sun', availability: 99.98 },
]

const alertBreakdown = [
  { name: 'Critical', value: 4, color: '#ff6b57' },
  { name: 'High', value: 9, color: '#ffb347' },
  { name: 'Medium', value: 18, color: '#79c0ff' },
  { name: 'Low', value: 26, color: '#4dd4ac' },
]

const regions = [
  { name: 'North Cluster', latency: '12 ms', packetLoss: '0.02%', status: 'Healthy' },
  { name: 'Central Edge', latency: '19 ms', packetLoss: '0.08%', status: 'Watch' },
  { name: 'South Gateway', latency: '27 ms', packetLoss: '0.14%', status: 'Degraded' },
  { name: 'Backup Zone', latency: '16 ms', packetLoss: '0.01%', status: 'Healthy' },
]

const incidentFeed = [
  { time: '09:41', severity: 'Critical', title: 'Database replication lag exceeded threshold', owner: 'Platform Ops' },
  { time: '09:18', severity: 'High', title: 'Repeated authentication failures from external IP block', owner: 'Security Ops' },
  { time: '08:52', severity: 'Medium', title: 'Object storage node nearing 78% capacity', owner: 'Storage Team' },
  { time: '08:11', severity: 'Low', title: 'Certificate renewal validation queued', owner: 'Automation' },
]

const serviceTable = [
  { name: 'API Gateway', status: 'Operational', uptime: '99.99%', response: '142 ms' },
  { name: 'Identity Service', status: 'Operational', uptime: '99.97%', response: '184 ms' },
  { name: 'Telemetry Pipeline', status: 'Degraded', uptime: '99.84%', response: '318 ms' },
  { name: 'Object Storage', status: 'Operational', uptime: '99.98%', response: '88 ms' },
  { name: 'Threat Detection', status: 'Investigating', uptime: '99.89%', response: '267 ms' },
]

const threatTrends = [
  { hour: '06', blocked: 14, suspicious: 21 },
  { hour: '09', blocked: 26, suspicious: 31 },
  { hour: '12', blocked: 33, suspicious: 39 },
  { hour: '15', blocked: 29, suspicious: 35 },
  { hour: '18', blocked: 18, suspicious: 25 },
  { hour: '21', blocked: 11, suspicious: 19 },
]

function statusClass(status) {
  const toneMap = {
    Operational: 'ok',
    Healthy: 'ok',
    Watch: 'watch',
    Degraded: 'risk',
    Investigating: 'risk',
  }

  return toneMap[status] ?? 'neutral'
}

function App() {
  return (
    <main className="dashboard-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Operations Monitoring Dashboard</p>
          <h1>Unified visibility for infrastructure, service health, and security events.</h1>
          <p className="hero-copy">
            A mock NOC/SOC interface with live-style telemetry, incident tracking, and operational
            summaries built for monitoring-heavy environments.
          </p>
        </div>
        <div className="hero-aside">
          <div className="signal-ring">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-meta">
            <p>Environment</p>
            <strong>Production Monitoring Grid</strong>
            <small>Last refresh: 15 seconds ago</small>
          </div>
        </div>
      </section>

      <section className="kpi-grid">
        {kpiCards.map((card) => (
          <article key={card.label} className={`panel metric-card ${card.tone}`}>
            <p>{card.label}</p>
            <h2>{card.value}</h2>
            <span>{card.delta}</span>
          </article>
        ))}
      </section>

      <section className="main-grid">
        <article className="panel chart-panel wide">
          <div className="panel-header">
            <div>
              <p className="section-label">Traffic Overview</p>
              <h3>Ingress vs Egress</h3>
            </div>
            <div className="legend">
              <span><i className="dot ingress" /> Ingress</span>
              <span><i className="dot egress" /> Egress</span>
            </div>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="ingressFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#52b6ff" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#52b6ff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="egressFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#4dd4ac" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#4dd4ac" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#24344b" />
                <XAxis dataKey="time" stroke="#8da8c5" />
                <YAxis stroke="#8da8c5" />
                <Tooltip />
                <Area type="monotone" dataKey="ingress" stroke="#52b6ff" fill="url(#ingressFill)" strokeWidth={2} />
                <Area type="monotone" dataKey="egress" stroke="#4dd4ac" fill="url(#egressFill)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel chart-panel">
          <div className="panel-header">
            <div>
              <p className="section-label">Alert Distribution</p>
              <h3>Severity Mix</h3>
            </div>
          </div>
          <div className="chart-wrap compact">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={alertBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {alertBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="stack-list">
              {alertBreakdown.map((item) => (
                <div key={item.name} className="stack-item">
                  <span><i className="dot" style={{ background: item.color }} /> {item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="panel table-panel">
          <div className="panel-header">
            <div>
              <p className="section-label">Regional Health</p>
              <h3>Latency and Packet Loss</h3>
            </div>
          </div>
          <div className="table-list">
            {regions.map((region) => (
              <div key={region.name} className="table-row">
                <div>
                  <strong>{region.name}</strong>
                  <span>{region.latency} latency</span>
                </div>
                <div>
                  <span>{region.packetLoss} loss</span>
                  <mark className={statusClass(region.status)}>{region.status}</mark>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel chart-panel">
          <div className="panel-header">
            <div>
              <p className="section-label">Service Availability</p>
              <h3>Weekly Uptime</h3>
            </div>
          </div>
          <div className="chart-wrap compact">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={uptimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#24344b" />
                <XAxis dataKey="day" stroke="#8da8c5" />
                <YAxis domain={[99.8, 100]} stroke="#8da8c5" />
                <Tooltip />
                <Line type="monotone" dataKey="availability" stroke="#f9d66b" strokeWidth={3} dot={{ fill: '#f9d66b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel feed-panel wide">
          <div className="panel-header">
            <div>
              <p className="section-label">Incident Feed</p>
              <h3>Recent Events</h3>
            </div>
          </div>
          <div className="feed-list">
            {incidentFeed.map((item) => (
              <div key={`${item.time}-${item.title}`} className="feed-item">
                <div className="feed-time">{item.time}</div>
                <div className="feed-content">
                  <span className={`severity ${item.severity.toLowerCase()}`}>{item.severity}</span>
                  <strong>{item.title}</strong>
                  <small>{item.owner}</small>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel chart-panel">
          <div className="panel-header">
            <div>
              <p className="section-label">Security Events</p>
              <h3>Blocked vs Suspicious</h3>
            </div>
          </div>
          <div className="chart-wrap compact">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={threatTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#24344b" />
                <XAxis dataKey="hour" stroke="#8da8c5" />
                <YAxis stroke="#8da8c5" />
                <Tooltip />
                <Bar dataKey="blocked" fill="#ff6b57" radius={[4, 4, 0, 0]} />
                <Bar dataKey="suspicious" fill="#79c0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="panel service-panel">
        <div className="panel-header">
          <div>
            <p className="section-label">Service Status</p>
            <h3>Operational Snapshot</h3>
          </div>
        </div>
        <div className="service-table">
          <div className="service-head">
            <span>Service</span>
            <span>Status</span>
            <span>Uptime</span>
            <span>Response</span>
          </div>
          {serviceTable.map((service) => (
            <div key={service.name} className="service-row">
              <span>{service.name}</span>
              <mark className={statusClass(service.status)}>{service.status}</mark>
              <span>{service.uptime}</span>
              <span>{service.response}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
