import { useState } from 'react';
import { applySkin, currentSkin, layouts, themes, type Skin, type SkinKind } from '../skins';

function Picker({ kind, label, options }: { kind: SkinKind; label: string; options: Skin[] }) {
  const [value, setValue] = useState(() => currentSkin(kind));
  const note = options.find((o) => o.id === value)?.note;
  return (
    <label className="skin-switcher__field">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          applySkin(kind, e.target.value);
        }}
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
          </option>
        ))}
      </select>
      <small>{note}</small>
    </label>
  );
}

/** The spike's control panel: two dropdowns, each swapping one CSS file. */
export function SkinSwitcher() {
  const [open, setOpen] = useState(true);
  return (
    <aside className={`skin-switcher${open ? ' is-open' : ''}`} aria-label="Theme switcher">
      <button className="skin-switcher__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide' : 'Theme'}
      </button>
      {open && (
        <div className="skin-switcher__body">
          <Picker kind="theme" label="Theme (colors and fonts)" options={themes} />
          <Picker kind="layout" label="Layout (spacing and density)" options={layouts} />
          <p className="skin-switcher__links">
            <a href="#/">Home</a> · <a href="#/tokens">Token reference</a>
          </p>
        </div>
      )}
    </aside>
  );
}
