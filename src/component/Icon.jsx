const paths = {
  left: 'M19 12H5m6-6-6 6 6 6',
  right: 'M5 12h14m-6-6 6 6-6 6',
  prev: 'M14 7l-5 5 5 5',
  next: 'M10 7l5 5-5 5',
  out: 'M6 18 18 6M8 6h10v10',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 8h16M4 16h16',
  play: 'M8 5.5v13l11-6.5z',
  pause: 'M9 6v12M15 6v12',
  youtube: 'M3 8.500a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9.500v5l4.500-2.500z',
  tiktok: 'M13 4v11a3.500 3.500 0 1 1-3.500-3.500M13 4c.3 2.800 2 4.500 5 4.700',
  instagram: 'M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM15.500 12a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0zM16.800 7.200h.01',
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
