import { CountriesIndexed } from '../types/types';

export async function fetchCountries(): Promise<CountriesIndexed> {
  const res = await fetch(
    'https://nyc3.digitaloceanspaces.com/owid-public/data/co2/owid-co2-data.json'
  );
  if (!res.ok) throw new Error('Failed to load countries');
  return res.json();
}
