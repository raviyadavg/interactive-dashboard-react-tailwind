# Copilot Instructions

## Project Overview
A React + Vite dashboard application that visualizes task/order data with filtering and status tracking. Lightweight UI using Tailwind CSS classes inline, with Recharts for visualization.

## Architecture & Data Flow

**Core Pattern:** Unidirectional data flow from `App.jsx` (state owner) → filtered data → components

```
mockData (src/data/mockData.js) 
  ↓
App.jsx [state: status, search via localStorage]
  ├→ FilterBar (input handler)
  ├→ DonutChart (click → status selection)
  └→ DataTable (display filtered results)
```

**Key design decision:** Single source of truth in App.jsx with localStorage persistence. All filtering happens at parent level; components are stateless presenters.

## Essential Files & Responsibilities

- **src/App.jsx** - State management, data filtering, component orchestration. Center of all logic.
- **src/component/DonutChart.jsx** - Uses Recharts `PieChart` with `innerRadius` for donut effect. Click handler passes status back via `onSelect` callback.
- **src/component/FilterBar.jsx** - Simple controlled input for name-based search. Uses `setSearch` callback.
- **src/component/DataTable.jsx** - Maps filtered rows into table rows. Displays name, status, amount (₹ currency).
- **src/data/mockData.js** - Source data: array of `{id, name, status, amount}` objects. Status values: "Completed", "Pending", "Failed".

## Styling Approach

Uses **inline Tailwind CSS classes** (no Tailwind config needed). Key utilities:
- Layout: `flex`, `gap-6`, `w-full`, `max-w-4xl`
- Spacing: `p-2`, `p-6`, `mt-4`, `mb-4`
- Typography: `text-2xl`, `font-bold`
- Tables: `border`, `border-t`, `bg-gray-100`

No separate CSS modules per component. All styling in JSX strings.

## Build & Development Workflow

```bash
npm run dev      # Start Vite HMR server on localhost:5173
npm run build    # Production build to dist/
npm run lint     # ESLint via .eslintrc.js rules
npm run preview  # Preview built app locally
```

**Dev environment:** Vite with React plugin. Fast refresh enabled via Babel. No TypeScript setup (yet).

## Component Patterns

1. **Functional components only** - All components are function exports, taking props
2. **No prop drilling beyond 2 levels** - Parent (App) → Direct children
3. **Callbacks, not Redux** - `setStatus` and `setSearch` passed as props for state updates
4. **Stateless components** - FilterBar, DataTable, DonutChart don't hold internal state; App is the state container
5. **Array mapping with keys** - DataTable uses `key={row.id}`, DonutChart uses `key={index}`

## Data & State Management

- **State location:** App.jsx (`status`, `search`)
- **Persistence:** localStorage automatically syncs on state change via `useEffect`
- **Filtering logic:** Two-part condition:
  ```javascript
  (!status || item.status === status) && item.name.toLowerCase().includes(search.toLowerCase())
  ```
  (Empty status shows all; status + search are AND'd together)

- **Chart data:** Computed on render by filtering source data by status counts

## External Dependencies

- **react** ^19.2.0 - Core UI
- **react-dom** ^19.2.0 - Rendering
- **recharts** - Pie/Donut chart visualization (install if missing: `npm install recharts`)

⚠️ **DonutChart requires recharts** - import line already present but package not in package.json. Add if not installed.

## Common Tasks

| Task | Location | Notes |
|------|----------|-------|
| Add new status value | mockData.js, DonutChart.jsx COLORS array | Update filter logic and color mapping |
| Modify table columns | DataTable.jsx `<th>` and `<td>` rows | Ensure mockData has matching fields |
| Change colors | DonutChart.jsx `COLORS` array (hex) | Order matches chart legend order |
| Add local persistence fields | App.jsx `useEffect` + localStorage calls | Mirror `status` and `search` pattern |
| Fix styling | Component JSX className strings | Use Tailwind utilities inline |

## ESLint & Code Quality

Config in `eslint.config.js` - includes React hooks rules. Run `npm run lint` before commits. No TypeScript enforcement yet; not a barrier to JS components.

## Conventions to Follow

1. Export components as `export default function ComponentName() { ... }`
2. Props are object destructured in function params
3. Classnames written inline as single strings (no clsx/classnames lib)
4. Data transformations (filter, map) happen in App.jsx, not components
5. Callbacks flow upward (child events → parent handlers)

## Debugging Tips

- Check localStorage if filters don't persist: `localStorage.getItem("status")`
- Verify mockData.js matches status values hardcoded in App.jsx
- Recharts issues often need explicit `width` and `height` props on chart components
- Use browser DevTools React tab to inspect App state and prop drill
