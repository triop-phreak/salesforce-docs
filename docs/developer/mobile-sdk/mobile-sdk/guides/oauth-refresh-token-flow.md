---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61e9fda73b8603e6044bf4c3124ff333d4bf6e94cdbd4857c747fa6c94df1823
title: OAuth 2.0 Refresh Token Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-refresh-token-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-refresh-token-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fab3642332825317d4dffa7cdcc3990b5c8593d1cb2c850b964d6ad7372edc32
products:
  - Mobile App
---
# OAuth 2.0 Refresh Token Flow

After a client—via an external client app or connected app—receives an access token, it can use a refresh token to get a new session when its current session expires. The external client app’s or connected app’s session timeout value determines when an access token is no longer valid and when to apply for a new one using a refresh token.

The refresh token flow involves the following steps.

1.  The external client app or connected app uses the existing refresh token to [request a new access token](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_refresh_token_flow.htm).
2.  After verifying the request, Salesforce [grants a new access token](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_refresh_token_flow.htm) to the client.

**note:** Mobile SDK apps can use the SmartStore feature to store data locally for offline use. SmartStore data is inherently volatile. Its lifespan is tied to the authenticated user as well as to OAuth token states. When the user logs out of the app, SmartStore deletes all soup data associated with that user. Similarly, when the OAuth refresh token is revoked or expires, the user’s app state is reset, and all data in SmartStore is purged. Carefully consider the volatility of SmartStore data when designing your app. This warning is especially important if your org sets a short lifetime for the refresh token.
