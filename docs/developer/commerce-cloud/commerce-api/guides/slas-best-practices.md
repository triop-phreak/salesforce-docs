---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83959e1e9f9f64470a379638428f51f514a402cf578d0bf93fc034fe71f19f91
title: SLAS Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-best-practices.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fa20a863ef53f08323cfda68906101ed9e4e71e1ddcc4a6494caefb1414aede
products:
  - B2C Commerce
---
# SLAS Best Practices

Follow best practices for the Shopper Login and API Access Service (SLAS) to maximize security and performance. Recommended steps include using a private client in production, using Strict Client Auth for private clients, offering passwordless login when your storefront supports it, and rotating a guest shopper’s session after they place an order.

## Use a Private Client in Production

Use a private SLAS client in production. A private client stores the client secret on your server, which keeps production authentication more secure than a public client. Use a private client for a full-stack web app or any app with a backend-for-frontend (BFF).

If you use PWA Kit or Storefront Next with [Hybrid Auth](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-authentication.md), a private client is highly recommended for maximum security.

A public client is appropriate only when the app cannot store a client secret securely. The recommendation is to use a private client with a backend-for-frontend (BFF) layer.

For setup and login flows, see [Private SLAS Client Use Cases](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-private-client.md).

## Strict Client Auth

Strict Client Auth is a highly recommended setting for private clients, which requires all `/login` and `/authorize` requests to pass their credentials directly in the `x-slas-client-auth` header. This feature is part of a broader set of protections to help keep authentication endpoints secure and resilient against automated threats. Public clients don't support Strict Client Auth and ignore the `x-slas-client-auth` header if present.

**important:** Before you turn on Strict Client Auth for a client that a PWA Kit or Storefront Next storefront uses, upgrade the storefront to a version that sends the `x-slas-client-auth` header:

- Storefront Next 1.5.0 or later.
- PWA Kit 3.22.0 or later, using the SLAS private client proxy. If your PWA Kit storefront passes the client secret to `commerce-sdk-react` directly instead of using the proxy, social login (`/authorize`) doesn't send the header.

Earlier storefront versions don't send the header. If you turn on Strict Client Auth for a client that uses one of those versions, its `/login` and `/authorize` requests return a 401 Unauthorized error. Strict Client Auth still applies when your own backend sends the header.

Follow these steps to use Strict Client Auth.

1. From the SLAS Admin UI, create a new private client or edit an existing one.
2. Turn on **Strict Client Auth**. To review how Strict Client Auth interacts with the `x-slas-client-auth` header, expand the **Strict Client Auth Behavior Matrix** dropdown.

