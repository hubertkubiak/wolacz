<p align="center">
  <a href="./README.md">🇬🇧 English</a> · 🇵🇱 Polski
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg">
    <img alt="wolacz — Cześć, Tomku! Polskie imiona w wołaczu. Animowane przykłady: Tomek → Tomku, Hubert → Hubercie, Kasia → Kasiu." src="./assets/banner.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/wolacz"><img alt="wersja w npm" src="https://img.shields.io/npm/v/wolacz?color=d4213d"></a>
  <a href="https://www.npmjs.com/package/wolacz"><img alt="pobrania tygodniowo" src="https://img.shields.io/npm/dw/wolacz"></a>
  <a href="https://github.com/hubertkubiak/wolacz/actions/workflows/ci.yml"><img alt="status CI" src="https://img.shields.io/github/actions/workflow/status/hubertkubiak/wolacz/ci.yml?branch=main&label=CI"></a>
  <img alt="pokrycie testami 100%" src="https://img.shields.io/badge/coverage-100%25-brightgreen">
  <a href="https://bundlephobia.com/package/wolacz"><img alt="rozmiar paczki (min+gzip)" src="https://img.shields.io/bundlephobia/minzip/wolacz?label=min%2Bgzip"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-ready-3178c6?logo=typescript&logoColor=white">
  <img alt="zero zależności" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <a href="./LICENSE"><img alt="licencja MIT" src="https://img.shields.io/npm/l/wolacz"></a>
  <a href="https://www.npmjs.com/package/wolacz#provenance"><img alt="npm provenance" src="https://img.shields.io/badge/npm-provenance-blue?logo=npm"></a>
</p>

<p align="center">
  <b>Pisz <i>„Cześć, Tomku!”</i> zamiast <i>„Cześć, Tomek!”</i></b><br>
  Odmienia polskie imiona przez wołacz — do maili, newsletterów i powitań w aplikacjach.
</p>

- 🪶 **Malutka** — ok. 2 kB min+gzip, tree-shaking, działa w przeglądarce, Node, Deno, Bun i na edge.
- 🧠 **Radzi sobie z nieregularnymi imionami** — _Paweł → Pawle_, _Maciek → Maćku_, _Aleksander → Aleksandrze_, imiona podwójne, zdrobnienia.
- 🔒 **Zero zależności** — pełne typy, czyste funkcje, wydania podpisane przez npm provenance.

<p align="center"><a href="https://hubertkubiak.github.io/wolacz/"><b>▶️ Wypróbuj na żywo w playgroundzie</b></a></p>

## 🚀 Szybki start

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

## ✨ Przed → po

| Imię       | Wołacz              | Co tu jest trudne             |
| ---------- | ------------------- | ----------------------------- |
| Hubert     | **Hubercie**        | `t` → `cie`                   |
| Tomek      | **Tomku**           | ruchome _e_ w zdrobnieniach   |
| Maciek     | **Maćku**           | ruchome _e_ + zmiękczenie     |
| Paweł      | **Pawle**           | nieregularny temat            |
| Aleksander | **Aleksandrze**     | nieregularny temat            |
| Michał     | **Michale**         | `ł` → `le`                    |
| Grzegorz   | **Grzegorzu**       | spółgłoska stwardniała → `-u` |
| Kasia      | **Kasiu**           | żeńskie zdrobnienie → `-u`    |
| Ola        | **Olu** (lub _Olo_) | dwie poprawne formy           |
| Melania    | **Melanio**         | pełne imię, nie zdrobnienie   |
| Kuba       | **Kubo**            | imię męskie na `-a`           |
| Jan-Paweł  | **Janie-Pawle**     | imię podwójne                 |

## 📖 API

### `vocative(name, options?)`

Zwraca imię w wołaczu. Zachowuje wielkość liter, imiona podwójne odmienia człon po członie.

```ts
vocative('Hubert'); // 'Hubercie'
vocative('HUBERT'); // 'HUBERCIE'
vocative('Anna Maria'); // 'Anno Mario'
vocative('Jan-Paweł'); // 'Janie-Pawle'
vocative('Jerzy'); // 'Jerzy' (bez zmian)
```

**Opcje** (działają też w `vocativeDetailed` i `greet`):

| Opcja        | Typ                      | Opis                                                                                |
| ------------ | ------------------------ | ----------------------------------------------------------------------------------- |
| `gender`     | `'male' \| 'female'`     | Wymusza rodzaj, gdy imię jest niejednoznaczne.                                      |
| `exceptions` | `Record<string, string>` | Własne formy. Mają najwyższy priorytet; wielkość liter w kluczach nie ma znaczenia. |

