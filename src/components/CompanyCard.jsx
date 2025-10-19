import React from "react";

function CompanyCard({ company }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition-all duration-200">
      <h2 className="text-xl font-semibold text-blue-600">{company.name}</h2>
      <p className="text-gray-600 mt-1">{company.industry}</p>
      <p className="text-gray-500">{company.location}</p>
      <p className="text-sm text-gray-400 mt-2">
        Employees: {company.employees}
      </p>
    </div>
  );
}

export default CompanyCard;
