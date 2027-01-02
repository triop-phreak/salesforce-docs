---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e30c552fbf5bb58da8389223a1ad64be0edd54d13d691647515a182ea47daa8
title: OAuth Terminology
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-remote-access-terminology.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-remote-access-terminology.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bc7f0bd7d0a4cdac9df2493266a61010c2c6660caf8153b7609310ef7b48ae9
products:
  - Mobile App
---
# OAuth Terminology

- Access Token

  - : A value used by the consumer to gain access to protected resources on behalf of the user, instead of using the user’s Salesforce credentials. The access token is a session ID, and can be used directly.

- Authorization Code

  - : A short-lived token that represents the access granted by the end user. The authorization code is used to obtain an access token and a refresh token.

- External Client App or Connected App

  - : An application external to Salesforce that uses the OAuth protocol to verify both the Salesforce user and the external application.

- Consumer Key

  - : A value used by the consumer—in this case, the Mobile SDK app—to identify itself to Salesforce. Referred to as `client_id`.

- Consumer Secret

  - : A secret that the consumer uses to verify ownership of the consumer key. To heighten security, Mobile SDK apps do not use the consumer secret.

- Refresh Token

  - : A token used by the consumer to obtain a new access token, without having the end user approve the access again.

- Remote Access Application (DEPRECATED)

  - : A _remote access application_ is an application external to Salesforce that uses the OAuth protocol to verify both the Salesforce user and the external application. A remote access application is implemented as an external client app or connected app. Remote access applications have been deprecated in favor of external client apps or connected apps.
