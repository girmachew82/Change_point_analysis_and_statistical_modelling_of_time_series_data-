const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export async function getPriceData() {
  const res = await fetch(`${API_URL}/api/price-data`);
  return await res.json();
}
