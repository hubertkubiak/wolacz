<p align="center">
  🇬🇧 English · <a href="./README.pl.md">🇵🇱 Polski</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg">
    <img alt="wolacz — Cześć, Tomku! Polish first names in the vocative case. Animated examples: Tomek → Tomku, Hubert → Hubercie, Kasia → Kasiu." src="./assets/banner.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/wolacz"><img alt="npm version" src="https://img.shields.io/npm/v/wolacz?color=d4213d"></a>
  <a href="https://www.npmjs.com/package/wolacz"><img alt="weekly downloads" src="https://img.shields.io/npm/dw/wolacz"></a>
  <a href="https://github.com/hubertkubiak/wolacz/actions/workflows/ci.yml"><img alt="CI status" src="https://img.shields.io/github/actions/workflow/status/hubertkubiak/wolacz/ci.yml?branch=main&label=CI"></a>
  <img alt="coverage 100%" src="https://img.shields.io/badge/coverage-100%25-brightgreen">
  <a href="https://bundlephobia.com/package/wolacz"><img alt="bundle size (min+gzip)" src="https://img.shields.io/bundlephobia/minzip/wolacz?label=min%2Bgzip"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-ready-3178c6?logo=typescript&logoColor=white">
  <img alt="zero dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/npm/l/wolacz"></a>
  <a href="https://www.npmjs.com/package/wolacz#provenance"><img alt="npm provenance" src="https://img.shields.io/badge/npm-provenance-blue?logo=npm"></a>
</p>

<p align="center">
  <b>Say <i>“Cześć, Tomku!”</i> instead of <i>“Cześć, Tomek!”</i></b><br>
  Turns Polish first names into the vocative case (<i>wołacz</i>) — for e-mails, newsletters and in-app greetings.
</p>

- 🪶 **Tiny** — about 2 kB min+gzip, tree-shakeable, works in browsers, Node, Deno, Bun and edge runtimes.
- 🧠 **Handles irregular names** — _Paweł → Pawle_, _Maciek → Maćku_, _Aleksander → Aleksandrze_, double names, diminutives.
- 🔒 **Zero dependencies** — fully typed, pure functions, with provenance-signed releases.

<p align="center"><a href="https://hubertkubiak.github.io/wolacz/"><b>▶️ Try it live in the playground</b></a></p>

## 🚀 Quick start

```sh
npm install wolacz
```

<details>
<summary>pnpm · yarn · bun</summary>

```sh
pnpm add wolacz
yarn add wolacz
bun add wolacz
```

</details>

```ts
import { greet, vocative } from 'wolacz';

vocative('Tomek'); // 'Tomku'
vocative('Kasia'); // 'Kasiu'
greet('Hubert'); // 'Cześć, Hubercie!'
greet('Anna', { style: 'formal' }); // 'Szanowna Pani Anno'
```

## ✨ Before → after

| Name       | Vocative           | Why it's tricky             |
| ---------- | ------------------ | --------------------------- |
| Hubert     | **Hubercie**       | `t` → `cie`                 |
| Tomek      | **Tomku**          | mobile _e_ in diminutives   |
| Maciek     | **Maćku**          | mobile _e_ + softening      |
| Paweł      | **Pawle**          | irregular stem              |
| Aleksander | **Aleksandrze**    | irregular stem              |
| Michał     | **Michale**        | `ł` → `le`                  |
| Grzegorz   | **Grzegorzu**      | hardened consonant → `-u`   |
| Kasia      | **Kasiu**          | female diminutive → `-u`    |
| Ola        | **Olu** (or _Olo_) | two correct forms           |
| Melania    | **Melanio**        | full name, not a diminutive |
| Kuba       | **Kubo**           | male name ending in `-a`    |
| Jan-Paweł  | **Janie-Pawle**    | double name                 |

## 📖 API

### `vocative(name, options?)`

Returns the vocative form of a name. Letter case is preserved, double names are declined part by part.

```ts
vocative('Hubert'); // 'Hubercie'
vocative('HUBERT'); // 'HUBERCIE'
vocative('Anna Maria'); // 'Anno Mario'
vocative('Jan-Paweł'); // 'Janie-Pawle'
vocative('Jerzy'); // 'Jerzy' (no rule needed)
```

**Options** (also accepted by `vocativeDetailed` and `greet`):

| Option       | Type                     | Description                                                             |
| ------------ | ------------------------ | ----------------------------------------------------------------------- |
| `gender`     | `'male' \| 'female'`     | Forces the gender when a name is ambiguous.                             |
| `exceptions` | `Record<string, string>` | Your own forms. They win over everything else; keys ignore letter case. |

```ts
vocative('Nikol', { gender: 'male' }); // 'Nikolu'
vocative('Mietek', { exceptions: { Mietek: 'Mieciu' } }); // 'Mieciu'
```

### `vocativeDetailed(name, options?)`

Same as `vocative`, but tells you _how_ the form was built — handy for debugging and logging.

