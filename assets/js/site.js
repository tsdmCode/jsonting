// write cool JS hwere!!
const userSelect = document.getElementById('userSelect');
const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const colorInput = document.getElementById('colorInput');
const saveButton = document.getElementById('saveButton');

// Event listener: vis data for valgt bruger
userSelect.addEventListener('change', userSelectChange);

function userSelectChange() {
  const selectedUser = userSelect.value;
  console.log('change user to: ' + selectedUser);

  const users = getUsers();
  const user = users[selectedUser];

  const { name, age, color } = user;

  nameInput.value = name;
  ageInput.value = age;
  colorInput.value = color;
}

// Event listener: gem data fra formularen
saveButton.addEventListener('click', () => {
  console.log('save data');

  const selectedUser = userSelect.value;
  const name = nameInput.value;
  const age = ageInput.value;
  const color = colorInput.value;

  //henter dataen og gemmer de nye værdier for den valgte bruger
  const users = getUsers();
  users[selectedUser] = { name, age, color };

  localStorage.setItem('users', JSON.stringify(users));
});

function getUsers() {
  //funktion der henter vores users object fra local og returnerer et tomt object hvis users objectet ikke findes aka first use scenarie
  const users = localStorage.getItem('users');
  return users
    ? JSON.parse(users)
    : {
        bruger1: { name: '', age: '', color: '' },
        bruger2: { name: '', age: '', color: '' },
        bruger3: { name: '', age: '', color: '' },
        bruger4: { name: '', age: '', color: '' },
      };
}

// Vis data for første bruger ved load
window.onload = userSelectChange;
