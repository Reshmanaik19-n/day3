'use client';
import { useState } from 'react';

export default function Page() {
  const [name, setName] = useState('');

  return (
    <div>
      <input 
        type="text"
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <h2>Hello, {name}</h2>
    </div>
  );
}