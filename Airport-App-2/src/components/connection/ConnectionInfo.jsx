import React from 'react';
import './ConnectionInfo.css';

const ConnectionInfo = () => {
  return (
    <div className="connection-card">
      <h3>Your Current Connection</h3>

      <div className="info-row">
        <div>
          <p className="label">IP Address</p>
          <p className="value">192.168.1.1</p>
        </div>
        <div>
          <p className="label">ISP</p>
          <p className="value">Starlink</p>
        </div>
      </div>

      <div className="divider"></div>

      <div className="info-row">
        <div>
          <p className="label">Latitude</p>
          <p className="value">37.9824° N</p>
        </div>
        <div>
          <p className="label">Longitude</p>
          <p className="value">122.0259° W</p>
        </div>
      </div>

      <div className="divider"></div>

      <div className="info-row">
        <div>
          <p className="label">City</p>
          <p className="value">San Francisco</p>
        </div>
        <div>
          <p className="label">Country</p>
          <p className="value">USA</p>
        </div>
      </div>
    </div>
  );
};

export default ConnectionInfo;
