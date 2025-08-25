export type Country = { iso_code?: string; data: [] };

export type CountriesIndexed = { [countryName: string]: Country };

export type CountriesListProps = {
  fetchPromise: Promise<CountriesIndexed>;
};
