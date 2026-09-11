import React from 'react'

function ICard() {
  return (
    <div
      style={{
        width: '350px',
        height: '210px',
        margin: '50px auto',
        border: '2px solid black',
        borderRadius: '12px',
        padding: '15px',
        fontFamily: 'Arial',
        backgroundColor: 'white',
        boxShadow: '5px 5px 15px gray'
      }}
    >
      
      <div
        style={{
          backgroundColor: 'red',
          color: 'white',
          textAlign: 'center',
          padding: '8px',
          borderRadius: '8px 8px 0 0'
        }}
      >
        <h2 style={{ margin: '0', fontSize: '20px' }}>
          ABES ENGINEERING COLLEGE
        </h2>

        <p style={{ margin: '3px 0', fontSize: '11px' }}>
          GHAZIABAD, UTTAR PRADESH
        </p>
      </div>

      
      <div
        style={{
          display: 'flex',
          marginTop: '12px',
          gap: '15px'
        }}
      >
        
        <div
          style={{
            width: '75px',
            height: '90px',
            border: '2px solid #555',
            backgroundColor: '#ddd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px'
          }}
        >
          PHOTO
        </div>

        
        <div>
          <h3 style={{ margin: '0 0 8px', color: '#6b1e1e' }}>
            PRIYANI PANCHAL
          </h3>

          <p style={{ margin: '5px 0' }}>
            <b>Roll No:</b> 2400321530150
          </p>

          <p style={{ margin: '5px 0' }}>
            <b>Branch:</b> CSE-AIML
          </p>

          <p style={{ margin: '5px 0' }}>
            <b>Year:</b> 3rd Year
          </p>

          <p style={{ margin: '5px 0' }}>
            <b>Batch:</b> 2024-2028
          </p>
        </div>
      </div>

      
      <div
        style={{
          marginTop: '10px',
          borderTop: '1px solid #aaa',
          paddingTop: '5px',
          textAlign: 'center',
          fontSize: '11px'
        }}
      >
        <b>IDENTITY CARD</b> | ABES Engineering College
      </div>
    </div>
  )
}

export default ICard
