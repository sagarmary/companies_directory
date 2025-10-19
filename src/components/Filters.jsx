import React from "react";

function Filters({ filters, onFilterChange, locations, industries }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
      {/* Search by name */}
      <input
        type="text"
        name="search"
        value={filters.search}
        onChange={onFilterChange}
        placeholder="Search by company name..."
        className="border rounded-md px-4 py-2 w-full md:w-1/3 focus:ring-2 focus:ring-blue-400 outline-none"
      />

      {/* Filter by location */}
      <select
        name="location"
        value={filters.location}
        onChange={onFilterChange}
        className="border rounded-md px-4 py-2 w-full md:w-1/4 focus:ring-2 focus:ring-blue-400 outline-none"
      >
        <option value="">All Locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      {/* Filter by industry */}
      <select
        name="industry"
        value={filters.industry}
        onChange={onFilterChange}
        className="border rounded-md px-4 py-2 w-full md:w-1/4 focus:ring-2 focus:ring-blue-400 outline-none"
      >
        <option value="">All Industries</option>
        {industries.map((ind) => (
          <option key={ind} value={ind}>
            {ind}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filters;
