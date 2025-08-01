const btn = document.querySelector('#myButton');
btn.addEventListener('click', () => {
  console.log('Button clicked');
});

const box = document.querySelector('.box');
box.addEventListener('mouseover', () => {
  box.style.backgroundColor = 'lightgreen';
});
box.addEventListener('mouseout', () => {
  box.style.backgroundColor = '';
});

const inputField = document.querySelector('#inputField');
inputField.addEventListener('input', (e) => {
  console.log(e.target.value);
});

function sayHi() {
  console.log('Hi!');
}
document.querySelector('#sayHiBtn').addEventListener('click', sayHi);

const oneTimeHandler = (e) => {
  console.log('Clicked once');
  e.target.removeEventListener('click', oneTimeHandler);
};
document.querySelector('#oneTimeBtn').addEventListener('click', oneTimeHandler);

document.querySelectorAll('.multi-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    console.log(e.target.textContent);
  });
});

document.querySelector('#parentDiv').addEventListener('click', (e) => {
  console.log('Clicked element:', e.target);
});

const nestedDiv = document.querySelector('#nestedDiv');
const nestedBtn = document.querySelector('#nestedBtn');

nestedDiv.addEventListener('click', (e) => {
  console.log('currentTarget:', e.currentTarget);
  console.log('target:', e.target);
});

nestedBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  console.log('Button clicked, propagation stopped');
});

document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Form submission prevented');
});
