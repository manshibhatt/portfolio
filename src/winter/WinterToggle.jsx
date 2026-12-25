import { Snowflake } from 'lucide-react';

const WinterToggle = ({ isWinter, onToggle }) => (
  <button
    type="button"
    className="winter-toggle glass"
    onClick={onToggle}
    aria-pressed={isWinter}
    aria-label="Winter theme"
    title={isWinter ? 'Turn off winter theme' : 'Turn on winter theme'}
  >
    <Snowflake size={18} aria-hidden="true" />
    <span className="winter-toggle-text">Snow {isWinter ? 'on' : 'off'}</span>
  </button>
);

export default WinterToggle;
