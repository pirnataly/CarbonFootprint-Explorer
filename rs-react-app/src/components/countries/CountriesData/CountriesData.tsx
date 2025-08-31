import { useEffect, useRef, useState } from 'react';
import classes from '../CountriesList.module.css';
import { getChild } from '../../../utils/utils';
import { CountriesDataType } from '../../../types/types';

const CountriesData = ({
  settings,
  countriesKeys,
  selectedYear,
  countries,
}: CountriesDataType) => {
  const [highlightedRows, setHighlightedRows] = useState<string[]>([]);
  const prevCountriesRef = useRef<typeof countries | null>(null);

  useEffect(() => {
    if (!selectedYear) return;

    const prevCountries = prevCountriesRef.current;
    const changedRows: string[] = [];

    if (prevCountries) {
      countriesKeys.forEach((countryKey) => {
        const prevRow = settings
          .map((setting) =>
            getChild(selectedYear, setting, prevCountries, countryKey)
          )
          .join('|');

        const newRow = settings
          .map((setting) =>
            getChild(selectedYear, setting, countries, countryKey)
          )
          .join('|');

        if (prevRow !== newRow) {
          changedRows.push(countryKey);
        }
      });
    }

    if (changedRows.length > 0) {
      setHighlightedRows(changedRows);
      const timer = setTimeout(() => {
        setHighlightedRows([]);
      }, 3000);
      return () => clearTimeout(timer);
    }

    prevCountriesRef.current = countries;
  }, [countries, countriesKeys, selectedYear, settings]);

  useEffect(() => {
    prevCountriesRef.current = countries;
  }, [countries]);

  return (
    <div>
      <div className={classes.countriesData}>
        <table>
          <thead>
            <tr>
              {settings.map((settingsItem) => (
                <th key={settingsItem}>{settingsItem}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {countriesKeys.map((countryKey) => {
              const isHighlighted = highlightedRows.includes(countryKey);

              return (
                <tr
                  key={countryKey}
                  className={isHighlighted ? classes.highlighted : ''}
                >
                  {settings.map((settingItem) => (
                    <td data-label={settingItem} key={settingItem}>
                      {getChild(
                        selectedYear,
                        settingItem,
                        countries,
                        countryKey
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CountriesData;
