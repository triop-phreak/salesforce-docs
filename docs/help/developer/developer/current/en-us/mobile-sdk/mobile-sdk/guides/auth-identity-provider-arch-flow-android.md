---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1cccb1474d30f7121158ce0ec996b0b4e30b452c91e51ad434ecf8592960a53
title: Android Architecture and Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/auth-identity-provider-arch-flow-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-identity-provider-arch-flow-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 594c47b753277dbb62393de5a81d1dd8f01a11925ef16112f27cecb116266ed0
products:
  - Mobile App
---
# Android Architecture and Flow

To kick off the identity provider flow, a user can open either an identity provider or an identity provider client app. In Android, the implementation differs depending on which side initiates it.

## Identity Provider Client

The following steps describe the identity provider flow when launched from an identity provider client.

1.  User launches the identity provider client and chooses “Log in with IDP”.
2.  Identity provider client swizzles to the identity provider for authentication.
3.  Identity provider completes authentication and swizzles back to the client app.

## Initiated by an Identity Provider

The following steps describe the identity provider flow when launched from an identity provider.

1.  User launches the identity provider app.
2.  User selects a client app.
3.  An authorization request for the current active user in the IDP app is sent to a Salesforce authorization endpoint.
4.  Identity provider app communicates with the selected client app in the background, passing the username (`user_hint`). If the client app has the user, it tells the user that it’s ready to go, and the flow continues to step 6.
5.  If the client app doesn’t have the user:
    - Client app responds back to identity provider app to request an authentication code.
    - Identity provider app gets the authentication code and sends it to the client app.
    - Client app performs the refresh token exchange for the authentication code and communicates to the IDP app that it’s ready to go.
6.  The identity provider app swizzles to the client app, which is now logged in.
