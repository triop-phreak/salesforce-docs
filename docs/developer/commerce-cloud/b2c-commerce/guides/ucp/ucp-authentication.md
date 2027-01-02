---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 523300c7c72b354130317c22ac7b1a0fd2e6ed486185167992664c22a4d39fd2
title: Checkout Session Authentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-authentication.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f818eb0afeaa65f3815af2e1fd01e9d2000801ec415444ec90e3c06a121a9d7e
products:
  - B2C Commerce
---
# Checkout Session Authentication

Checkout Session APIs and, starting with B2C Commerce release 27.1, Catalog APIs are authorized with the Shopper Login and API Access Service (SLAS). This page covers the SLAS private client and scopes you need to call those APIs.

The **business profile** at `/.well-known/ucp` is unauthenticated. Configure and publish that profile in [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md).

- [Calling Checkout Session APIs](#calling-checkout-session-apis) — required scope and a SLAS private client for each platform
- [Calling Catalog APIs](#calling-catalog-apis) — catalog lookup scope
- [Create a SLAS Private Client](#create-a-slas-private-client)
- [Request an Access Token](#request-an-access-token)

## Calling Checkout Session APIs

`POST`, `GET`, and `PUT` on `/checkout-sessions`, plus `complete` and `cancel`, require a SLAS access token.

The required shopper scope is:

```
dev.ucp.shopping.checkout:manage
```

A token without that scope can't create, update, complete, or cancel a checkout session. Storefront SLAS clients typically don't include it, so create a **new SLAS private client** for UCP rather than reusing a public storefront client.

As a best practice, create a separate SLAS private client for each platform that you enable, such as Google, Meta, and TikTok Ads, and give each platform only its own client ID and secret. You can then rotate or revoke one platform's credentials without affecting the others.

## Calling Catalog APIs

Starting with B2C Commerce release 27.1, `POST /catalog/lookup` and `POST /catalog/product` require a SLAS access token with this shopper scope:

```
dev.ucp.shopping.catalog.lookup:read
```

Add it to each SLAS private client that you use for Checkout Session APIs. Platforms use these endpoints to look up products and variants by identifier. See [Catalog Lookup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-catalog-lookup.md).

## Create a SLAS Private Client

Create the client in the SLAS Admin UI. Sign in with Account Manager credentials. You need the **SLAS Organization Administrator** role and the correct instance filters. The full role setup and client-creation steps are in [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html). You should create a **separate client** for each platform you enable UCP for.

To access the SLAS Admin UI, replace `{short-code}` with the short code for your B2C Commerce instances:

```
https://{short-code}.api.commercecloud.salesforce.com/shopper/auth-admin/v1/ui/
```

Then:

1. Click **Clients**, and then click **Add Client**.
2. Select the tenant for the B2C Commerce instance.
3. Select **BFF or Web App** in **Which App Type will be used?** so SLAS creates a private client and generates a client secret.
4. In **Enter the shopper scopes**, include `dev.ucp.shopping.checkout:manage` and, starting with release 27.1, `dev.ucp.shopping.catalog.lookup:read`. Separate scopes with a space.
5. Associate the client with the site (channel) you are enabling for UCP.
6. Copy the client ID and the generated secret. The secret is displayed only once.

**important:** Don't add shopper scopes such as `dev.ucp.shopping.checkout:manage` to an Account Manager API client. Shopper API scopes belong on SLAS clients. See [SLAS Clients](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas.html#slas-clients).

Alternatively, create the client with the SLAS Admin API or the B2C Commerce CLI (`b2c slas client create`). Those options are covered in [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html).

## Request an Access Token

For guest checkout—the usual way to call Checkout Session APIs from Postman or a similar tool—use the private-client **client credentials** grant. The numbered guest-user flow is in [Private SLAS Client Use Cases](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-private-client.html):

- Send an `Authorization` header with a Base64-encoded `client_id:client_secret` string.
- Set `grant_type=client_credentials`.
- Include `channel_id` set to your site ID. Guest `client_credentials` requests without `channel_id` fail.
- Request the scope `dev.ucp.shopping.checkout:manage`. To call Catalog APIs, also request `dev.ucp.shopping.catalog.lookup:read`, separated by a space.

Send the returned access token as `Authorization: Bearer` on Checkout Session and Catalog requests.
