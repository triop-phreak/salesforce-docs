---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1794528cba2d64d19c41fb8952dd9bf3ea06cf6a36a3a15bffaa9d71fdd2b43f
title: Catalog Lookup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-catalog-lookup.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-catalog-lookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b81baf267ba6ff4a407ca51da7660f226e68e84d0f1a26199861fa56cf975283
products:
  - B2C Commerce
---
# Catalog Lookup

Starting with B2C Commerce release 27.1, a `2026-04-08` business profile advertises catalog lookup (`dev.ucp.shopping.catalog.lookup`). Platforms use it to look up your products and variants by identifier, with prices in the shopper's currency. There is no Business Manager setting for catalog lookup. It's available whenever **UCP Checkout** is **Active** for the site.

- [Catalog Endpoints](#catalog-endpoints)
- [Catalog Hooks](#catalog-hooks)
- [Request Limits](#request-limits)
- [Catalog Messages and Errors](#catalog-messages-and-errors)

## Catalog Endpoints

| Endpoint                | What it does                    |
| ----------------------- | ------------------------------- |
| `POST /catalog/lookup`  | Resolves a batch of identifiers |
| `POST /catalog/product` | Retrieves one product           |

Both endpoints require a SLAS access token with the `dev.ucp.shopping.catalog.lookup:read` scope. See [Calling Catalog APIs](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md#calling-catalog-apis). Both return HTTP `404` unless **UCP Checkout** is **Active** for the site.

## Catalog Hooks

Extension point prefixes: `sfcc.ucp.shopperCatalog.v1.lookupCatalog` for `/catalog/lookup` and `sfcc.ucp.shopperCatalog.v1.getProduct` for `/catalog/product`.

| Hook                                     | Transactional      | Typical Use                                                                    |
| ---------------------------------------- | ------------------ | ------------------------------------------------------------------------------ |
| `beforePOST(request)`                    | No (rollback-only) | Adjust the identifiers, `context`, or `filters` before any product is resolved |
| `modifyPOSTResponse(products, response)` | No (rollback-only) | Shape the response document only                                               |

`request` and `response` are the UCP catalog documents. Each hook returns a `dw.system.Status`. Both operations run in a rollback-only transaction, so anything a catalog hook writes is discarded.

- `beforePOST` runs after capability negotiation and before B2C Commerce reads the request, so changes to the identifiers, `context`, and `filters` take effect.
- `modifyPOSTResponse` runs once the response is built, in the currency it was priced in. It doesn't run when no product is returned. `products` maps each `id` in the response, including each returned variant, to its [Script Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.html). Read a variant's attributes from `products[variant.id]`.

## Request Limits

- `/catalog/lookup` accepts up to 24 identifiers, counted before duplicates are removed, and each identifier can be up to 256 characters. A request over either limit returns HTTP `400` with the code `request_too_large`.
- A request without identifiers (`ids` on `/catalog/lookup`, `id` on `/catalog/product`) returns HTTP `400` with the code `missing`.
- B2C Commerce checks the identifiers again after `beforePOST`. If your hook leaves no identifiers, or more than 24 on `/catalog/lookup`, the response is `hook_error` at HTTP `200`.

## Catalog Messages and Errors

- If a hook returns `Status.ERROR`, the response is replaced with an error response at HTTP `200`. The error uses the status code when it's a UCP message code, and `hook_error` otherwise. A hook that throws also returns `hook_error`.
- If capability negotiation fails, or the platform doesn't support catalog lookup, the response is `capabilities_incompatible` at HTTP `200`, and no catalog hook runs.
- On `/catalog/lookup`, each identifier that doesn't resolve to a product that can be added to a checkout gets an info message with the code `not_found`. On `/catalog/product`, a product that isn't found returns an `unrecoverable` error message with the code `not_found`. Neither is an HTTP error.
- Prices are in the request's `context.currency` when the site allows that currency. If the site doesn't allow it, prices are in the site's default currency, and the response has a `currency_changed` warning that lists the supported currencies. A price filter in that request is ignored. An unrecognized currency code returns HTTP `400` with the code `invalid_currency`.

## Related Reading

- [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md) - What the business profile advertises
- [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md) - SLAS client and scopes
- [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md) - Checkout hooks and UCP message codes
