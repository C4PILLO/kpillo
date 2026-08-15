import { useState } from "react";
import { nav, site } from "../data/site";

type Props = {
  currentPath: string;
};

export default function MobileNav({ currentPath }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav-root">
      <button
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Cerrar" : "Menú"}
      </button>
      {open ? (
        <nav id="mobile-nav" className="mobile-panel" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={currentPath === item.href ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
          <a className="btn btn-primary" href="/contacto">
            {site.ctaPrimary}
          </a>
        </nav>
      ) : null}
    </div>
  );
}
