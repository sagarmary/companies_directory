import React, { useEffect, useState } from "react";
import { fetchCompanies } from "../utils/api";
import CompanyCard from "../components/CompanyCard";
import Filters from "../components/Filters";

function Home() {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    industry: "",
  });

  const [locations, setLocations] = useState([]);
  const [industries, setIndustries] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchCompanies();
        setCompanies(data);
        setFilteredCompanies(data);

        // Extract unique locations and industries
        const uniqueLocations = [...new Set(data.map((c) => c.location))];
        const uniqueIndustries = [...new Set(data.map((c) => c.industry))];
        setLocations(uniqueLocations);
        setIndustries(uniqueIndustries);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    let filtered = companies.filter((company) => {
      return (
        company.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.location ? company.location === filters.location : true) &&
        (filters.industry ? company.industry === filters.industry : true)
      );
    });
    setFilteredCompanies(filtered);
  }, [filters, companies]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  if (loading)
    return <div className="text-center mt-20 text-lg text-blue-500">Loading companies...</div>;

  if (error)
    return <div className="text-center mt-20 text-red-500">Error: {error}</div>;

  return (
    <div className="p-8">
      <Filters
        filters={filters}
        onFilterChange={handleFilterChange}
        locations={locations}
        industries={industries}
      />

      {filteredCompanies.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No companies found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredCompanies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
