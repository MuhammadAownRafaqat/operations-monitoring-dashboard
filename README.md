# Operations Monitoring Dashboard

`operations-monitoring-dashboard` is a frontend monitoring interface built with React and Vite. It presents mock NOC/SOC-style telemetry through charts, status cards, incident feeds, regional health summaries, and service availability views.

## Features

- Monitoring-focused dashboard layout
- Mock operational and security data
- Traffic, uptime, alert, and event visualizations
- Service status and incident feed sections
- Responsive design for desktop and mobile

## Stack

- React
- Vite
- Recharts
- CSS

## Run Locally

1. Clone the repository and enter the folder:

   ```powershell
   git clone <your-repo-url>
   cd operations-monitoring-dashboard
   ```

2. Install dependencies:

   ```powershell
   npm install
   ```

3. Start the development server:

   ```powershell
   npm run dev
   ```

4. Open the local URL shown by Vite in your terminal.

## Build

```powershell
npm run build
```

## Project Sections

- Executive monitoring summary
- Traffic overview
- Alert severity breakdown
- Regional health panel
- Weekly uptime chart
- Incident feed
- Security event chart
- Service status table

## Notes

- All data in the dashboard is mock data
- No backend or external API is required
- The project can be deployed as a static frontend
