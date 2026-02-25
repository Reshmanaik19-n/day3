'use client';
import { useState } from 'react';

export default function Page() {
  const [age, setAge] = useState('');

  return (
    <div>
      <input 
        type="number"
        onChange={(e) => setAge(e.target.value)}
      />

      {age && (
        <h2>
          {age >= 18 ? 'Adult' : 'Minor'}
        </h2>
      )}
    </div>
  );
}