import React from 'react';
import './Select.css';
import { OptionType, SelectProps } from '../../types/types';

const Select = ({ options, defaultValue, value, onchange }: SelectProps) => {
  return (
    <select
      value={value}
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
        onchange(e.target.value)
      }
    >
      <option value="" disabled>
        {defaultValue}
      </option>
      {options.map((option: OptionType) => (
        <option key={option.value} value={option.value}>
          {option.name}
        </option>
      ))}
    </select>
  );
};

export default Select;
