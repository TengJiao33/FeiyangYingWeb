# Local typefaces

`type.css` serves weight-variable WOFF2 fonts. The Latin family comes first in
the shared font stack so that mixed-language pages use Google Sans for digits.

- Google Sans Latin, normal and italic, from `@fontsource-variable/google-sans` 5.3.5. See `google-sans-OFL.txt`.
- Noto Sans SC from `@fontsource-variable/noto-sans-sc` 5.3.2. See `noto-sans-sc-OFL.txt`.

Chinese subsets match the characters in the current site. When adding new
copy, check coverage and add the corresponding subset and Unicode ranges
from Fontsource's `wght.css` if needed.

The earlier Noto Serif SC files from `@fontsource-variable/noto-serif-sc` 5.3.0 are
retained for reference. Their license is in `OFL.txt`. No page loads them.
