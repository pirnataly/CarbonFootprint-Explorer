import { ModalProps } from '../../types/types';
import './Modal.css';
import { createPortal } from 'react-dom';
import ModalChild from './modal-content/ModalChild';

const Modal = ({
  open,
  close,
  addItem,
  list,
  settings,
  removeItem,
}: ModalProps) => {
  if (!open) return null;
  const portalRoot = document.getElementById('app');
  if (!portalRoot) return null;

  return createPortal(
    <>
      <div className="overlay" onClick={close}></div>
      <div className="modal">
        <div className="modal__header">
          <button
            className="button modal__button"
            tabIndex={1}
            onClick={() => {
              close();
            }}
          >
            Close
          </button>
        </div>
        <main className="modal__main">
          <h2 className="modal__heading">Add extra fields</h2>
          <ModalChild
            list={list}
            addItem={addItem}
            removeItem={removeItem}
            settings={settings}
          />
        </main>
      </div>
    </>,
    portalRoot
  );
};

export default Modal;
