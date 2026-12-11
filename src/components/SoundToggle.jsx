import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isSoundOn, setSoundOn, play } from '../lib/sound.js';

export default function SoundToggle() {
  const [on, setOn] = useState(isSoundOn());
  const toggle = () => {
    setSoundOn(!on);
    setOn(!on);
    if (!on) play('click');
  };
  return (
    <button
      onClick={toggle}
      className="btn-ghost !px-3 !py-2 text-sm"
      aria-pressed={on}
      aria-label={on ? 'ध्वनि बंद करें' : 'ध्वनि चालू करें'}
      title={on ? 'Sound ON' : 'Sound OFF'}
    >
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
      <span className="hidden sm:inline">{on ? 'ध्वनि चालू' : 'ध्वनि बंद'}</span>
    </button>
  );
}
