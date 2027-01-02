---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1988828e030b031f9291eb0361447c0a1f0eeef03af1638fbc053512979104bd
title: Private SLAS Client Use Cases
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-private-client.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-private-client.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32de4f319a0fc89ba22ccf2ed6fd0a9ef153cd133b613c0eaebfd721b177352d
products:
  - B2C Commerce
---
# Private SLAS Client Use Cases

**note:** Setting up SLAS and making your first request is covered in the Get Started guides. See [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/authorization-for-shopper-apis.md).

These use cases show how SLAS authorizes access to a Shopper API for private clients under different login scenarios.

Remember that any shopping app that is able to securely store a client secret is a private client. Full stack web apps and all shopping apps with a backend-for-frontend (BFF) must be provisioned as private clients.

## Prerequisites

- A SLAS private client created in the SLAS Admin UI (with a client secret). See [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/authorization-for-shopper-apis.md).
- Your short code, organization ID, and site ID. See [Base URL and Request Formation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/base-url.md).
- The relevant scopes assigned to your SLAS client. See [Authorization Scopes Catalog](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/auth-z-scope-catalog.md).

## Use Cases

Each use case demonstrates a different login scenario: guest user (no login), federated login, and B2C login.

Although all three use cases feature the Open Commerce API (OCAPI)’s `/baskets` endpoint, remember that a SLAS access token can be used with _any_ Shopper API endpoint.

Each step in the authentication flow is numbered and described in detail for all three use cases. The numbered steps are also illustrated with a diagram to help you visualize the process.

