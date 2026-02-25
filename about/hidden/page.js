'use client';
import { useState } from 'react';

export default function Page() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <h2>Welcome Participants!</h2>}
    </div>
  );
}