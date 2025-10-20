interface UIProps {
  pettedCount: number
}

function UI({ pettedCount }: UIProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: '20px',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        pointerEvents: 'none',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
      }}
    >
      <h1 style={{ fontSize: '36px', margin: '0 0 10px 0' }}>
        🐴 3D Pony Petting Zoo 🐴
      </h1>
      <div style={{ fontSize: '18px', marginBottom: '10px' }}>
        <p style={{ margin: '5px 0' }}>
          Click on the ponies to pet them!
        </p>
        <p style={{ margin: '5px 0' }}>
          Use your mouse to rotate, zoom, and pan around the zoo
        </p>
      </div>
      <div
        style={{
          fontSize: '24px',
          fontWeight: 'bold',
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '10px 20px',
          borderRadius: '10px',
          display: 'inline-block',
        }}
      >
        Ponies Petted: {pettedCount} / 7
      </div>
      {pettedCount === 7 && (
        <div
          style={{
            marginTop: '20px',
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#ffd700',
            animation: 'pulse 1s infinite',
          }}
        >
          🎉 You petted all the ponies! 🎉
        </div>
      )}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
        `}
      </style>
    </div>
  )
}

export default UI
