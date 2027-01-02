---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afa906158c7d282b9b8afa52a343a5f04707a606335096ae6fa1d2ecdcedcef5
title: Session Bridging Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-session-bridge-overview.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-session-bridge-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdedbed9e64fa4f292de9219d8ecd3645f084f911b1728b032e4710b110708ba
products:
  - B2C Commerce
---
# Session Bridging Overview

Clients can interact with the B2C Commerce platform using controllers, HTTP APIs, or both. Controllers and APIs use different authentication and authorization (authnz) methods, which means you must “bridge” the different authnz methods in hybrid implementations to keep them in sync for shopper login, logout, and other shopper-related events.

This topic provides an approach for “session bridging” using a hybrid SCAPI/OCAPI and B2C Commerce controller implementation. You can use this approach as a guide when working with PWA Kit or any other headless Backend for Frontend (BFF). For additional session bridging instructions that apply when using a hybrid implementation (SiteGenesis/SFRA and PWA Kit), see [Phased Headless Rollouts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/phased-headless-rollouts.html#2-session-bridging). In our case, session bridging involves synchronizing a SLAS JWT (for SCAPI) with a session `dwsid` (for B2C Commerce controllers), or vice versa. At any time, the browser must be able to make a request to either the controller or an API and be recognized as the same shopper.

Note: SLAS tokens can be used with all SCAPI and OCAPI Shopper APIs, but using SCAPI is preferred.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


## SCAPI and Controller Authnz Overview

This section outlines the authnz methods for a headless implementation using PWA Kit and hybrid authentication (Hybrid Auth), providing a guide for other headless implementations.

**note:** As of B2C Commerce 25.3, Hybrid Auth is the functional equivalent and replacement for Plugin SLAS.

PWA Kit uses SCAPI for authnz, while B2C Commerce controllers use Hybrid Auth. For details, see [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-authentication.md) and
[Phased Headless Rollouts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/phased-headless-rollouts.html).

Make sure you:

- Understand the authnz methods of whatever components you include in your headless implementation.
- Minimize the use of session bridging (POST sessions and POST customers/auth). Only create a session if necessary and reuse existing sessions for as long as possible.
- For optimal performance, apply the same approach to JWT creation for SCAPI/OCAPI calls.

Summary of SCAPI and B2C Commerce controller authnz mechanisms:

| **Client Access** | **Access Method**                                                                                                                                                  | **Expiry Time**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | **Refresh Token**                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| SCAPI             | Retrieve SLAS access tokens (in the form of a JWT):                                                                                                                | JWT access tokens are valid for 30 minutes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | For up to 90 days, you can use the refresh token provided by SLAS to get a new access token. |
| Controllers       | Use sessions that are identified by HTTP cookies prefixed with `dw`. The `dwsid` cookie contains your Session ID and is used by the server to locate your session. | <ul style="font-size: var(--table-cell-text-base); margin-left: 0px;"><li>Sessions are valid for 30 minutes and are automatically extended by 30 minutes when a request is made to a controller during the session. After 30 minutes without a request, the session expires.</li><li>Important: If you make a request after a session expires, a new session is initiated. No error is returned.</li><li>Sessions can be extended for up to six hours, and you can configure the six-hour [session timeout](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&type=5) value in Business Manager by navigating to **Administrator** > **Sites** > **Manage Sites** > **Site** > **Settings** > **Session Timeout**</li></ul> | N/A                                                                                          |

**note:** Basket lifetime is different from session lifetime and configured separately. To learn more see [Configure Basket Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_basket_preferences.htm&language=en_US&type=5).

## Events That Require Session Bridging

You must perform session bridging for various lifecycle events, for example: when a shopper first lands on a storefront, when a shopper subsequently logs in or out, and when tokens or sessions expire.

The call flows that are detailed in the following sections are the flows that PWA Kit and Hybrid Auth (the functional equivalent and replacement for Plugin SLAS) use. The purpose of these flows is to obtain a JWT (SLAS access token) and a `dwsid` (session) that reference the same shopper, so that subsequent requests are in sync, regardless of whether those requests come from an API or a controller.

### Session Bridging for New Shoppers

These flows are for new shoppers who have never before visited your storefront. The series of calls you must make depends on whether a shopper first lands on a headless/PWA site or the B2C Commerce (SFRA) site.

**note:** You can choose to store the refresh token in different ways, including persisting the SLAS JWT and refresh token on your BFF or, alternatively, sending them back to the client. For all flows discussed in our approach, it is assumed that the SLAS refresh token that is associated with the shopper is stored in a cookie that is accessible both from the server and from JavaScript.

#### Shopper First Lands on the Headless Site (PWA Kit)

In our case, we are using PWA Kit, but the following guidance applies to any BFF:

1. Get a JWT From SLAS. Depending on whether you’re using a public or private client, the flow varies. If you use a SLAS private client, you only need to call `getAccessToken`.
   1. Call SLAS[`authorizeCustomer`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=authorizeCustomer) (`oauth2/authorize)`
   2. Call SLAS[`getAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken) (`oauth2/token`)
2. You now have a SLAS token, which includes a JWT that you can use to access the APIs, and a refresh token you can use to get a new JWT.
3. Call OCAPI Shop[`/sessions`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-sessions?meta=Exchange%2BJWT)_`.`_
4. You now have a cookie with a `dwsid` that is associated with your JWT.

With a SLAS access token and a Session ID, you can make requests using either APIs or controllers.

The following image shows the request flow for new shoppers landing on a headless site:

![New shopper basket creation in headless implementation](https://developer.salesforce.com/docs/media/commerce-api/shopper-new-headless.png)

#### Shopper First Lands on B2C Commerce (SFRA)

In this flow, the browser makes a request to B2C Commerce, which automatically creates a session and returns a `dwsid` for any request that meets the following criteria:

- Doesn’t contain a DWSID cookie.
- The session referenced by the cookie is expired or otherwise invalid.

Use [Hybrid Auth](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-authentication.md), which is the functional equivalent and replacement for Plugin SLAS, or manually perform the following steps:

1. Get a JWT From SLAS. Depending on whether you’re using a public or private client, the flow varies. If you use a SLAS private client, you only need the token call, not the authorize call.
   1. Call SLAS[`authorizeCustomer`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=authorizeCustomer) (`oauth2/authorize)`
   2. Call SLAS[`getSessionBridgeAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getSessionBridgeAccessToken) (`oauth2/session-bridge/token`)
2. You now have a SLAS token, which includes a JWT that you can use to access the APIs, and a refresh token you can use to get a new JWT.

The following image shows the request flow for new shoppers landing on a B2C Commerce site:

![New shopper basket creation process in B2C Commerce](https://developer.salesforce.com/docs/media/commerce-api/shopper-new-b2c.png)

### Session Bridging for Returning Shoppers

Returning guest and returning registered shopper flows are the same, but the sequence of calls depends on whether the shopper first landed on the headless storefront or B2C Commerce.

#### Returning Shopper on the Headless Site (PWA Kit)

1. Use the SLAS refresh token to call SLAS[`getAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken) (`oauth2/token?refresh_token=...`)
2. Call OCAPI Shop[`/sessions`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-sessions?meta=Exchange%2BJWT) to get new DW cookies for the shopper.
   1. Now you've got both an access token and a session to call APIs or controllers. The returning shopper is now logged in again.

The following image shows the request flow for the returning shopper on the headless site:

![Returning shopper basket retrieval in headless implementation](https://developer.salesforce.com/docs/media/commerce-api/shopper-return-headless.png)

#### Returning Shopper on B2C Commerce (SFRA)

If your browser doesn’t have a `dwsid` in its cookie jar to send, or the `dwsid` that you send is invalid or expired (maximum session life is six hours), then you will get a new session when the request is made to B2C Commerce and you must perform session bridging.\* \*
Use [Hybrid Auth](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-authentication.md), which is the functional equivalent and replacement for Plugin SLAS, or manually perform the following steps:

1. Use the refresh token to call SLAS[`getAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken) (`oauth2/token?refresh_token=...`)
2. Call OCAPI Shop[`/sessions`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-sessions?meta=Exchange%2BJWT) to get new DW cookies for the shopper.
3. Reload the page. This forces the page to be rendered using the newly acquired session.

The following image shows the request flow for a returning shopper on B2C Commerce:

![Returning shopper basket retrieval process in B2C Commerce](https://developer.salesforce.com/docs/media/commerce-api/shopper-return-b2c.png)

### Shopper Login

If a guest shopper logs in, the sequence of calls you need to make depends on whether the shopper logs in to the headless storefront or B2C Commerce.

If the guest shopper logs in to the headless storefront:

1. Provide the user's credentials to login with [oauth2/authorize](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=authorizeCustomer). At that point, you'll have a JWT for the logged in shopper.
2. Whatever `dwsid` you currently have references the guest session, which means it is stale.
   1. Call OCAPI Shop[`/sessions`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-sessions?meta=Exchange%2BJWT) with the logged in JWT to retrieve a `dwsid` for the logged-in shopper.

If the guest shopper logs in to B2C Commerce (SFRA):

1. Provide the user's credentials to login with [oauth2/authorize](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=authorizeCustomer). At that point, you'll have a JWT for the logged in shopper.
2. Call OCAPI Shop[`/sessions`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-sessions?meta=Exchange%2BJWT) with the logged in JWT to retrieve a `dwsid` for the logged-in shopper.
3. Return a redirect to the shopper so the page is re-rendered with the updated session.

### Shopper Logout

When a shopper logs out of your storefront, the sequence of calls you need to make depends on whether the shopper logs out of the headless storefront or B2C Commerce.

If the shopper logs out of the headless storefront:

1. Discard the current JWT and refresh token. You can log the customer out using the [loguoutCustomer](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=logoutCustomer) endpoint.
2. Obtain a new guest JWT using[`getAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken)_`.`_
3. Call OCAPI Shop[`/sessions`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-sessions?meta=Exchange%2BJWT)_._

If the shopper logs out of B2C Commerce (SFRA):

1. The existing session is automatically cleared.
2. However, the JWT still is logged in. Obtain a new guest JWT using[`getAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken)_`.`_

### SLAS Access Token Timeout

SLAS access tokens are good for 30 minutes from the time they are granted. You can decode the JWT and look at the `exp` field for the exact timestamp.

After 30 minutes elapses, the token can no longer be used to make an API request. If you make a request with an expired JWT, an error is thrown.

1. Use the refresh token to call SLAS[`getAccessToken`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken) (`oauth2/token?grant_type=refresh_token`) to get a new token.
   1. Note: Refresh tokens from public clients can only be redeemed once, while refresh tokens from private clients can be used for multiple days.
   2. For `prd` instances, refresh tokens are good for 90 days. For other instances, refresh tokens are good for nine days. The exact value can be found in [_TokenResponse_](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=type%3ATokenResponse)'s refresh_token_expires_in property.

### B2C Commerce Session Timeout

- When the session expires due to a timeout, the next call to B2C Commerce results in the OnSession hook firing, so this will be the same as the returning visitor scenario.
- For details on returning shopper behavior in SFRA, see the [SLAS Session Bridge Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-session-bridge-auth.md) guide.
