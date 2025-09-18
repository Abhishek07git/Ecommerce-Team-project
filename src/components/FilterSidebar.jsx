function FilterSidebar({ filters, setFilters }) {
  return (
    <aside className="w-60 p-4 border-r hidden md:block">
      <h2 className="font-bold mb-2">Filters</h2>
      <label className="block">
        <input
          type="checkbox"
          checked={filters.type.includes("Full Rim")}
          onChange={() =>
            setFilters((prev) => ({
              ...prev,
              type: prev.type.includes("Full Rim")
                ? prev.type.filter((t) => t !== "Full Rim")
                : [...prev.type, "Full Rim"],
            }))
          }
        />
        <span className="ml-2">Full Rim</span>
      </label>
      {/* Add more filter options */}
    </aside>
  );
}

export default FilterSidebar;
