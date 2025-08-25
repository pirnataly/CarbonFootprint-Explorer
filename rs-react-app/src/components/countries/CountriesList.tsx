import React, { use } from 'react';
import { CountriesListProps } from '../../types/types';

const CountriesList = ({ fetchPromise }: CountriesListProps) => {
  const countries = use(fetchPromise);
  const countriesKeys = Object.keys(countries);

  return (
    <ul>
      {countriesKeys.map((countryKey) => (
        <li key={countryKey}>
          {countryKey} - {countries ? countries[countryKey].iso_code : 'nn'}
        </li>
      ))}
    </ul>
  );
};

export default CountriesList;
