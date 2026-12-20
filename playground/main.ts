import { type Gender, type GreetingStyle, greet, vocativeDetailed } from '../src/index';

const EXAMPLES = [
  'Hubert',
  'Tomek',
  'Kasia',
  'Paweł',
  'Maciek',
  'Aleksander',
  'Ola',
  'Kuba',
  'Grzegorz',
  'Jan-Paweł',
  'Anna Maria',
];

const SOURCES: Record<string, string> = {
  'custom-exception': 'your exception',
  dictionary: 'irregular-forms dictionary',
  rule: 'ending rule',
  unchanged: 'no rule needed — unchanged',
};

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const nameInput = $<HTMLInputElement>('name');
const greetingEl = $('greeting');
const errorEl = $('error');
const detailsEl = $('details');
const snippetEl = $('snippet');
const reportEl = $<HTMLAnchorElement>('report');

function checked(name: string): string {
  return (document.querySelector(`input[name="${name}"]:checked`) as HTMLInputElement).value;
}

/** Checks the radio `name` whose value equals `value` (values from the URL are untrusted). */
function setChecked(name: string, value: string | null): void {
  for (const input of document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)) {
    if (input.value === value) input.checked = true;
  }
}

/** Renders `text` with the first occurrence of `highlight` wrapped in <mark>. */
function renderHighlighted(el: HTMLElement, text: string, highlight: string): void {
  const index = text.indexOf(highlight);
  el.replaceChildren();
  if (index === -1) {
    el.textContent = text;
    return;
  }
  const mark = document.createElement('mark');
  mark.textContent = highlight;
  el.append(text.slice(0, index), mark, text.slice(index + highlight.length));
}

function quote(value: string): string {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function update(): void {
  const name = nameInput.value;
  const style = checked('style') as GreetingStyle;
  const genderChoice = checked('gender');
  const options = genderChoice === 'auto' ? { style } : { style, gender: genderChoice as Gender };

  const params = new URLSearchParams();
  if (name) params.set('name', name);
  if (style !== 'informal') params.set('style', style);
  if (genderChoice !== 'auto') params.set('gender', genderChoice);
  const query = params.toString();
  history.replaceState(null, '', query ? `?${query}` : location.pathname);

  try {
    const detailed = vocativeDetailed(name, options);
    const greeting = greet(name, options);

    errorEl.hidden = true;
    greetingEl.hidden = false;
    detailsEl.hidden = false;
    renderHighlighted(greetingEl, greeting, detailed.vocative);

    $('vocative').textContent = detailed.vocative;
    $('gender').textContent =
      `${detailed.gender}${genderChoice === 'auto' ? ' (detected)' : ' (forced)'}`;
    $('source').textContent =
      SOURCES[detailed.source] + (detailed.rule ? ` · ${detailed.rule}` : '');
    $('alternatives').textContent = detailed.alternatives?.join(', ') ?? '—';

    const optionText =
      genderChoice === 'auto'
        ? style === 'informal'
          ? ''
          : `, { style: ${quote(style)} }`
        : `, { style: ${quote(style)}, gender: ${quote(genderChoice)} }`;
    snippetEl.textContent = [
      `import { greet, vocative } from 'wolacz';`,
      '',
      `vocative(${quote(detailed.input)}${genderChoice === 'auto' ? '' : `, { gender: ${quote(genderChoice)} }`}); // ${quote(detailed.vocative)}`,
      `greet(${quote(detailed.input)}${optionText}); // ${quote(greeting)}`,
    ].join('\n');

    const report = new URL('https://github.com/hubertkubiak/wolacz/issues/new');
    report.searchParams.set('template', 'wrong-vocative.yml');
    report.searchParams.set('title', `Wrong vocative: ${detailed.input}`);
    report.searchParams.set('name', detailed.input);
    report.searchParams.set('actual', detailed.vocative);
    reportEl.href = report.toString();
  } catch (error) {
    greetingEl.hidden = true;
    detailsEl.hidden = true;
    errorEl.hidden = false;
    errorEl.textContent = name.trim()
      ? (error as Error).message.replace(/^wolacz: /, '')
      : 'Type a first name to see its vocative form.';
    snippetEl.textContent = `import { greet, vocative } from 'wolacz';`;
  }
}

// Example chips
const examplesEl = $('examples');
for (const example of EXAMPLES) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chip';
  button.textContent = example;
  button.addEventListener('click', () => {
    nameInput.value = example;
    update();
    nameInput.focus();
  });
  examplesEl.append(button);
}

// Copy buttons
for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-copy]')) {
  button.addEventListener('click', async () => {
    const source = $(button.dataset.copy as string);
    await navigator.clipboard.writeText(source.textContent ?? '');
    button.textContent = 'Copied!';
    setTimeout(() => {
      button.textContent = 'Copy';
    }, 1500);
  });
}

// Restore state from the URL (?name=Tomek&style=formal&gender=male)
const initial = new URLSearchParams(location.search);
if (initial.has('name')) nameInput.value = initial.get('name') ?? '';
setChecked('style', initial.get('style'));
setChecked('gender', initial.get('gender'));

nameInput.addEventListener('input', update);
for (const radio of document.querySelectorAll('input[type="radio"]')) {
  radio.addEventListener('change', update);
}
update();
