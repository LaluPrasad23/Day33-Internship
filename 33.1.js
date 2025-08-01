const p = document.createElement('p');
console.log(p);

const div = document.createElement('div');
div.textContent = 'Hello DOM';
document.body.appendChild(div);

const li = document.createElement('li');
li.textContent = 'New Todo Item';
document.getElementById('todoList').appendChild(li);

const img = document.createElement('img');
img.setAttribute('src', 'https://via.placeholder.com/100');
document.querySelector('.container').appendChild(img);

const button = document.createElement('button');
button.textContent = 'Click Me';
document.querySelector('div').appendChild(button);

const ul = document.getElementById('todoList');
for (let i = 1; i <= 3; i++) {
  const li = document.createElement('li');
  li.textContent = `Task ${i}`;
  ul.appendChild(li);
}

const h3 = document.createElement('h3');
h3.textContent = 'Section Title';
document.querySelector('section').append(h3);

document.querySelectorAll('.card').forEach(card => {
  const p = document.createElement('p');
  p.textContent = 'New paragraph inside card';
  card.appendChild(p);
});

const option = document.createElement('option');
option.textContent = 'Option 4';
option.value = '4';
document.querySelector('select').appendChild(option);

const tr = document.createElement('tr');
for (let i = 1; i <= 3; i++) {
  const td = document.createElement('td');
  td.textContent = `Cell ${i}`;
  tr.appendChild(td);
}
document.querySelector('table').appendChild(tr);

const toRemove = document.querySelector('.remove-me');
toRemove.remove();

const parent = document.getElementById('parent');
const child = document.querySelector('.child-to-remove');
parent.removeChild(child);

const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete Card';
deleteBtn.addEventListener('click', () => {
  deleteBtn.parentElement.remove();
});
document.querySelector('.card').appendChild(deleteBtn);

document.querySelectorAll('li').forEach(li => {
  if (li.textContent.includes('done')) {
    li.remove();
  }
});

const resetBtn = document.createElement('button');
resetBtn.textContent = 'Reset Container';
resetBtn.addEventListener('click', () => {
  document.querySelector('.container').innerHTML = '';
});
document.body.appendChild(resetBtn);
