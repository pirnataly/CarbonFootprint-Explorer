import './ModalChild.css';
import { ModalChildProps } from '../../../types/types';
import ListItem from './listitem/ListItem';

const ModalChild = ({
  list,
  addItem,
  settings,
  removeItem,
}: ModalChildProps) => {
  return (
    <ul className="extra-fields">
      {list.map((liItem, index) => (
        <ListItem
          key={`${liItem}-${index}`}
          liItem={liItem}
          addItem={addItem}
          removeItem={removeItem}
          settings={settings}
        />
      ))}
    </ul>
  );
};

export default ModalChild;
