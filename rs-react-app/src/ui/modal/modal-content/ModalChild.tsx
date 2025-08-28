import './ModalChild.css';
import { ModalChildProps } from '../../../types/types';
import ListItem from './listitem/ListItem';

const ModalChild = ({ list, addField, chosenFields }: ModalChildProps) => {
  return (
    <ul className="extra-fields">
      {list.map((liItem) => (
        <ListItem
          key={liItem}
          liItem={liItem}
          addField={addField}
          chosenFields={chosenFields}
        />
      ))}
    </ul>
  );
};

export default ModalChild;
