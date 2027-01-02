---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d02f9f52f7db84fdd216927177d09483cf29c704a927c03e2ec50c7d4c7a59c9
title: Routing Differences with PWA Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-pwa-routing.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-routing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c204008a46e8d86eb19829878ef25580bf50e780ba509850a92295b118ada788
products:
  - B2C Commerce
---
# Routing Differences with PWA Kit

PWA Kit uses React Router 5 with programmatic route arrays and manual splitting patterns. Storefront Next uses React Router 7 file-based routing with native nested layouts, typed loaders/actions, and automatic route-level splitting. Migrating generally means converting centralized route configuration into route files and moving route data logic into exports.

## Key Differences

| Aspect           | PWA Kit                              | Storefront Next                                                                                           |
| ---------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Router Version   | React Router 5                       | React Router 7 (framework mode)                                                                           |
| Route Definition | Programmatic (array in `routes.jsx`) | File-based (files in `routes/`)                                                                           |
| Code Splitting   | Manual via `@loadable/component`     | Automatic per route file                                                                                  |
| Data Fetching    | Inside components (hooks)            | Outside components (`loader`/`clientLoader`)                                                              |
| Loading States   | Manual `isLoading` flags             | Declarative via Suspense                                                                                  |
| Nested Layouts   | Manual component composition         | Built-in via `<Outlet />`                                                                                 |
| Resource Routes  | Express routes in `ssr.js`           | Action files (`action.*.tsx`)                                                                             |
| Multisite URLs   | `configureRoutes()` expansion        | Declarative config in `config.server.ts` (`url.prefix`, `url.search`) with automatic detection middleware |
| Type Safety      | JavaScript                           | TypeScript with typed loaders                                                                             |

## Route Definition Comparison

PWA Kit:

```javascript
// Centralized route array
export const routes = [
  { path: "/product/:productId", component: ProductDetail },
  { path: "/account", component: Account },
  { path: "/account/orders", component: Orders },
];
```

Storefront Next:

```
src/routes/
├── product.$productId.tsx    # /product/:productId
├── account.tsx               # /account (layout)
├── account._index.tsx        # /account (index)
└── account.orders.tsx        # /account/orders
```

## Navigation API Comparison

**PWA Kit (React Router 5):**

```javascript
import { useHistory, useParams } from "react-router-dom";

const history = useHistory();
history.push("/cart");
history.replace("/new-path");
```

**Storefront Next (React Router 7):**

```typescript
import { useNavigate, useParams } from "react-router";

const navigate = useNavigate();
navigate("/cart");
navigate("/new-path", { replace: true });
```

## Key Similarities

1. Dynamic Parameters: Both use `:param` syntax (PWA Kit in path string, Storefront Next in file name with `$`).
2. Catch-All Routes: Both support wildcard routes (`*` in PWA Kit, `$.tsx` in Storefront Next).
3. Programmatic Navigation: Both provide hooks for imperative navigation.
4. Route Parameter Access: Both provide `useParams()` hook for accessing URL parameters.

## Storefront Conversion Considerations

1. Route File Creation: Each route in `routes.jsx` becomes a separate file in `src/routes/`.
2. Naming Convention: Learn the flat routes naming pattern (`$` for params, `.` for nesting).
3. Data Fetching: Move data fetching from component hooks to `loader`/`clientLoader` exports.
4. Layout Routes: Use layout routes with `<Outlet />` instead of manual nesting.
5. Resource Routes: Convert Express API routes to `action.*.tsx` files.
6. Loading States: Replace `isLoading` checks with Suspense boundaries via `createPage`.

## References

- [React Router 5 Documentation](https://v5.reactrouter.com/)
- [React Router 7 Documentation](https://reactrouter.com/)
- [React Router Flat Routes](https://reactrouter.com/how-to/file-route-conventions)
- [Loadable Components](https://loadable-components.com/)
