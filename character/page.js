'use client';
import { useState } from 'react';

export default function Page() {
  const [text, setText] = useState('');

  return (
    <div>
      <textarea 
        onChange={(e) => setText(e.target.value)}
      />
      <p>Characters: {text.length}</p>
    </div>
  );
}