See the [Shopper Login and API Access Service (SLAS) API reference](https://developer.salesforce.com/docs/commerce/commerce-api/references?meta=shopper-login:Summary) for full details on how to make your API requests.

Explore these use cases interactively with a Postman collection: [Salesforce Commerce B2C SLAS Use Cases](https://www.postman.com/salesforce-developers/salesforce-developers/folder/zjwouu1/slas).

## Guest User

This use case describes what happens when the shopper adds a product to their basket without logging in first. It follows the [client credentials grant](https://tools.ietf.org/html/rfc6749#section-4.4) flow as defined by the OAuth 2.1 standard.

![Flow diagram showing SLAS private client authentication process for guest users](https://developer.salesforce.com/docs/media/commerce-api/slas-private-client-guest-user.png)

1. A shopper opens a B2C Commerce shopping app and starts interacting with it.
2. The shopping app requests an access token using the `/token` endpoint of the SLAS API.

   - The request must include an authorization header that contains a [Base64](https://en.wikipedia.org/wiki/Base64) encoded version of the following string: `<clientID>:<clientSecret>`. (Don’t forget to replace `<clientID>` and `<clientSecret>` with actual values before encoding the string.)
   - Example header value: `Authorization: Basic czZCaGRSa3F0MzpnWDFmQmF0M2JW`.
   - The client ID and client secret must be provisioned for the app by a SLAS Organization Administrator. See the [SLAS Admin API](https://developer.salesforce.com/docs/commerce/commerce-api/references?meta=slas-admin:Summary) for more information.
   - Required query parameter: `grant_type=client_credentials`.
   - Recommended query parameter (**will be required in the future**): `channel_id`.
   - Optional query parameter: `usid`. If you already have a Unique Shopper Identifier (USID) for the guest user, you can pass it in. Otherwise, a USID is generated for you by SLAS.
   - Best practice: reuse the USID for a shopper from the previous guest login so that you can tie that user to all the previous login attempts and enable personalization.

3. The endpoint responds with an access token in the form of a JSON Web Token (JWT), a `customer_id` string, a USID, and a refresh token.
4. The guest shopper adds a product to their basket.
5. The shopping app makes a request to the `/baskets` endpoint of OCAPI and provides a SLAS access token in the header.
6. The Baskets API saves a shopping basket with a `customer_id` string that is associated with the guest user.

## Registered User (Federated Login)

This use case describes what happens when a shopper logs in using a third-party identity provider before adding a product to their basket. It follows the [authorization code grant](https://tools.ietf.org/html/rfc6749#section-4.1) flow as defined by the OAuth 2.1 standard.

![SLAS private client authentication for federated registered users](https://developer.salesforce.com/docs/media/commerce-api/slas-private-client-registered-user-federated.png)

1. A shopper logs in to a B2C Commerce shopping app and chooses a third-party identity provider (IDP) to perform the authentication.
2. The shopping app makes a request to the `/authorize` endpoint of the SLAS API.

   - Required query parameters: `hint`, `response_type=code`, `client_id`, and `redirect_uri`.
   - The `hint` parameter specifies the name of the identity provider.
   - The `redirect_uri` parameter specifies what app route to redirect to when the login is complete.

3. The SLAS API redirects to the identity provider’s login page.
4. The shopper enters their credentials and consents.
5. If login is successful, the SLAS API responds with an authorization code and redirects to the shopping app.
6. The shopping app requests an access token using the `/token` endpoint of the SLAS API.

   - The request must include an authorization header that contains a [Base64](https://en.wikipedia.org/wiki/Base64) encoded version of the following string: `<clientID>:<clientSecret>`. (Don’t forget to replace `<clientID>` and `<clientSecret>` with actual values before encoding the string.)
   - Example header value: `Authorization: Basic czZCaGRSa3F0MzpnWDFmQmF0M2JW`.
   - The client ID and client secret must be provisioned for the app by a SLAS Organization Administrator. See the [SLAS Admin API](https://developer.salesforce.com/docs/commerce/commerce-api/references?meta=slas-admin:Summary) for more information.
   - Required query parameter: `grant_type=authorization_code`.

7. The endpoint responds with an access token in the form of a JSON Web Token (JWT), a `customer_id` string, a USID, and a refresh token.
8. The shopper adds a product to their basket.
9. The shopping app makes a request to the `/baskets` endpoint of OCAPI and provides a SLAS access token in the header.
10. The Baskets API saves a shopping basket with a `customer_id` string that is associated with the registered user.

## Registered User (B2C Commerce Login)

This use case describes what happens when a shopper logs in with credentials that are managed by a B2C Commerce instance before adding a product to their basket. It follows the [authorization code grant](https://tools.ietf.org/html/rfc6749#section-4.1) flow as defined by the OAuth 2.1 standard. It also uses a [proof key for code exchange](https://tools.ietf.org/html/rfc7636) (PKCE), as defined by RFC 7636.

![SLAS private client authentication for registered B2C Commerce users](https://developer.salesforce.com/docs/media/commerce-api/slas-private-client-registered-user-b2c.png)

1. A shopper logs in to a B2C Commerce shopping app and chooses to authenticate directly through the shopping app.
2. The shopping app generates two strings: `code_verifier` and `code_challenge`.

   - The `code_verifier` string is a random string.
   - The `code_challenge` is an encoded version of the `code_verifier` string using an SHA-256 hash.

3. The shopping app makes a request to the `/login` endpoint of the SLAS API.

   - The request must include an authorization header that contains a [Base64](https://en.wikipedia.org/wiki/Base64) encoded version of the following string: `<shopperUserID>:<shopperPassword>`. (Don’t forget to replace `<shopperUserID>` and `<shopperPassword>` with actual values before encoding the string.)
   - Example header value: `Authorization: Basic czZCaGRSa3F0MzpnWDFmQmF0M2JW`.
   - Required query parameters: `code_challenge`, `usid`, `channel_id`, `client_id`, and `redirect_uri`.

4. The SLAS API validates the user credentials, redirects to the redirect URI, and returns an authorization code.
5. The shopping app makes a request to the `/token` endpoint of the SLAS API.

   - The request must include an authorization header that contains a [Base64](https://en.wikipedia.org/wiki/Base64) encoded version of the following string: `<clientID>:<clientSecret>`. (Don’t forget to replace `<clientID>` and `<clientSecret>` with actual values before encoding the string.)
   - Example header value: `Authorization: Basic czZCaGRSa3F0MzpnWDFmQmF0M2JW`.
   - The client ID and client secret must be provisioned for the app by a SLAS Organization Administrator. See the [SLAS Admin API](https://developer.salesforce.com/docs/commerce/commerce-api/references?meta=slas-admin:Summary) for more information.
   - Required query parameters: `grant_type=authorization_code_pkce`, `code_verifier`, `code`, `client_id`, and `redirect_uri`.

6. The endpoint responds with an access token in the form of a JSON Web Token (JWT), a `customer_id` string, a USID, and a refresh token.

   - The response also includes an `enc_user_id` string that can be used to call Einstein APIs.

7. The shopper adds a product to their basket.
8. The shopping app makes a request to the `/baskets` endpoint of OCAPI and provides a SLAS access token in the header.
9. The Baskets API saves a shopping basket with a `customer_id` string that is associated with the registered user.

## Next Steps

Now that you’re familiar with the use cases with private clients, check out the [Public SLAS Client Use Cases](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-public-client.md).

When you’re ready to incorporate SLAS into your app, explore the [API reference](https://developer.salesforce.com/docs/commerce/commerce-api/references?meta=shopper-login:Summary) for the complete technical specifications for the SLAS endpoints.
