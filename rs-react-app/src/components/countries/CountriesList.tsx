import { use, useEffect, useState } from 'react';
import { CountriesListProps } from '../../types/types';
import classes from './CountriesList.module.css';
import { getChild } from '../../utils/utils';
import Modal from '../../ui/modal/Modal';

const CountriesList = ({ countriesPromise }: CountriesListProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [countries, extraFields] = use(countriesPromise);
  const [settings, setSettings] = useState([
    'name',
    'year',
    'iso_code',
    'population',
    'co2',
    'co2_per_capita',
  ]);
  const countriesKeys = Object.keys(countries);

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  useEffect(() => {
    document.body.className = isOpen ? 'lock' : 'body';
  }, [isOpen]);

  function addItem(item: string[]) {
    setSettings([...settings, ...item]);
  }

  return (
    <>
      <button onClick={openModal}>Select additional columns</button>
      <Modal
        open={isOpen}
        close={closeModal}
        list={extraFields}
        addItem={addItem}
        settings={settings}
      />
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
              const latest =
                countries[countryKey].data[
                  countries[countryKey].data.length - 1
                ];
              return (
                <tr key={countryKey} className={classes.tr}>
                  {settings.map((settingItem) => (
                    <td data-label={settingItem} key={settingItem}>
                      {getChild(settingItem, countries, countryKey, latest)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CountriesList;
