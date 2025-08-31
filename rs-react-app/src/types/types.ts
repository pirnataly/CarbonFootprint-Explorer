export type Country = { iso_code?: string; data: DataItem[] };

type DataItemType = {
  year: number;
  cement_co2: number;
  cement_co2_per_capita: number;
  cumulative_cement_co2: number;
  cumulative_luc_co2: number;
  ghg_excluding_lucf_per_capita: number;
  ghg_per_capita: number;
  land_use_change_co2: number;
  land_use_change_co2_per_capita: number;
  methane: number;
  methane_per_capita: number;
  nitrous_oxide: number;
  nitrous_oxide_per_capita: number;
  share_global_cumulative_luc_co2: number;
  share_global_luc_co2: number;
  total_ghg: number;
  total_ghg_excluding_lucf: number;
  share_of_temperature_change_from_ghg: number;
  temperature_change_from_ch4: number;
  temperature_change_from_co2: number;
  temperature_change_from_ghg: number;
  temperature_change_from_n2o: number;
  share_global_cement_co2: number;
  share_global_cumulative_cement_co2: number;
  co2: number;
  co2_including_luc: number;
  co2_including_luc_per_capita: number;
  co2_per_capita: number;
  coal_co2: number;
  coal_co2_per_capita: number;
  cumulative_co2: number;
  cumulative_co2_including_luc: number;
  cumulative_coal_co2: number;
  cumulative_gas_co2: number;
  cumulative_oil_co2: number;
  gas_co2: number;
  gas_co2_per_capita: number;
  oil_co2: number;
  oil_co2_per_capita: number;
  share_global_co2: number;
  share_global_co2_including_luc: number;
  share_global_coal_co2: number;
  share_global_cumulative_co2: number;
  share_global_cumulative_co2_including_luc: number;
  share_global_cumulative_coal_co2: number;
  share_global_cumulative_gas_co2: number;
  share_global_cumulative_oil_co2: number;
  share_global_gas_co2: number;
  share_global_oil_co2: number;
  gdp: number;
  population: number;
  co2_growth_abs: number;
  co2_growth_prct: number;
  co2_including_luc_growth_abs: number;
  co2_including_luc_growth_prct: number;
  co2_including_luc_per_gdp: number;
  co2_per_gdp: number;
  cumulative_flaring_co2: number;
  flaring_co2: number;
  flaring_co2_per_capita: number;
  share_global_cumulative_flaring_co2: number;
  share_global_flaring_co2: number;
  o2_including_luc_per_unit_energy: number;
  co2_per_unit_energy: number;
  energy_per_capita: number;
  energy_per_gdp: number;
  primary_energy_consumption: number;
  consumption_co2: number;
  consumption_co2_per_capita: number;
  consumption_co2_per_gdp: number;
  trade_co2: number;
  trade_co2_share: number;
  cumulative_other_co2: number;
  other_co2_per_capita: number;
  other_industry_co2: number;
  share_global_cumulative_other_co2: number;
  share_global_other_co2: number;
};

export type DataItem = Partial<DataItemType>;

export type DataItemIndexed = { [key: string]: number };

export type CountriesIndexed = { [countryName: string]: Country };

export type CountriesListProps = {
  countriesPromise: Promise<[CountriesIndexed, string[], string[]]>;
};

export type ModalProps = {
  open: boolean;
  close: () => void;
  list: string[];
  addItem: (item: string) => void;
  removeItem: (str: string) => void;
  settings: string[];
};

export type ModalChildProps = Pick<
  ModalProps,
  'list' | 'addItem' | 'removeItem' | 'settings'
>;

export type ListItemProps = Omit<ModalChildProps, 'list'> & {
  liItem: string;
};

export type OptionType = {
  value: string;
  name: string;
};

export type SelectProps = {
  options: OptionType[];
  defaultValue: string;
  value: string;
  onchange: (str: string) => void;
};

export type CountriesDataType = {
  settings: string[];
  countriesKeys: string[];
  selectedYear: number | null;
  countries: CountriesIndexed;
};