![Strict Client Auth feature toggle in the SLAS Admin UI](https://developer.salesforce.com/docs/media/commerce-api/slas-strict-client-auth.png)

3. Save the private client.

4. Include a valid `x-slas-client-auth` header on requests to `/login` and `/authorize` endpoints. Requests that don't include the header or include an invalid header return a 401 Unauthorized error. The header value must be a Base64-encoded string in the format `client_id:client_secret`.

```
x-slas-client-auth: Base64(client_id:client_secret)
```

SLAS validates the header against these criteria.

- The header value must be valid Base64.
- The decoded value must follow `client_id:client_secret` format with both values present.
- The `client_id` in the header must match the `client_id` query parameter.
- The `client_secret` must match the provisioned secret for the client.

**note:** SLAS validates the `x-slas-client-auth` header whenever it's included in the request, regardless of whether the client has Strict Client Auth turned on.

## Secure Shopper Login for Storefronts That Don't Use B2C Commerce Password-Based Login

If your headless, PWA Kit, or Storefront Next storefront doesn't use native B2C Commerce password-based login, restrict access to the SLAS `/login` endpoint. This applies if shoppers sign in only through a third-party identity provider (IDP), passwordless login, or passkeys.

To restrict access:

1. From the SLAS Admin UI, turn on the **Login Restrict** option for each client ID that your storefront uses.
![Login Restrict option turned on in the SLAS Admin UI](https://developer.salesforce.com/docs/media/commerce-api/slas-login-restrict-setting.png)
2. To confirm that you want to turn on the setting, acknowledge the warning. Then save the client. After you save, all calls to the SLAS `/login` endpoint that use that client ID return a 403 error.
![Login Restrict Warning dialog in the SLAS Admin UI](https://developer.salesforce.com/docs/media/commerce-api/slas-login-restrict-warning.png)
3. As an extra layer of protection, add a custom rule in your SCAPI eCDN zone that blocks requests to the `/oauth2/login` path. For instructions, see [eCDN Custom Rules](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-custom-rules.md).

## Passwordless Login

Prefer passwordless login for shopper authentication when your storefront supports it. Passwordless login verifies a shopper’s identity without a password and offers protection against cyberattacks such as phishing and brute-force password cracking. SLAS supports one-time passwords (OTPs) and passkeys. For current storefront support, see [Passwordless Login Feature Support](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-passwordless-login-overview.md#passwordless-login-feature-support).

### Bind the One-Time Password to the Shopper

As a best practice and to maximize security, send both `login_id` and `channel_id` on `POST /oauth2/passwordless/token` when you exchange a passwordless one-time password for an access token. Set `login_id` to the same value as the login identifier sent when the one-time password was requested (`user_id` on `POST /oauth2/passwordless/login`, or `login_id` when registering a customer). Don't change spelling or capitalization. Set `channel_id` to the same site sent when the one-time password was requested. PWA Kit 3.22.0 or later and Storefront Next 1.5.0 or later send both values. If you upgraded only some storefront packages or customized the passwordless login pages, see [Troubleshoot Passwordless Login for PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/passwordless-login.html#troubleshoot-passwordless-login) or [Troubleshoot Passwordless Login for Storefront Next](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-passwordless-login.html#troubleshoot-passwordless-login).

For a request example, see [Exchange the TOTP for an Access Token](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-passwordless-login.md#exchange-the-totp-for-an-access-token).

## Leaked Credentials on SLAS Login

Leaked Credentials Detection applies to `POST /shopper/auth/v1/organizations/{organizationId}/oauth2/login` because SLAS submits shopper credentials as HTTP Basic in the `Authorization` header. For a leaked-credentials match, use a SCAPI-zone rate-limiting rule with the `block` action (HTTP 429). Start the rule with the `log` action, review the matches, and then switch to `block`. Don't use a `managed_challenge`, `js_challenge`, or `legacy_captcha` action. For storefront form login and rule examples, see [Bot Management](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-management.html). For leaked-credentials detection and SCAPI-zone availability controls, see [Security](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/security.md).

For an early warning of credential stuffing, turn on alerts for the login anomaly detector that Salesforce creates in Log Center. The detector doesn't block login attempts. See [Manage Anomaly Detectors in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_anomaly_detectors.htm&type=5).

## Refresh Token Service Protection

To protect against refresh-token replay abuse, SLAS limits how frequently a single refresh token can be exchanged at `/oauth2/token`.

- A refresh token can be exchanged up to 3 times within 60 seconds.
- Additional attempts return an HTTP 429 (Too Many Requests) response with a `Retry-After` header.
- Repeated use of a revoked, expired, or unknown token can also return an HTTP 429 response.

To avoid hitting these limits, review your integration to make sure it doesn't reuse or concurrently exchange the same refresh token, and make sure your application correctly handles HTTP 429 responses.

## Delete Shopper Rate Limiting

The SLAS Admin [Delete Shopper](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=deleteShopper) endpoint is rate limited to 100 requests per minute per tenant by default.

- Requests that exceed this limit return an HTTP 429 (Too Many Requests) response.
- When you receive a 429 response, wait before retrying. A 429 response blocks further requests until a 10-minute time-to-live (TTL) period expires. Requests sent before the TTL expires don't return a valid response, so wait for the TTL to expire before retrying.

## SCAPI Zone Rate Limiting

The SLAS limits in Refresh Token Service Protection and Delete Shopper Rate Limiting stay in place. A refresh token can be exchanged up to 3 times in 60 seconds, and Delete Shopper is limited to 100 requests per minute per tenant. Add rate-limiting rules on the SCAPI zone in Production Business Manager, in front of those limits. A rule applies to Development, Staging, and Production unless you scope it by the org ID in the URL path. See [SCAPI Zone](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-scapi.md).

## Custom Header Forwarding

SLAS forwards `c_*` custom headers to ECOM on the `/login` endpoint. Use this to pass per-request context to third-party security and bot mitigation solutions integrated with your storefront.

To take advantage of this, prefix any custom header you want forwarded with `c_`.

## Preserve OAuth State in Trusted Agent On Behalf Flows

The OAuth `state` parameter is preserved end-to-end through the [Trusted Agent On Behalf](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-trusted-agent.html) (TAOB) flow, providing consistent state handling across the authorization and token requests. For details on passing the `state` parameter in a TAOB flow, see [Specify TAOB Parameters for Guest Shoppers](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-trusted-agent.html#specify-taob-parameters-for-guest-shoppers).

## Handle the Audience (`aud`) Claim

As a best practice, don't validate or hardcode the specific value of the `aud` claim in your applications, as its format may change over time. Applications should rely on standard OAuth/OIDC token validation and use the `aud` claim only to verify that the token is intended for the receiving service, rather than matching a specific expected value.

## Mitigate Guest Token Reuse

Prevent guest order data from appearing in a shopper's registered account by rotating the guest session immediately after receiving a guest order. Treat every completed guest order as a session boundary. In the recommended flow, after order confirmation, request a fresh guest token from SLAS using `grant_type=client_credentials`. Then, replace the currently stored access token and refresh token with the new ones.

If a guest later registers on the same device, the registered profile has no association with prior guest orders. By isolating guest sessions, you enable privacy-first guest shopping on retail kiosks, public computers, and shared devices where multiple guest shoppers browse and checkout sequentially.

### Recommended Guest Token Flow

![Sequence diagram showing guest token rotation flow with order placement, session rotation, and later registration](https://developer.salesforce.com/docs/media/commerce-api/slas-guest-token-reuse-flow.png)

The recommended flow triggers upon order confirmation, when a POST `/orders` request succeeds (1).

**note:** Ideally, make order confirmation the trigger for session rotation. This step marks the strongest boundary for guest shopper activity.  
Alternatively, use these trigger points, in order of preference:

1. After payment completion, if using a multi-step checkout with deferred order creation.
2. On logout. SLAS already handles this via `/logout`. However, this trigger doesn't help if the guest never explicitly logs out before registering.

#### Session Rotation Step 1: Get a Fresh Guest Token

Send a POST request to `/token` with `grant_type` set to `client_credentials` (2). Passing the client credentials allows the client application to get access and refresh tokens for guest user through a trusted server. For more information, see [getAccessToken](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken).

```
POST /shopper/auth/v1/organizations/{organizationId}/oauth2/token
Content-Type: application/x-www-form-urlencoded
grant_type=client_credentials&channel_id={siteId}
```

The response includes a new `access_token` and `refresh_token`.

#### Session Rotation Step 2: Swap Tokens in the Storefront

Replace the stored `access_token` and `refresh_token` with the values returned in Step 1 (3). All subsequent B2C Commerce API calls use the new session.

#### Result: Empty Order List Following Account Registration

The benefit of session rotation shows up if the guest shopper subsequently registers an account (4). The previous guest order data doesn’t appear in the registered account profile.

To demonstrate this result, the sequence diagram shows that after registering an account and authorizing a new session, calling [getCustomerOrders](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-customers?meta=getCustomerOrders) returns an empty order list.

### Edge Cases to Consider

When implementing a session rotation flow for guest tokens, keep these edge cases in mind.

| Scenario                                          | Recommendation                                                                                                                                                                                                                                                                                         |
| :------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Guest places multiple orders in one session       | Rotate after **each** order, or at minimum after the last order before the session ends.                                                                                                                                                                                                               |
| Guest refreshes page between revoke and new token | Treat revoke+new-token as an atomic operation (no user-visible gap).                                                                                                                                                                                                                                   |
| Guest has items in cart when session rotates      | Transfer the basket to the new session if needed, or perform the rotation only after checkout completes (cart is empty). Cart is managed by the [Shopper Baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=Summary) API, keyed by `customer_id.` |
| Public client without `client_secret`             | Use `token_type_hint=refresh_token` with the refresh token in the revoke call; for the new guest token, use `client_credentials` with Proof Key for Code Exchange (PKCE) if required by the client configuration.                                                                                      |
| Session Bridge (SESB/hybrid) flows                | Rotate before the session bridge, not after. SESB flows intentionally preserve guest context across the bridge.                                                                                                                                                                                        |

## Additional Best Practices Resources

- [Shared responsibility Model](https://help.salesforce.com/s/articleView?id=cc.b2c_shared_responsibility_model.htm&language=en_US&type=5)
- [Bot Management Guide](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-management.html)
- [Bot Mitigation Best Practices for Flash Sales](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-mitigation-sk.html)
- [SCAPI Zone Security](https://developer.salesforce.com/docs/commerce/commerce-api/guide/security.html)
- [Anomaly Detection in LogCenter](https://help.salesforce.com/s/articleView?id=cc.b2c_anomaly_detection.htm&type=5)
- [How to use the self service eCDN tool in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&language=en_US&type=5)
