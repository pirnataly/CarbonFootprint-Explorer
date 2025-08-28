import { ModalProps } from '../../types/types';
import './Modal.css';
import { createPortal } from 'react-dom';
import { useState } from 'react';
import ModalChild from './modal-content/ModalChild';

const Modal = ({ open, close, addItem, list, settings }: ModalProps) => {
  const [additional, setAdditional] = useState<string[]>([]);
  if (!open) return null;
  const portalRoot = document.getElementById('app');
  if (!portalRoot) return null;

  function addField(chosenItem: string) {
    setAdditional([...additional, chosenItem]);
  }

  return createPortal(
    <>
      <div className="overlay" onClick={close}></div>
      <div className="modal">
        <div className="modal__header">
          <button
            className="button modal__button"
            tabIndex={1}
            onClick={() => {
              addItem(additional);
              close();
            }}
          >
            Close
          </button>
        </div>
        <main className="modal__main">
          <h2 className="modal__heading">Add extra fields</h2>
          <ModalChild list={list} addField={addField} chosenFields={settings} />
        </main>
      </div>
    </>,
    portalRoot
  );
};

export default Modal;
