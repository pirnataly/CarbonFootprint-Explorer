import { CountriesIndexed, DataItemIndexed } from '../types/types';

export function getChild(
  setting: string,
  countries: CountriesIndexed,
  country: string,
  lastYearData: DataItemIndexed
) {
  if (setting === 'name') return country;
  if (setting === 'iso_code') return countries[country].iso_code ?? 'N/A';
  return lastYearData[setting] ?? 'N/A';
}
