import { CountriesIndexed } from '../types/types';

export async function fetchCountries(): Promise<[CountriesIndexed, string[]]> {
  const newArr: [CountriesIndexed, string[]] | [] = [];
  const res = await fetch(
    'https://nyc3.digitaloceanspaces.com/owid-public/data/co2/owid-co2-data.json'
  );
  if (!res.ok) throw new Error('Failed to load countries');
  const result = await res.json();
  newArr.push(result);
  const countriesKeys = Object.keys(result);
  const resultArr: string[] = [];
  countriesKeys.forEach((country) => {
    const arr: string[][] = [];
    result[country].data.forEach((year: number) => arr.push(Object.keys(year)));
    resultArr.push(...Array.from(new Set(arr.flat())));
  });
  const setOfSettingKeys = Array.from(new Set(Array.from(resultArr.flat())));
  newArr.push(setOfSettingKeys);
  return newArr;
}
