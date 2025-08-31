import { CountriesIndexed, DataItem } from '../types/types';

export async function fetchCountries(): Promise<
  [CountriesIndexed, string[], string[]]
> {
  const res = await fetch(
    'https://nyc3.digitaloceanspaces.com/owid-public/data/co2/owid-co2-data.json'
  );
  if (!res.ok) throw new Error('Failed to load countries');
  const result: CountriesIndexed = await res.json();
  const countriesKeys = Object.keys(result);
  const resultArr: string[] = [];
  const arrForYears: string[] = [];
  countriesKeys.forEach((country) => {
    const arr: string[][] = [];

    result[country].data.forEach((dataItem: DataItem) => {
      arr.push(Object.keys(dataItem));
      arrForYears.push(String(dataItem.year));
    });
    resultArr.push(...Array.from(new Set(arr.flat())));
  });
  const setOfSettingKeys = Array.from(new Set(Array.from(resultArr.flat())));
  return [result, setOfSettingKeys, Array.from(new Set(arrForYears))];
}
