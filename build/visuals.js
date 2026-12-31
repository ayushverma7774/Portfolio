// Illustrations for projects without screenshots, drawn from their real source code.

const keys = ['AC', '⌫', '+/-', '×', '7', '8', '9', '÷', '4', '5', '6', '-', '1', '2', '3', '+', '%', '0', '.', '='];
const spoken = { AC: 'AC, clear all', '⌫': 'Delete last digit', '+/-': 'Change sign', '×': 'Multiply', '÷': 'Divide', '-': 'Subtract', '+': 'Add', '%': 'Percent', '.': 'Decimal point', '=': 'Equals' };

const calculator = () => `
<figure class="visual visual-calc">
  <div class="phone" id="calculator" role="group" aria-label="Working calculator demo">
    <button class="field is-active" type="button" data-field="0" aria-pressed="true"><span>First number</span><b>1280</b></button>
    <button class="field" type="button" data-field="1" aria-pressed="false"><span>Second number</span><b>2.5</b></button>
    <p class="calc-op">Operator: <b>×</b></p>
    <p class="calc-result" aria-live="polite">Result: 3200</p>
    <div class="keys">${keys.map((k) => `<button type="button" data-key="${k}"${spoken[k] ? ` aria-label="${spoken[k]}"` : ''}${['AC', '⌫', '='].includes(k) ? ' class="key-warm"' : ''}>${k}</button>`).join('')}</div>
  </div>
  <figcaption>Try it. This is a browser version I based on the app’s Kotlin source.</figcaption>
</figure>`;

const routes = [
  ['POST', '/students', 'Add'],
  ['GET', '/students', 'List all'],
  ['GET', '/students/{id}', 'Find one'],
  ['PUT', '/students/{id}', 'Update'],
  ['DELETE', '/students/{id}', 'Remove'],
  ['GET', '/students/merit', 'Merit list'],
];
const endpoints = () => `
<div class="visual visual-api">
  <table>
    <caption class="sr-only">Endpoints in the Student Records API</caption>
    <thead class="sr-only"><tr><th>Method</th><th>Path</th><th>Purpose</th></tr></thead>
    <tbody>${routes.map(([m, p, d]) => `<tr><td class="method">${m}</td><td><code>${p}</code></td><td>${d}</td></tr>`).join('')}</tbody>
  </table>
</div>`;

const box = (x, y, name, line, main) => `
  <g transform="translate(${x} ${y})"${main ? ' class="main"' : ''}><rect width="178" height="70" rx="6"/><text x="14" y="30" class="t">${name}</text><text x="14" y="53">${line}</text></g>`;
const link = (d, a, ax, ay, b, bx, by) => `<path d="${d}"/><text x="${ax}" y="${ay}">${a}</text><text x="${bx}" y="${by}">${b}</text>`;
const schema = () => `
<div class="visual visual-schema">
  <svg viewBox="0 0 440 330" role="img" aria-label="Database diagram. A hostel has one warden and many rooms. Each room has a room type and many students. Each student has many fee payments.">
    <g class="links">
      ${link('M178 35H262', '1', 186, 28, '1', 246, 28)}
      ${link('M178 165H262', '1', 186, 158, 'n', 246, 158)}
      ${link('M178 295H262', 'n', 186, 288, '1', 246, 288)}
      ${link('M351 70V130', '1', 360, 88, 'n', 360, 124)}
      ${link('M351 200V260', '1', 360, 218, 'n', 360, 254)}
    </g>
    ${box(0, 0, 'Warden', 'name, phone')}${box(262, 0, 'Hostel', 'name, address', true)}
    ${box(0, 130, 'Room_Type', 'type_name')}${box(262, 130, 'Room', 'capacity, rent', true)}
    ${box(0, 260, 'Fee_Payment', 'amount, mode')}${box(262, 260, 'Student', 'name, email', true)}
  </svg>
</div>`;

export const visuals = { calculator, endpoints, schema };
