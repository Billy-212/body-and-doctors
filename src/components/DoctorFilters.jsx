export default function DoctorFilters({ filters, order, kinds, organs, onChange, onOrderChange }) {
  return (
    <form className="filters" onSubmit={(event) => event.preventDefault()}>
      <label>
        Search
        <input
          type="search"
          placeholder="heart, surgery, children…"
          value={filters.query}
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
        />
      </label>
      <label>
        Type
        <select value={filters.kind} onChange={(event) => onChange({ ...filters, kind: event.target.value })}>
          <option value="">All types</option>
          {kinds.map((kind) => (
            <option key={kind}>{kind}</option>
          ))}
        </select>
      </label>
      <label>
        Body part
        <select value={filters.organId} onChange={(event) => onChange({ ...filters, organId: event.target.value })}>
          <option value="">All parts</option>
          {organs.map((organ) => (
            <option key={organ.id} value={organ.id}>{organ.name}</option>
          ))}
        </select>
      </label>
      <label>
        Order
        <select value={order} onChange={(event) => onOrderChange(event.target.value)}>
          <option value="name">A to Z</option>
          <option value="shortest">Shortest training first</option>
        </select>
      </label>
    </form>
  )
}
