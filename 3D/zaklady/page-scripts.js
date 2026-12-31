/* Vlastní soubor webu 3d-zaklady */
// page-scripts.js — funkce konkrétních stránek (ze starého skript.js).
// Každá část běží jen tehdy, když na stránce najde své prvky; načítá ho jen díl 08b.

// ===== 08b: Adaptive PA — generátor hodnot testu a pracovní tabulka =====
// Vzhled: třídy calibration-… ve style.css (VÝJIMKA WEBU). Tisk tabulky dělá Toolkit (data-toolkit-print).
document.addEventListener('DOMContentLoaded', () => {
  const byId = (id) => document.getElementById('calibration-' + id);
  const generateButton = byId('generate');
  if (!generateButton) return;
  const KEY = 'apa-test-08b';                    // původní klíč, aby čtenáři nepřišli o uložené hodnoty
  const num = (v) => String(v || '').trim().replace(',', '.');
  const list = (v) => String(v || '').split(/[,;\s]+/).map((x) => x.trim()).filter(Boolean);
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* bez uložení */ } };

  const rowsBody = byId('rows');
  const accelerationIds = ['acceleration-1', 'acceleration-2', 'acceleration-3'];

  const acceleration = (tr) => tr.cells[1].textContent;
  const speed = (tr) => tr.cells[2].textContent;

  const currentValues = () => {
    const v = {};
    rowsBody.querySelectorAll('tr').forEach((tr) => {
      v[acceleration(tr) + '|' + speed(tr)] = { flow: tr.querySelector('.calibration-flow').value, pa: tr.querySelector('.calibration-pressure').value };
    });
    return v;
  };

  const updateOutput = () => {
    const lines = [];
    rowsBody.querySelectorAll('tr').forEach((tr) => {
      const pa = num(tr.querySelector('.calibration-pressure').value) || '?.???';
      const flow = num(tr.querySelector('.calibration-flow').value) || '??.??';
      const line = pa + ' , ' + flow + ' , ' + acceleration(tr);
      tr.querySelector('.calibration-output').textContent = line;
      lines.push(line);
    });
    byId('output-lines').textContent = lines.join('\n');
    const d = load(); d.values = currentValues(); save(d);
  };

  const build = (accs, speeds, values) => {
    byId('output-accelerations').textContent = accs.join(',');
    byId('output-speeds').textContent = speeds.join(',');
    rowsBody.innerHTML = '';
    let n = 0;
    accs.forEach((a) => speeds.forEach((s) => {
      n += 1;
      const v = (values || {})[a + '|' + s] || {};
      const tr = document.createElement('tr');
      tr.innerHTML = '<td>' + n + '</td><td>' + a + '</td><td>' + s + '</td>' +
        '<td><input class="field field-framed calibration-flow" type="text" inputmode="decimal" placeholder="??.??"></td>' +
        '<td><input class="field field-framed calibration-pressure" type="text" inputmode="decimal" placeholder="?.???"></td>' +
        '<td class="calibration-output"></td>';
      tr.querySelector('.calibration-flow').value = v.flow || '';
      tr.querySelector('.calibration-pressure').value = v.pa || '';
      rowsBody.appendChild(tr);
    }));
    updateOutput();
  };

  const generate = () => {
    const accs = accelerationIds.map((id) => num(byId(id).value).replace(/\D/g, '')).filter(Boolean);
    const speeds = list(byId('speeds').value).map((x) => x.replace(/\D/g, '')).filter(Boolean);
    if (!accs.length || !speeds.length) return;
    const d = load(); d.accs = accs; d.speeds = speeds; save(d);
    build(accs, speeds, currentValues());
  };

  generateButton.addEventListener('click', generate);
  rowsBody.addEventListener('input', updateOutput);
  byId('clear').addEventListener('click', () => {
    rowsBody.querySelectorAll('input').forEach((i) => { i.value = ''; });
    updateOutput();
  });

  const d = load();
  if (d.accs && d.speeds) {
    accelerationIds.forEach((id, i) => { byId(id).value = d.accs[i] || ''; });
    byId('speeds').value = d.speeds.join(',');
    build(d.accs, d.speeds, d.values);
  } else {
    build(['2000', '5000', '10000'], ['50', '100', '150', '200'], d.values);
  }
});