```ts
vocative('Nikol', { gender: 'male' }); // 'Nikolu'
vocative('Mietek', { exceptions: { Mietek: 'Mieciu' } }); // 'Mieciu'
```

### `vocativeDetailed(name, options?)`

Jak `vocative`, ale mówi też, _skąd_ wzięła się forma — przydatne do debugowania i logów.

```ts
vocativeDetailed('Hubert');
// { input: 'Hubert', vocative: 'Hubercie', gender: 'male', source: 'rule', rule: 'male-t-cie' }

vocativeDetailed('Ola');
// { input: 'Ola', vocative: 'Olu', gender: 'female', source: 'dictionary', alternatives: ['Olo'] }
```

`source` to jedno z: `'custom-exception'`, `'dictionary'`, `'rule'`, `'unchanged'`.

### `greet(name, options?)`

Gotowe powitanie. Domyślny `style` to `'informal'`.

| `style`      | mężczyzna               | kobieta            |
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

Zgaduje rodzaj na podstawie pierwszego imienia: na `-a` → żeński, pozostałe → męski, z wbudowaną listą wyjątków.

```ts
detectGender('Anna'); // 'female'
detectGender('Kuba'); // 'male'
detectGender('Nikol'); // 'female'
```

Każda funkcja rzuca `TypeError` dla pustego imienia lub błędnych opcji.

## 🍳 Przepisy

<details>
<summary><b>Mail powitalny</b></summary>

```ts
import { greet } from 'wolacz';

function welcomeEmail(firstName: string): string {
  return `${greet(firstName, { style: 'friendly' })},\n\ndziękujemy, że jesteś z nami!`;
}

welcomeEmail('Małgorzata'); // 'Droga Małgorzato,\n\ndziękujemy, że jesteś z nami!'
```

</details>

<details>
<summary><b>Pipe w Angularze</b></summary>

> 💡 Gotowe standalone'owe pipe'y: **[ngx-wolacz](https://github.com/hubertkubiak/ngx-wolacz)** — `npm install ngx-wolacz`, potem `{{ name | vocative }}` i `{{ name | greet: 'formal' }}`. Albo napisz własny w kilku linijkach:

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
  from: 'Sklep <sklep@example.com>',
  to: user.email,
  subject: 'Twoje zamówienie zostało wysłane',
  text: `${greet(user.firstName, { style: 'formal' })},\n\nTwoja paczka jest już w drodze.`,
});
```

</details>

## ⚙️ Jak to działa

```mermaid
flowchart LR
  A[Imię] --> B{Twoje wyjątki?}
  B -- tak --> R[Wołacz]
  B -- nie --> C{Wbudowany słownik?}
  C -- tak --> R
  C -- nie --> D{Pasuje reguła końcówki?}
  D -- tak --> R
  D -- nie --> U[Imię bez zmian]
```

1. **Twoje wyjątki** (`options.exceptions`) zawsze wygrywają.
2. **Słownik** form nieregularnych — _Paweł_, _Aleksander_, _Kacper_, krótkie zdrobnienia jak _Ola_ czy _Ania_.
3. **Reguły końcówek** — ok. 30 reguł (np. `-t → -cie`, `-ek → -ku`, `-ia → -io`), od najbardziej szczegółowej.
4. Jeśli nic nie pasuje, imię wraca bez zmian.

## ⚠️ Ograniczenia

- Niektóre zdrobnienia mają **dwie poprawne formy** (_Olu_ / _Olo_). `vocative` zwraca częstszą, `vocativeDetailed` podaje drugą w `alternatives`.
- **Imiona obce** to „best effort”: _Kevin → Kevinie_ działa, ale nietypowe imiona mogą zostać bez zmian.
- Kilka rzadkich form czeka na weryfikację językową — lista w [`test/fixtures/doubtful.ts`](./test/fixtures/doubtful.ts).
- Tylko imiona i tylko wołacz. Nazwiska i pozostałe przypadki są na razie poza zakresem.

## 🤝 Współtworzenie

Znalazłeś złą formę? [Zgłoś issue](https://github.com/hubertkubiak/wolacz/issues/new?template=wrong-vocative.yml) — wystarczy imię, otrzymana i oczekiwana forma.
Chcesz poprawić sam? Zajrzyj do [CONTRIBUTING.md](./CONTRIBUTING.md).

## 📄 Licencja

[MIT](./LICENSE) © Hubert Kubiak-Zwoliński

<p align="center"><sub>Zrobione z ❤️ dla każdego, kto dostał kiedyś maila zaczynającego się od <i>„Witaj, Paweł!”</i>.</sub></p>
