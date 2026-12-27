import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";

// Drawer de navegación para móvil. Recibe los mega-menús (uno por silo activo)
// y los enlaces primarios, ya derivados de la taxonomía (props serializadas).
export default function MobileDrawer({ menus = [], links = [] }) {
  const [open, setOpen] = useState(false);
  const abrir = useRef(null);
  const cerrar = useRef(null);

  // El scroll se bloquea en <html>: hacerlo en <body> descoloca la cabecera fija.
  useEffect(() => {
    if (!open) return;
    const boton = abrir.current;
    const tecla = (e) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", tecla);
    cerrar.current?.focus();
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", tecla);
      boton?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button
        ref={abrir}
        type="button"
        aria-label="Abrir menú"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-lg text-ink hover:bg-paper-200"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* En <body> y no aquí: el desenfoque de la cabecera (backdrop-filter) encierra
          todo lo «fixed» que tenga dentro y el menú se quedaba en 64 px de alto. */}
      {open && createPortal(
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-surface shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 h-16 border-b border-line">
              <span className="font-semibold text-ink">Menú</span>
              <button ref={cerrar} type="button" aria-label="Cerrar menú" onClick={() => setOpen(false)} className="w-11 h-11 -mr-2 inline-flex items-center justify-center rounded-lg hover:bg-paper-200">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
              {menus.map((menu) => (
                <div key={menu.id} className="space-y-5">
                  <a href={menu.path} className="block font-semibold text-lg text-ink">
                    {menu.label}
                  </a>
                  {menu.columns.map((col) => (
                    <div key={col.title}>
                      <p className="text-sm text-ink-500">{col.title}</p>
                      <ul>
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <a
                              href={l.href}
                              className={"flex items-center min-h-11 leading-snug " + (l.more ? "text-brand-700 font-semibold" : "text-ink hover:text-brand-700")}
                            >
                              {l.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}

              <div className="pt-3 border-t border-line">
                <ul>
                  {links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="flex items-center min-h-11 font-semibold text-ink hover:text-brand-700">{l.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}