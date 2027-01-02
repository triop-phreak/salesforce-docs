---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b40ee01baa1c56462695777ca753b22220943a99853da3dca312bb8d386b1ef6
title: Use Client Context Tokens for Guest Shoppers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-client-context-tokens.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-client-context-tokens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 459805ba11813e50493d8a48151a82c675a1b6bc69f33aafb115a27560eedf72
products:
  - B2C Commerce
---
# Use Client Context Tokens for Guest Shoppers

Use Client Context Tokens (CCT) for guest requests to supported B2C Commerce API (SCAPI) operations. A signed session identifier keeps each guest's activity together. Registered shoppers continue to use the existing authentication flow.

## Benefits

- **Improved performance:** Guest sessions don't require individual shopper-token creation and refresh requests to SLAS, reducing authentication requests.
- **Reduced dependency on SLAS:** A request with a valid CCT can still succeed if SLAS is temporarily unavailable.
- **Smaller cookie footprint:** Guest sessions don't need access-token or refresh-token cookies, reducing request header size.
- **Configurable guest sessions:** Set a guest session lifetime that meets your storefront's needs. Storefront Next verifies the signed session identifier and its expiry.
- **Improved security:** CCT stays on the server and is never sent to the browser. The guest session cookie is signed and HttpOnly.

## Before You Begin

- Use Storefront Next version 1.6.0 or later.
- Use a private Shopper Login and API Access Service (SLAS) client.
- Set `COMMERCE_API_SLAS_SECRET` in your Managed Runtime environment. See [Manage Environment Variables with the B2C CLI](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-cli.md#manage-environment-variables-with-the-b2c-cli).
- Check the OpenAPI security declaration for each guest SCAPI operation, including any inherited top-level declaration. It must include `ShopperClientContextToken`. Add the operation's required scopes to your SLAS client.

**note:** Make sure that Hybrid Auth isn't enabled in Storefront Next or on the B2C Commerce instance when using CCT.

## Configure Your SLAS Client

Add the `sfcc.client_context` scope to your private SLAS client. This scope is required for CCT. Keep the scopes required by your storefront's API calls.

Update your client in the SLAS Admin UI. See [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guides/authorization-for-shopper-apis.md).

## Enable CCT

Set these Managed Runtime environment variables for your storefront:

| Environment variable | Value |
| --- | --- |
| `PUBLIC__app__auth__clientContextTokenEnabled` | `true` |
| `COMMERCE_API_SLAS_SECRET` | Your private SLAS client secret |

Storefront Next handles guest authentication for supported SCAPI operations. You don't need to add CCT headers to generated-client requests.

For an existing storefront, updating the SDK alone doesn't update your storefront code. Apply the CCT integration from a supported template before enabling CCT.

## Set the Guest Session Lifetime

To change the CCT guest session lifetime, set `PUBLIC__app__commerce__api__guestSessionExpirySeconds`. The minimum is `300` seconds (5 minutes). Values above `2592000` seconds (30 days) are capped at 30 days. This setting controls the guest session, not CCT expiry.

## Custom SCAPI Endpoints

For a registered custom SCAPI endpoint:

1. Confirm that the endpoint supports CCT and your SLAS client has its required scope.
2. Update the endpoint's OpenAPI security declaration and regenerate the client with `sfnext scapi add` using the updated tooling.
3. Call the endpoint through the Storefront Next SCAPI client. The client handles authorization.

You don't need to regenerate the client when you change the CCT setting.

Registering an endpoint or updating its schema doesn't add CCT support. The [Custom API authentication documentation](https://developer.salesforce.com/docs/commerce/commerce-api/guides/custom-api-authentication.md) currently lists `ShopperToken` for shopper endpoints. Confirm that your endpoint supports CCT before enabling it.

Direct `fetch` or `openapi-fetch` calls don't automatically receive CCT authorization. Don't send Storefront Next CCT credentials to third-party services.

## Validate and Troubleshoot

Test guest browsing, cart, checkout, wishlist, and tracking consent. Test registration, login, logout, returning guests, registered shoppers, custom APIs, and existing guest sessions where applicable.

If a guest request fails, check the private SLAS client, secret, required scopes, and CCT support for the operation. Search storefront logs for `[CCT]` using the request correlation ID. See [Troubleshoot Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-env-var-troubleshoot.md) and [Troubleshoot with Logs](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-logging.md).

To return to the existing guest authentication flow, set `PUBLIC__app__auth__clientContextTokenEnabled` to `false`. Test the effect on active guest sessions and baskets before rolling back.
