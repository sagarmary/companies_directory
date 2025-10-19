export async function fetchCompanies() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const response = await fetch('/src/data/companies.json');
  
  if (!response.ok) {
    throw new Error('Failed to fetch companies');
  }

  return await response.json();
}
