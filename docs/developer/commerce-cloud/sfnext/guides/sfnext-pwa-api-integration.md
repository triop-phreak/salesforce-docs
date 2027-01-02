---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a141b120df369dfbaed5008cb4d7ca338b21c6f0a4e1b22c19eaa202584b3944
title: API Integration Differences with PWA Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-pwa-api-integration.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-api-integration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4309309fcce6aded1622cde1c332ab479f008048ff258c7f1483161eb304073
products:
  - B2C Commerce
---
# API Integration Differences with PWA Kit

While both PWA Kit and Storefront Next use SCAPI for commerce functionality, they take fundamentally different approaches to API client architecture.

## Architecture

| Aspect            | PWA Kit                             | Storefront Next                             |
| ----------------- | ----------------------------------- | ------------------------------------------- |
| Package           | `@salesforce/commerce-sdk-react`    | `@salesforce/storefront-next-runtime/scapi` |
| Underlying Client | `commerce-sdk-isomorphic`           | `openapi-fetch`                             |
| Pattern           | React hooks                         | Direct API calls                            |
| Type Generation   | Manual TypeScript                   | Generated from OpenAPI specs                |
| Bundle Size       | Larger (includes React Query + SDK) | Smaller (lightweight client)                |

## API Call Location

| Aspect            | PWA Kit                              | Storefront Next       |
| ----------------- | ------------------------------------ | --------------------- |
| Reads (GET)       | Inside components via hooks          | In route loaders      |
| Writes (POST/PUT) | Inside components via mutation hooks | In action routes      |
| Authentication    | Automatic via provider               | Manual via middleware |

## Client Initialization

| Aspect | PWA Kit                    | Storefront Next                |
| ------ | -------------------------- | ------------------------------ |
| When   | Once at app root           | Per-request in loaders/actions |
| Where  | `CommerceApiProvider`      | `createApiClients()` helper    |
| Auth   | Automatic token management | Middleware injects tokens      |

## Caching

| Aspect       | PWA Kit                    | Storefront Next                  |
| ------------ | -------------------------- | -------------------------------- |
| Strategy     | React Query cache          | React Router revalidation        |
| Invalidation | Automatic after mutations  | Manual or via `shouldRevalidate` |
| Stale Time   | Configurable (default 10s) | No built-in stale time           |

## Code Examples Comparison

Fetching a product:

```jsx
// PWA Kit - in component
const { data: product, isLoading } = useProduct({
  parameters: { id: productId },
});
```

```typescript
// Storefront Next - in loader
const { data } = await clients.shopperProducts.getProduct({
  params: {
    path: { organizationId, id: productId },
    query: { siteId },
  },
});
```

Adding to Cart:

```jsx
// PWA Kit - in component
const addItem = useShopperBasketsMutation("addItemToBasket");
addItem.mutate({
  parameters: { basketId },
  body: { productId, quantity },
});
```

```typescript
// Storefront Next - in action route
const { data } = await clients.shopperBasketsV2.addItemToBasket({
  params: {
    path: { organizationId, basketId },
    query: { siteId },
  },
  body: [{ productId, quantity }],
});
```

## Key Similarities

- Both use SCAPI for commerce operations.
- Both support SLAS authentication.
- Both proxy API requests through the server.
- Both provide TypeScript support.

## Storefront Conversion Considerations

When migrating from PWA Kit to Storefront Next:

1. Move API calls to loaders: Replace `useProduct`, `useCategory`, and so on with loader fetches.
2. Move mutations to actions: Replace `useShopperBasketsMutation` with action routes.
3. Update parameter format: Change from `{ parameters: {} }` to `{ params: { path: {}, query: {} } }`.
4. Handle auth manually: Create auth middleware instead of relying on provider.
5. Remove React Query: No longer needed; caching handled by React Router.
6. Update error handling: Use `ApiError` class instead of hook error states.
7. Review non-personalized SCAPI responses: Before classifying affected requests, review custom hooks, fields, headers, schema overrides, and custom APIs. Remove explicit `personalized=none` values from individual requests when the central Storefront Next policy classifies the corresponding responses. See [Classify Non-Personalized Responses](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-api-integration.md#classify-non-personalized-responses).