```ts
vocativeDetailed('Hubert');
// { input: 'Hubert', vocative: 'Hubercie', gender: 'male', source: 'rule', rule: 'male-t-cie' }

vocativeDetailed('Ola');
// { input: 'Ola', vocative: 'Olu', gender: 'female', source: 'dictionary', alternatives: ['Olo'] }
```

`source` is one of `'custom-exception'`, `'dictionary'`, `'rule'` or `'unchanged'`.

### `greet(name, options?)`

Builds a ready-to-use greeting. `style` defaults to `'informal'`.

| `style`      | male                    | female             |
| ------------ | ----------------------- | ------------------ |
| `'informal'` | Cześć, Hubercie!        | Cześć, Anno!       |
| `'friendly'` | Drogi Hubercie          | Droga Anno         |
| `'formal'`   | Szanowny Panie Hubercie | Szanowna Pani Anno |

```ts
greet('Hubert'); // 'Cześć, Hubercie!'
greet('Anna', { style: 'friendly' }); // 'Droga Anno'
greet('Anna', { style: 'formal' }); // 'Szanowna Pani Anno'
```

### `detectGender(name)`

Guesses the gender from the first name: names ending in `-a` are female, others male — with built-in exceptions.

```ts
detectGender('Anna'); // 'female'
detectGender('Kuba'); // 'male'
detectGender('Nikol'); // 'female'
```

All functions throw a `TypeError` for an empty name or invalid options.

## 🍳 Recipes

<details>
<summary><b>Welcome e-mail</b></summary>

```ts
import { greet } from 'wolacz';

function welcomeEmail(firstName: string): string {
  return `${greet(firstName, { style: 'friendly' })},\n\nthanks for joining us!`;
}

welcomeEmail('Małgorzata'); // 'Droga Małgorzato,\n\nthanks for joining us!'
```

</details>

<details>
<summary><b>Angular pipe</b></summary>

> 💡 Ready-made standalone pipes: **[ngx-wolacz](https://github.com/hubertkubiak/ngx-wolacz)** — `npm install ngx-wolacz`, then `{{ name | vocative }}` and `{{ name | greet: 'formal' }}`. Or write your own in a few lines:

```ts
import { Pipe, type PipeTransform } from '@angular/core';
import { vocative } from 'wolacz';

@Pipe({ name: 'vocative' })
export class VocativePipe implements PipeTransform {
  transform(name: string): string {
    return vocative(name);
  }
}
```

```ts
@Component({
  selector: 'app-hello',
  imports: [VocativePipe],
  template: `<h1>Cześć, {{ user.firstName | vocative }}!</h1>`,
})
export class HelloComponent {}
```

</details>

<details>
<summary><b>React</b></summary>

```tsx
import { greet } from 'wolacz';

export function Hello({ firstName }: { firstName: string }) {
  return <h1>{greet(firstName)}</h1>;
}
```

</details>

<details>
<summary><b>Node.js + Nodemailer</b></summary>

```ts
import nodemailer from 'nodemailer';
import { greet } from 'wolacz';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

await transporter.sendMail({
  from: 'Shop <shop@example.com>',
  to: user.email,
  subject: 'Your order has shipped',
  text: `${greet(user.firstName, { style: 'formal' })},\n\nyour order is on its way.`,
});
```

</details>

## ⚙️ How it works

```mermaid
flowchart LR
  A[Name] --> B{Your exceptions?}
  B -- yes --> R[Vocative]
  B -- no --> C{Built-in dictionary?}
  C -- yes --> R
  C -- no --> D{Ending rule matches?}
  D -- yes --> R
  D -- no --> U[Name unchanged]
```

1. **Your exceptions** (`options.exceptions`) always win.
2. **Dictionary** of irregular forms — _Paweł_, _Aleksander_, _Kacper_, short diminutives like _Ola_ or _Ania_.
3. **Ending rules** — about 30 suffix rules (e.g. `-t → -cie`, `-ek → -ku`, `-ia → -io`), most specific first.
4. If nothing matches, the name is returned unchanged.

## ⚠️ Limitations

- Some diminutives have **two correct forms** (_Olu_ / _Olo_). `vocative` returns the more common one; `vocativeDetailed` lists the other in `alternatives`.
- **Foreign names** are best effort: _Kevin → Kevinie_ works, but unusual names may stay unchanged.
- A few rare forms are still waiting for linguistic verification — they are listed in [`test/fixtures/doubtful.ts`](./test/fixtures/doubtful.ts).
- Only first names, only the vocative case. Surnames and other cases are out of scope for now.

## 🤝 Contributing

Found a wrong form? [Open an issue](https://github.com/hubertkubiak/wolacz/issues/new?template=wrong-vocative.yml) — the name, what you got and what you expected is all it takes.
Want to fix it yourself? See [CONTRIBUTING.md](./CONTRIBUTING.md).

## 📄 License

[MIT](./LICENSE) © Hubert Kubiak-Zwoliński

<p align="center"><sub>Made with ❤️ for everyone who has ever received <i>“Witaj, Paweł!”</i> in an e-mail.</sub></p>
