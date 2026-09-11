import React from 'react'

function ICard({ name = 'PRIYANI PANCHAL', rollNo = '2400321530150', branch = 'CSE-AIML', year = '3rd Year', batch = '2024-2028', imageUrl = 'https://via.placeholder.com/280x180?text=Student+Photo' }) {
  return (
    <div
      style={{
        width: '280px',
        height: '420px',
        margin: '50px auto',
        border: 'none',
        borderRadius: '16px',
        padding: '0',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: 'white',
        boxShadow: '0 10px 35px rgba(0, 0, 0, 0.2)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Header Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
          color: 'white',
          textAlign: 'center',
          padding: '20px 15px',
          borderBottom: '4px solid #d4af37'
        }}
      >
        <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700', letterSpacing: '0.5px' }}>
          ABES ENGINEERING
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '12px', fontWeight: '300' }}>
          GHAZIABAD, U.P.
        </p>
      </div>

      {/* Photo Section - Portrait */}
      <div
        style={{
          width: '100%',
          height: '180px',
          backgroundColor: '#f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderBottom: '2px solid #e0e0e0'
        }}
      >
        <img
          src={imageUrl}
          alt="Student Photo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </div>

      {/* Details Section */}
      <div
        style={{
          padding: '16px 14px',
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <h3
            style={{
              margin: '0 0 12px 0',
              color: '#1e3c72',
              fontSize: '15px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.3px'
            }}
          >
            {name}
          </h3>

          <div style={{ fontSize: '11px', lineHeight: '1.8', color: '#333' }}>
            <div style={{ marginBottom: '6px' }}>
              <span style={{ fontWeight: '600', color: '#2a5298' }}>Roll No:</span> {rollNo}
            </div>
            <div style={{ marginBottom: '6px' }}>
              <span style={{ fontWeight: '600', color: '#2a5298' }}>Branch:</span> {branch}
            </div>
            <div style={{ marginBottom: '6px' }}>
              <span style={{ fontWeight: '600', color: '#2a5298' }}>Year:</span> {year}
            </div>
            <div>
              <span style={{ fontWeight: '600', color: '#2a5298' }}>Batch:</span> {batch}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: '2px solid #e0e0e0',
            paddingTop: '10px',
            textAlign: 'center',
            fontSize: '9px',
            fontWeight: '600',
            color: '#666',
            marginTop: '10px'
          }}
        >
          STUDENT IDENTITY CARD
        </div>
      </div>
    </div>
  )
}

export default ICard
