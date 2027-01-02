---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 547c809339305821fd9fa56bdfd764c47ad10797d1a3dede0ac7843d9ab20e70
title: Shopper Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-shopper-context.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-shopper-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2125eff2d51b4bf970bb6ca85704facff1a90f6b65f366a91c9eacb78cd6a5cb
products:
  - B2C Commerce
---
# Shopper Context

Shopper Context enables personalized commerce experiences by associating session-level attributes—such as source codes, customer groups, custom qualifiers, and assignment qualifiers—with a shopper's session. These attributes influence pricing, promotions, product sorting, and other backend behaviors, and you don't need to change individual API calls.

This integration wraps the [Shopper Context API](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=Summary) and manages qualifier state through server middleware, cookies, and a React hook.

## Feature Flag

By default, Shopper Context is disabled. Turn it on with an environment variable or configuration:

```bash
PUBLIC__app__features__shopperContext__enabled=true
```

When Shopper Context is off, the middleware exits early and doesn't call Salesforce Commerce API (SCAPI).

## How It Works

Qualifiers enter the system through two paths:

1. URL query parameters: The server middleware extracts qualifiers from the URL on every request (for example, `?src=spring-sale&deviceType=mobile`).
2. React hook: The `useShopperContext` hook lets components update qualifiers from UI interactions (for example, store selector, coupon input).

Both paths merge new qualifiers with the current state stored in cookies, then send the full merged context to SCAPI with a PUT request that fully replaces the existing context. The integration writes the updated state back to cookies for subsequent requests.

The SCAPI `personalized=none` query parameter tells SCAPI to skip Shopper Context. If Shopper Context can change a response, leave the request unclassified and don't set `personalized=none` explicitly. See [Classify Non-Personalized Responses](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-api-integration.md#classify-non-personalized-responses).

## Qualifier Support

The template supports the following qualifiers from the [Shopper Context API](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=type%3AShopperContext) out of the box:

| API Field              | URL Parameter | Notes                                                        |
| ---------------------- | ------------- | ------------------------------------------------------------ |
| `sourceCode`           | `src`         | Campaign/source code for attribution and promotion targeting |
| `couponCodes`          | `couponCodes` | Comma-separated list of coupon codes                         |
| `customQualifiers`     | `deviceType`  | For example, `?deviceType=mobile`                            |
| `assignmentQualifiers` | `store`       | For example, `?store=boston`                                 |

`effectiveDateTime`, `customerGroupIds`, `clientIp`, and `geoLocation` aren't enabled by default. To turn them on, update `SHOPPER_CONTEXT_SEARCH_PARAMS` in `src/lib/shopper-context/constants.ts`. Verify that the API supports the qualifier—see the [ShopperContext type reference](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=type%3AShopperContext). The `geoLocation` qualifier is a structured object, so it typically needs additional handling.

To add a validation layer on commerce API requests, consider the [Shopper Context Hooks](https://github.com/SalesforceCommerceCloud/shopper_context_hooks) cartridge. It intercepts calls to create/update context and validates the body against a predefined scope for a given client ID.

## Cookies

Shopper Context uses two `httpOnly` cookies to persist qualifier state on the server. The server reads qualifier state from the cookies, so the integration doesn't refetch the full context from SCAPI on every request. The middleware also includes those qualifiers in subsequent GET calls without extra API round-trips.

| Cookie          | Base Name                 | Default Expiry | Format      | Purpose                           |
| --------------- | ------------------------- | -------------- | ----------- | --------------------------------- |
| Shopper Context | `storefront-next-context` | 6 hours        | JSON object | All qualifiers except source code |
| Source Code     | `dwsourcecode`            | 30 days        | Bare string | Source code qualifier             |

The `dwsourcecode_*` cookie stores the bare source-code string (for example, `email`) rather than a JSON object so SFRA storefronts running side-by-side can read the same cookie name and value format directly.

On each request, the middleware reads current state from cookies, merges in any new qualifiers, sends the merged context to SCAPI if anything changed, and writes updated cookies back. New values overwrite existing keys. The merge preserves unmentioned keys.

## Customization

To add a new qualifier, edit `SHOPPER_CONTEXT_SEARCH_PARAMS` in `src/lib/shopper-context/constants.ts`. After you add a qualifier, the template supports it automatically in both URL query parameters and the `useShopperContext` hook.

To update qualifiers programmatically from a component, use the `useShopperContext` hook. It accepts the same qualifier keys used in URL parameters and updates SCAPI and cookies without a full page navigation.

```typescript
import { useShopperContext } from "@/hooks/use-shopper-context";

function StoreSelector() {
  const { updateQualifiers, isLoading, error, success } = useShopperContext();

  const handleStoreChange = (storeId: string) => {
    updateQualifiers({ store: storeId });
  };

  return (
    <select onChange={(e) => handleStoreChange(e.target.value)} disabled={isLoading}>
      <option value="boston">Boston</option>
      <option value="nyc">New York</option>
    </select>
  );
}
```

## Expiry

- Browser cookies: The storefront clears these cookies when the shopper logs out or if authentication fails. The shopper context cookie expires after 6 hours, and the source code cookie expires after 30 days. Cookie expiry values are defined in `src/lib/shopper-context/constants.ts`.
- API-side context: The API ties context to the USID (Unique Shopper ID). The API doesn't currently notify the storefront when the backend clears context, so the storefront can't detect the change. The next request re-creates the context when the shopper sets new qualifiers.
