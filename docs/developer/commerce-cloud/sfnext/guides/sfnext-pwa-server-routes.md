---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e2efbbcdb73b516ee547d0064f23e2944f4cf8cb6edc13c04db10c70bdd80a3
title: Server Routes Differences with PWA Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-pwa-server-routes.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-server-routes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01996eeb659e1b6a820d473ee2629ee7be96e201dff45ccc7a98754f92eefe1f
products:
  - B2C Commerce
---
# Server Routes Differences with PWA Kit

PWA Kit server routes are typically centralized as Express handlers in SSR server code. Storefront Next replaces that with file-based resource routes and loader/action handlers using standard Web `Request`/`Response` APIs. This distributes server behavior across route modules and aligns API endpoints with routing conventions.

## Key Differences

| Aspect           | PWA Kit                     | Storefront Next                        |
| ---------------- | --------------------------- | -------------------------------------- |
| Pattern          | Express routes in `ssr.js`  | File-based resource routes             |
| Configuration    | Centralized in one file     | Distributed across route files         |
| Request API      | Express `req`/`res` objects | Web Standard `Request`/`Response`      |
| Route Definition | `app.get('/path', handler)` | Export `loader`/`action` from file     |
| Dynamic Routes   | Express params (`/:param`)  | File naming (`$param`)                 |
| Middleware       | Express middleware chain    | React Router middleware exports        |
| Client Execution | Server only                 | Optional `clientLoader`/`clientAction` |

## PWA Kit Express Routes

```javascript
// Single file: app/ssr.js
app.get("/api/search", async (req, res) => {
  const query = req.query.q;
  const results = await searchProducts(query);
  res.json(results);
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const session = await login(email, password);
  res.json(session);
});
```

## Storefront Next Resource Routes

```typescript
// src/routes/resource.search.ts
export function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q");
  const results = await searchProducts(query);
  return Response.json(results);
}

// src/routes/resource.auth.login.ts
export async function action({ request }: ActionFunctionArgs) {
  const { email, password } = await request.json();
  const session = await login(email, password);
  return Response.json(session);
}
```

## Key Similarities

- Both support GET (loaders) and POST/PUT/DELETE (actions).
- Both can set cache headers and response status codes.
- Both integrate with SLAS for authentication callbacks.
- Both can proxy Commerce API calls.
- Both support dynamic route parameters.

## Storefront Conversion Considerations

Keep these tips in mind when you convert your PWA Kit storefront to Storefront Next.

- Route extraction: Move logic from `ssr.js` callbacks into separate route files.
- Request handling: Convert Express `req.body`/`req.query` to `request.json()`/`URL.searchParams`.
- Response handling: Convert `res.json()` to `Response.json()`.
- Middleware: Use React Router middleware exports instead of Express middleware.
- Client-side option: Consider adding `clientLoader` for endpoints that can run on the client.
