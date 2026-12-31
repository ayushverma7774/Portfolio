// Browser version of the logic in Compose-Calculator's MainActivity.kt.
const sum = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => a / b,
};
const plain = (n) => Number(n.toPrecision(12)).toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 });

export function calculate(first, operator, second) {
  if (first === '' || second === '' || isNaN(first) || isNaN(second)) return 'Enter both numbers';
  if (!sum[operator]) return 'Select an operator';
  if (operator === '÷' && Number(second) === 0) return 'Cannot divide by zero';
  const answer = sum[operator](Number(first), Number(second));
  return Number.isFinite(answer) ? plain(answer) : 'Invalid result';
}

export function setupCalculator(root) {
  if (!root) return;
  const fields = [...root.querySelectorAll('.field')];
  const operatorText = root.querySelector('.calc-op b');
  const resultText = root.querySelector('.calc-result');
  let values = ['1280', '2.5'];
  let operator = '×';
  let result = '3200';
  let active = 0;

  const draw = () => {
    fields.forEach((field, i) => {
      field.classList.toggle('is-active', i === active);
      field.setAttribute('aria-pressed', i === active);
      field.querySelector('b').textContent = values[i];
    });
    operatorText.textContent = operator;
    resultText.textContent = result && `Result: ${result}`;
  };

  const press = (key) => {
    const value = values[active];
    const change = (fn) => { if (value !== '' && !isNaN(value)) values[active] = plain(fn(Number(value))); };
    if (key === '=') { result = calculate(values[0], operator, values[1]); return; }
    result = '';
    if (key === 'AC') { values = ['', '']; operator = ''; active = 0; }
    else if (key === '⌫') values[active] = value.slice(0, -1);
    else if (key === '+/-') change((n) => -n);
    else if (key === '%') change((n) => n / 100);
    else if (sum[key]) operator = key;
    else if (!(key === '.' && value.includes('.')) && value.length < 15) values[active] += key;
  };

  root.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.field) active = Number(button.dataset.field);
    else press(button.dataset.key);
    draw();
  });
}
