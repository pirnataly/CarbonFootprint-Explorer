import { use, useEffect, useMemo, useState } from 'react';
import { CountriesListProps, Country } from '../../types/types';
import Modal from '../../ui/modal/Modal';
import Select from '../../ui/select/Select';
import CountriesData from './CountriesData/CountriesData';

const CountriesList = ({ countriesPromise }: CountriesListProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [settings, setSettings] = useState([
    'name',
    'year',
    'iso_code',
    'population',
    'co2',
    'co2_per_capita',
  ]);
  const [countriesList, extraFields, years] = use(countriesPromise);
  const yearsObjectArr = years.map((year) => ({
    name: year,
    value: year,
  }));

  const countriesKeys = Object.keys(countriesList);

  const countries = useMemo(() => {
    const newCountries = Object.entries(countriesList);
    if (selectedYear) {
      const filtered = newCountries.filter((country) => {
        const data = country[1].data;
        const selectedData = data.find(
          (dataItem) => dataItem.year === selectedYear
        );
        return !!selectedData;
      });
      return filtered.map(([name, country]: [string, Country]) => {
        return [
          name,
          {
            ...country,
            data: country.data.filter((d) => d.year === selectedYear),
          },
        ];
      });
    }
    return newCountries.map(([name, country]: [string, Country]) => {
      return [
        name,
        {
          ...country,
          data:
            country.data.length > 0
              ? [country.data[country.data.length - 1]]
              : [],
        },
      ];
    });
  }, [selectedYear, countriesList]);

  function changeYear(year: string) {
    setSelectedYear(Number(year));
  }

  function addItem(item: string) {
    setSettings([...settings, item]);
  }

  function removeItem(item: string) {
    setSettings(settings.filter((setting) => item !== setting));
  }

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  useEffect(() => {
    document.body.className = isOpen ? 'lock' : 'body';
  }, [isOpen]);

  return (
    <>
      <button onClick={openModal}>Select additional columns</button>
      <Modal
        open={isOpen}
        close={closeModal}
        list={extraFields}
        addItem={addItem}
        removeItem={removeItem}
        settings={settings}
      />
      <Select
        value={String(selectedYear)}
        onchange={changeYear}
        options={yearsObjectArr}
        defaultValue={'Choose year'}
      />
      <CountriesData
        settings={settings}
        countries={Object.fromEntries(countries)}
        selectedYear={selectedYear}
        countriesKeys={countriesKeys}
      ></CountriesData>
    </>
  );
};
export default CountriesList;
