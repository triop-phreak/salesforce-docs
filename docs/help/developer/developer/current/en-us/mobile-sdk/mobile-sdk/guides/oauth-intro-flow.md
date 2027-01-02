---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ab2d888936ca8e06d6d4241769cbfa0bcd34aa54c3a86241086b934f8647bb4
title: OAuth 2.0 Authentication Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-intro-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-intro-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3aa367b8e213ef347a57d7ab9cd3c8b5ee2663fd3e40c70f4f332357b128381
products:
  - Mobile App
---
# OAuth 2.0 Authentication Flow

The authentication flow depends on the state of authentication on the device. The following steps assume that Salesforce authentication occurs at app startup.

Starting in Mobile SDK 14.0, the SDK can present a DPoP proof at login and on API calls. Salesforce then issues DPoP-bound tokens. See [OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md).

## First Time Authorization Flow

1.  The customer opens a Mobile SDK app.
2.  An authentication prompt appears.
3.  The customer enters a username and password.
4.  The app sends the customer’s credentials to Salesforce and, in return, receives a session ID as confirmation of successful authentication.
5.  The customer approves the app’s request to grant access to the app.
6.  The app starts.

## Ongoing Authorization

1.  The customer opens a mobile app.
2.  If the session ID is active, the app starts immediately. If the session ID is stale, the app uses the refresh token from its initial authorization to get an updated session ID.
3.  The app starts.

## PIN Authentication (Optional)

PIN protection is a function of the mobile policy and is used only when it’s enabled in the Salesforce external client app or connected app definition. See [About PIN Security](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/connected-apps-security-pin.md#topic-title).
