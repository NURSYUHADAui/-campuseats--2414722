// Personal feature (matric digit 2): the "Sort by" dropdown.
// Controlled: the parent owns sortBy and passes it down with a setter.
const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'popular', label: 'Most popular' },
]

function SortSelect({ value, onChange }) {
  return (
    <div className="sort-bar">
      <label htmlFor="sortBy">Sort by</label>
      <select id="sortBy" value={value} onChange={(e) => onChange(e.target.value)}>
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

export default SortSelect
