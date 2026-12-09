const saveButton = document.querySelector('#save-button');
const modal = document.querySelector('#save-modal');
const closeButton = document.querySelector('#close-modal');

saveButton.addEventListener('click', () => {
  modal.showModal();
});

closeButton.addEventListener('click', () => {
  modal.close();
});
