# AngularJS 1.x Task & Expense Manager

A comprehensive sample app demonstrating most core AngularJS (1.x) concepts:

- Modules & Dependency Injection
- Routing with `ngRoute` (with active-link highlighting in the nav)
- Controllers (Dashboard, Tasks, Expenses)
- Services/Factories (TaskService, ExpenseService)
- Custom Directives (`<task-card>`, `<expense-chart>`)
- Custom Filters (statusFilter, currencyFormat, propsFilter)
- Two-way binding
- Form validation and error display
- `$http` for loading mock data
- `$broadcast`/`$on` eventing
- LocalStorage persistence
- `ngAnimate` view/list transitions

## How to run

1. Unzip the project.
2. Serve the folder via any static server (to allow XHR to `app/data/mock-data.json`). Examples:
   - Python 3: `python3 -m http.server 8080`
   - Node http-server: `npx http-server -p 8080`
3. Open `http://localhost:8080/` in your browser.

> Note: The app uses CDN scripts for AngularJS 1.8.3, `ngRoute`, and `ngAnimate`, and loads the Inter font from Google Fonts (it falls back to the system font when offline).

## Design

The UI is a clean card-based layout:

- **Header** with the app logo, icon navigation (the current page is highlighted) and a theme toggle.
- **Dashboard** with summary cards (total / completed / pending tasks, total spend), a task progress bar and a spend-by-category chart.
- **Tasks** and **Expenses** pages place the "add" form on the left and the list on the right; on narrow screens they stack into one column.
- Task cards show a colour-coded priority badge, due date and status; completed tasks are struck through.
- The expense list shows a total for whatever is currently filtered.
- Empty filters show a "no results" message instead of a blank area.

### Accessibility and colour contrast

All colours are defined as CSS variables (design tokens) at the top of `app/css/style.css`, in a light and a dark set. Every text/background pair is chosen to meet **WCAG 2.1 AA**:

- Text has at least 4.5:1 contrast (body text is about 17:1, secondary text about 7.6:1).
- Input borders and focus rings have at least 3:1 contrast, so form fields are clearly visible.
- Keyboard focus is shown with a visible outline, icon-only buttons have `aria-label`s, and form errors are announced with `role="alert"`.
- Animations are turned off for users who enable "reduce motion" in their OS.

When changing colours, edit the variables in `:root` (light) and `:root[data-theme="dark"]` (dark) rather than hard-coding colours in individual rules, and keep the contrast ratios above.

## Theme toggle

The sun/moon button at the right of the header switches between the **light** and **dark** themes.

- On first visit the app follows the operating system's light/dark setting (`prefers-color-scheme`).
- Once you use the toggle, your choice is saved in localStorage under the key `taskExpense.theme` and reused on later visits.
- A small inline script in `index.html` applies the theme before the page renders, so there is no flash of the wrong theme.
- The theme is set via a `data-theme` attribute on `<html>`; the toggle logic (`toggleTheme()`) lives in the `run` block of `app/app.js`.

To reset to the system default, remove `taskExpense.theme` from localStorage (browser DevTools → Application → Local Storage).

## Cache busting

Static servers such as `python3 -m http.server` let browsers cache files, which can leave you looking at old CSS, JS or view templates after an edit. To avoid this, every asset URL carries a version number:

- `index.html`: the stylesheet and scripts are loaded with `?v=3`.
- `app/app.js`: view templates are loaded with `ASSET_VERSION`.

**When you change any CSS, JS or view file, increase both numbers** so browsers fetch the new versions.

## Project structure

```
index.html                 App shell: header, nav, theme toggle, script includes
app/
  app.js                   Module, routes, active-nav helper, theme toggle
  css/style.css            Design tokens (light + dark) and all styles
  controllers/             DashboardCtrl, TasksCtrl, ExpensesCtrl
  services/                TaskService, ExpenseService (localStorage + mock data)
  directives/              <task-card>, <expense-chart>
  filters/                 statusFilter, currencyFormat, propsFilter
  views/                   dashboard.html, tasks.html, expenses.html
  data/mock-data.json      Seed data loaded on first run
```
