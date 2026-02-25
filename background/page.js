'use client';
import { useState } from 'react';

export default function Page() {
  const [color, setColor] = useState('red');

  return (
    <div style={{ backgroundColor: color, height: '100vh' }}>
      <button onClick={() => 
        setColor(color === 'red' ? 'yellow' : 'red')
      }>
        Change Color
      </button>
    </div>
  );
}