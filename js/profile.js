let user = JSON.parse(localStorage.getItem("user")) || { name: 'Your Name', email: 'you@example.com' };

const nameEl = document.getElementById('name');
const emailEl = document.getElementById('email');
const avatarEl = document.getElementById('avatar');
const editBtn = document.getElementById('editBtn');
const profileActions = document.getElementById('profileActions');
const editForm = document.getElementById('editForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const logoutBtn = document.getElementById('logoutBtn');
const actionEdit = document.getElementById('action-edit');

function render(){
    nameEl.innerText = user.name;
    emailEl.innerText = user.email;
    avatarEl.innerText = user.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase();
}

render();

editBtn.addEventListener('click', ()=>{
    profileActions.classList.toggle('visible');
});

actionEdit.addEventListener('click', ()=>{
    nameInput.value = user.name;
    emailInput.value = user.email;
    editForm.classList.remove('hidden');
    profileActions.classList.remove('visible');
});

saveBtn.addEventListener('click', ()=>{
    user.name = nameInput.value || user.name;
    user.email = emailInput.value || user.email;
    localStorage.setItem('user', JSON.stringify(user));
    editForm.classList.add('hidden');
    nameInput.value = '';
    emailInput.value = '';
    render();
});

cancelBtn.addEventListener('click', ()=>{
    editForm.classList.add('hidden');
});

logoutBtn.addEventListener('click', ()=>{
    localStorage.removeItem('user');
    window.location.href = 'signin.html';
});
