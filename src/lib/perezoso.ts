import { createElement, lazy, Suspense, type ComponentType } from 'react'

// Carga un dibujo, escena o juego solo cuando se va a mostrar, para que la app abra rápido.
// Mientras llega, muestra un aviso corto en el mismo lugar.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function perezoso(cargar: () => Promise<{ default: ComponentType<any> }>): ComponentType<any> {
  const L = lazy(cargar)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const C = (props: any) =>
    createElement(Suspense, { fallback: createElement('div', { className: 'p-6 text-center text-sm opacity-60' }, 'Cargando…') }, createElement(L, props))
  return C
}
