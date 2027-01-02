const palette = document.querySelector('.swatches');
const statusLine = document.querySelector('#copy-status');
let latest = 0;
palette.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  const code = button.querySelector('code');
  const value = code.textContent;
  const request = ++latest;
  const previous = palette.querySelector('[data-copied]');
  if (previous) previous.removeAttribute('data-copied');
  statusLine.textContent = '';
  try {
    await navigator.clipboard.writeText(value);
    if (request !== latest) return;
    button.dataset.copied = '';
    statusLine.textContent = 'Copied ' + value + '.';
    setTimeout(() => {
      if (request === latest) {
        button.removeAttribute('data-copied');
        statusLine.textContent = '';
      }
    }, 2500);
  } catch {
    if (request !== latest) return;
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusLine.textContent = 'Automatic copy unavailable. Use Copy on the selected value.';
  }
});
