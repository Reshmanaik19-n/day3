'use client';
import { useState } from 'react';

export default function Page() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <input type={show ? 'text' : 'password'} />
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}