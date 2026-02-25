'use client';
import { useState } from 'react';

export default function Page() {
  const [status, setStatus] = useState(false);

  return (
    <div>
      <button onClick={() => setStatus(!status)}>
        {status ? 'ON' : 'OFF'}
      </button>
    </div>
  );
}