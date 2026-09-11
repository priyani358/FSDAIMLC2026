import './App.css'
import ICard from './components/ICard'

function App() {
  const students = [
    {
      id: 1,
      name: 'PRIYANI PANCHAL',
      rollNo: '2400321530150',
      branch: 'CSE-AIML',
      year: '3rd Year',
      batch: '2024-2028',
      imageUrl: 'https://i.pravatar.cc/280?img=1'
    },
    {
      id: 2,
      name: 'RAHUL SHARMA',
      rollNo: '2400321530151',
      branch: 'CSE-AIML',
      year: '3rd Year',
      batch: '2024-2028',
      imageUrl: 'https://i.pravatar.cc/280?img=2'
    },
    {
      id: 3,
      name: 'ANJALI VERMA',
      rollNo: '2400321530152',
      branch: 'CSE-AIML',
      year: '3rd Year',
      batch: '2024-2028',
      imageUrl: 'https://i.pravatar.cc/280?img=3'
    },
    {
      id: 4,
      name: 'ARJUN PATEL',
      rollNo: '2400321530153',
      branch: 'CSE-AIML',
      year: '3rd Year',
      batch: '2024-2028',
      imageUrl: 'https://i.pravatar.cc/280?img=4'
    },
    {
      id: 5,
      name: 'NEHA GUPTA',
      rollNo: '2400321530154',
      branch: 'CSE-AIML',
      year: '3rd Year',
      batch: '2024-2028',
      imageUrl: 'https://i.pravatar.cc/280?img=5'
    },
    {
      id: 6,
      name: 'VIKRAM SINGH',
      rollNo: '2400321530155',
      branch: 'CSE-AIML',
      year: '3rd Year',
      batch: '2024-2028',
      imageUrl: 'https://i.pravatar.cc/280?img=6'
    }
  ]

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1e3c72', margin: '0 0 10px 0' }}>
          ABES ENGINEERING COLLEGE
        </h1>
        <p style={{ fontSize: '16px', color: '#666', margin: '0' }}>
          Student Identity Cards Gallery
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        {students.map((student) => (
          <div
            key={student.id}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <ICard
              name={student.name}
              rollNo={student.rollNo}
              branch={student.branch}
              year={student.year}
              batch={student.batch}
              imageUrl={student.imageUrl}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
