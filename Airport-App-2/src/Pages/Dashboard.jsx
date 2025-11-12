import React from 'react'
import ConnectionInfo from '../components/connection/ConnectionInfo'
import '../styles/Dashboard.css'

const Dashboard = () => {
  return (
    <div className='dashboard_div'>
      <h1>Live Aviation and Network Dashboard</h1>
      <div className='dashboard_content'>
        <div className='connection_info_section'>
          <ConnectionInfo />
        </div>
        <div className='map_section'>

        </div>
      </div>
    </div>
  )
}

export default Dashboard