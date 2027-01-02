---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84ba21df942e7f49cc7898c0d2038663c82762adf8f0617dda85e45d1104670f
title: Log Out Multiple Shoppers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-batch-logout.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-batch-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4973e3ce2272b147448cadb1748629b5639ab899e7690795ea091f77625c8fb
products:
  - B2C Commerce
---
# Log Out Multiple Shoppers

Starting with B2C Commerce version 26.9, use the [`batchLogout`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=batchLogout) endpoint of the Shopper Login and API Access Service (SLAS) Admin API to log out up to 50 shoppers across all their sessions. Identify each shopper by their login ID and authenticate the request with a [SLAS admin token](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#get-a-slas-admin-token) or an [Account Manager access token](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html#request-an-access-token) with the appropriate permissions. The `batchLogout` endpoint is not currently supported for third party identity provider (IDP) workflows.

For example, use this endpoint to:

- Invalidate every session for shopper accounts affected by a security incident.
- Force reauthentication for a group of shoppers as part of an account-security or support workflow.

For a shopper-initiated logout, use the [`logoutCustomer`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=logoutCustomer) endpoint instead. That endpoint revokes the access token and the refresh token supplied by the shopper's session. Batch logout is an administrative operation and affects every session associated with each successful login ID.

## Understand the Logout Behavior

For each valid login ID, SLAS revokes all active refresh tokens and inactivates all active access tokens issued before the request. The shopper must then authenticate again using their configured login method. Batch logout doesn't change the shopper's password or other account credentials.

## Send a Batch Logout Request

### Authorize the Request

Authenticate the request with a SLAS admin token or Account Manager access token.

- For manual requests or testing, get a [SLAS admin token](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#get-a-slas-admin-token) from the SLAS Admin UI. Your Account Manager user must have the [SLAS Organization Administrator role and the correct instance filters](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#slas-admin-ui-set-up-user-roles-and-filters).
- For automated integrations, configure an [Account Manager API client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html#create-an-api-client) with the Salesforce Commerce API and Sandbox API User [roles](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_roles.htm&type=5) for the target instance, and use the client’s credentials to [request an access token](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html#request-an-access-token).

### Send the Request

Gather the access token, the short code, the tenant ID, and the site ID for the B2C Commerce instance. See [Base URL and Request Formation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/base-url.md#configuration-values).

Send up to 50 shopper login IDs in the `loginIds` array. Login IDs are case-insensitive.

By default, SLAS looks up each login ID among shoppers who authenticate with B2C Commerce credentials. Starting with B2C Commerce version 26.10, to log out shoppers who authenticate through a third-party identity provider (IDP), add the optional `idp_origin` query parameter. Set it to the IDP name exactly as it was entered when the IDP was created in SLAS, including letter case. The value can be up to 200 characters, and SLAS applies it to every login ID in the request. If you omit `idp_origin` or leave it blank, SLAS uses `ecom`.

```bash
curl "https://{SHORT_CODE}.api.commercecloud.salesforce.com/shopper/auth-admin/v1/tenants/{TENANT_ID}/batch-logout?channelId={SITE_ID}" \
--request 'POST' \
--header 'Content-Type: application/json' \
--header "Authorization: Bearer {ACCESS_TOKEN}" \
--data-raw '{
  "loginIds": [
    "user1@example.com",
    "user2@example.com"
  ]
}'
```

This example logs out shoppers who authenticate through an IDP named `okta`.

```bash
curl "https://{SHORT_CODE}.api.commercecloud.salesforce.com/shopper/auth-admin/v1/tenants/{TENANT_ID}/batch-logout?channelId={SITE_ID}&idp_origin=okta" \
--request 'POST' \
--header 'Content-Type: application/json' \
--header "Authorization: Bearer {ACCESS_TOKEN}" \
--data-raw '{
  "loginIds": [
    "user3@example.com",
    "user4@example.com"
  ]
}'
```

To log out shoppers who authenticate through different IDPs, send a separate request for each IDP.

A syntactically valid request returns `200 OK` even when SLAS can't log out one or more shoppers. Check each entry in the `results` array instead of relying on the HTTP status alone. A login ID that doesn't match a shopper returns a `failure` status. Duplicate login IDs return a `not_processed` status.
