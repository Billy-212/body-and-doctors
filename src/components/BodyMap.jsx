// The body is drawn by hand with simple SVG shapes (no external images).
// It is a front view, so the person's right side is on the LEFT of the screen.

// Draws one long bone: a thin shaft with two round knobs at each end.
function bone(x, top, length) {
  const bottom = top + length
  return `M${x - 2.5} ${top + 6} a4 4 0 1 1 2.5 -6 a4 4 0 1 1 2.5 6 V${bottom - 6}
    a4 4 0 1 1 -2.5 6 a4 4 0 1 1 -2.5 -6 Z`
}

const shapes = {
  brain: <ellipse cx="120" cy="37" rx="21" ry="14" />,
  eyes: (
    <>
      <ellipse cx="111" cy="59" rx="5.5" ry="3.5" />
      <ellipse cx="129" cy="59" rx="5.5" ry="3.5" />
    </>
  ),
  teeth: <rect x="111" y="75" width="18" height="6" rx="3" />,
  lungs: (
    <>
      <path d="M112 128 C94 126 84 150 84 186 C96 192 110 188 112 180 Z" />
      <path d="M128 128 C146 126 156 150 156 186 C144 192 130 188 128 180 Z" />
    </>
  ),
  heart: <path d="M126 184 C108 170 112 152 124 157 C134 148 146 162 126 184 Z" />,
  liver: <path d="M86 196 C100 190 122 192 126 200 C120 214 100 222 87 218 Z" />,
  stomach: <path d="M131 196 C150 192 157 206 149 219 C141 229 126 226 124 218 C134 217 134 208 131 196 Z" />,
  kidneys: (
    <>
      <ellipse cx="94" cy="237" rx="7" ry="11" />
      <ellipse cx="146" cy="233" rx="7" ry="11" />
    </>
  ),
  intestines: (
    <>
      <rect x="101" y="230" width="38" height="44" rx="13" />
      <path className="organ__detail" d="M109 240 h20 a5 5 0 0 1 0 10 h-18 a5 5 0 0 0 0 10 h20" />
    </>
  ),
  bones: (
    <>
      <path d={bone(105, 312, 66)} />
      <path d={bone(135, 312, 66)} />
      <path d={bone(105, 388, 62)} />
      <path d={bone(135, 388, 62)} />
    </>
  ),
  // The skin is the whole outline of the body, so it is drawn first (at the back).
  skin: (
    <>
      <path
        d="M108 86 h24 v18 C150 110 172 110 178 130 L196 262 C198 276 184 278 181 266
           L163 164 L160 256 C164 290 154 380 148 462 h-22 L121 300 h-2 L114 462 h-22
           C86 380 76 290 80 256 L77 164 L59 266 C56 278 42 276 44 262 L62 130
           C68 110 90 110 108 104 Z"
      />
      <ellipse cx="120" cy="54" rx="31" ry="38" />
    </>
  ),
}

const drawingOrder = [
  'skin', 'bones', 'kidneys', 'intestines', 'lungs', 'liver',
  'stomach', 'heart', 'brain', 'eyes', 'teeth',
]

// For the mouse and touch. The organ buttons next to the map do the same job for
// keyboards and screen readers, so the map is hidden from them.
export default function BodyMap({ organs, selectedId, onSelect }) {
  return (
    <svg className="body-map" viewBox="30 8 180 464" aria-hidden="true">
      {drawingOrder.map((id) => {
        const organ = organs.find((item) => item.id === id)
        return (
          <g
            key={id}
            className={`organ organ--${id} ${id === selectedId ? 'organ--selected' : ''}`}
            onClick={() => onSelect(id)}
          >
            <title>{organ.name}</title>
            {shapes[id]}
          </g>
        )
      })}
    </svg>
  )
}
