# Angular application structure

- `core/`: singleton API services, models, guards, interceptors and app-wide infrastructure.
- `features/`: business features grouped by domain (home, products, about, contact).
- `shared/`: reusable UI components, directives and pipes used by multiple features.
- `app.routes.ts`: application route definitions.
- `app.component.ts`: top-level site shell (header, router outlet, footer).
- Keep each feature page template in a sibling `.html` file and reference it with `templateUrl`.

Keep feature-specific components inside their feature. Keep HTTP calls in `core/services`; components should not call HttpClient directly.

The product hierarchy is `RO Plant` (Commercial, Industries), `Atta Chakki` (Commercial, Industries), and `Geyser` (Electric, Gas). The API serves product photos from `Amrutdhara.API/wwwroot/Images/<Category>/<Subcategory>/`; product records store the matching public path in `ImageUrl`.

The Acuas template assets and license are kept under `src/assets/acuas`. Retain the HTML Codex and ThemeWagon footer attribution required by the template license.
