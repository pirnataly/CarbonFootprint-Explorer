import { ListItemProps } from '../../../../types/types';
import { useState } from 'react';

const ListItem = ({ liItem, chosenFields, addField }: ListItemProps) => {
  const [disabled, setDisabled] = useState(chosenFields.includes(liItem));

  function addColumnAndSetDisabled() {
    setDisabled(true);
    addField(liItem);
  }

  return (
    <li className="extra-field">
      <button
        className="extra-field__button"
        disabled={disabled}
        onClick={addColumnAndSetDisabled}
      >
        {liItem}
      </button>
    </li>
  );
};

export default ListItem;
