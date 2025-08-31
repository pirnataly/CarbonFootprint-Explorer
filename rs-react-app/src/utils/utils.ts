import { CountriesIndexed } from '../types/types';

export function getChild(
  selectedYear: number | null,
  setting: string,
  countries: CountriesIndexed,
  country: string
) {
  const countryData = countries[country];
  if (!countryData) return 'N/A';

  const yearData = selectedYear
    ? countryData.data.find((d) => d.year === selectedYear)
    : countryData.data[countryData.data.length - 1];

  if (!yearData) return 'N/A';

  if (setting === 'name') return country;
  if (setting === 'iso_code') return countryData.iso_code ?? 'N/A';
  if (setting === 'year') return yearData.year ?? 'N/A';

  return yearData[setting as keyof typeof yearData] ?? 'N/A';
}
