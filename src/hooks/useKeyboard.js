import { useEffect, useMemo, useState } from 'react';

export default function useKeyboard() {
  const [pressed, setPressed] = useState({ left: false, right: false });

  useEffect(() => {
    const handleKey = (event, isDown) => {
      if (event.code === 'ArrowLeft' || event.code === 'KeyA') {
        setPressed((current) => ({ ...current, left: isDown }));
      }
      if (event.code === 'ArrowRight' || event.code === 'KeyD') {
        setPressed((current) => ({ ...current, right: isDown }));
      }
    };

    const down = (event) => handleKey(event, true);
    const up = (event) => handleKey(event, false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  return useMemo(() => pressed, [pressed]);
}
