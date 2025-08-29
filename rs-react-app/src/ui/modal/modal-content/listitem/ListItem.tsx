import { ListItemProps } from '../../../../types/types';
import './ListItem.css';
import { useState } from 'react';

const ListItem = ({ liItem, settings, addItem, removeItem }: ListItemProps) => {
  const [disabled, setDisabled] = useState(settings.includes(liItem));
  const classname = disabled
    ? 'extra-field__button extra-field__button_disabled'
    : 'extra-field__button ';

  function addOrRemoveColumn() {
    if (disabled) {
      removeItem(liItem);
      setDisabled(false);
    } else {
      addItem(liItem);
      setDisabled(true);
    }
  }

  return (
    <li className="extra-field">
      <button className={classname} onClick={addOrRemoveColumn}>
        {liItem}
      </button>
    </li>
  );
};

export default ListItem;
