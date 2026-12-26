# nagrany.github.io

Strona projektu **Nagrany**, dostępna pod adresem <https://nagrany.github.io>.

- `index.html`, `en/index.html`: strona główna po polsku i angielsku
- `privacy/index.html`, `en/privacy/index.html`: polityka prywatności
- `404.html`: strona błędu
- `assets/`: style, przełącznik motywu, ilustracje i zrzuty ekranu aplikacji

Strona jest statyczna: nie ma kroku budowania i nie ładuje niczego z innych serwerów. Po zmianie na gałęzi `main` GitHub Pages publikuje ją od razu.

Podgląd lokalny:

```bash
python3 -m http.server 8000
```

## Zasady

- Zmieniając tekst, popraw obie wersje językowe.
- Kolory i ilustracje są wspólne z aplikacją. Tekst ma kontrast co najmniej 4,5:1 w jasnym i ciemnym motywie, a przyciski i linki poza zdaniami mają co najmniej 44 px.
- Zrzuty ekranu pokazują zmyślone nagranie i zmyślone dane. Nie zastępuj ich prawdziwymi zgłoszeniami.
- `assets/img/og-image.png` (1200 × 630) powstaje z `og-image.svg`.
