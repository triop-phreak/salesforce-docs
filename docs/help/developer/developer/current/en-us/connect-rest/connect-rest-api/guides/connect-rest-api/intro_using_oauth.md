---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9c4d10b25ca76d5097334676ace801e533e3d9fdb2fad1dfd7a02481e26a9d4
title: OAuth and Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_using_oauth.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34a6129afb8e4398d765e69a15d9ce7db98c65ef6638b2d4682ef8adbc34e9c4
products:
  - Salesforce Platform
---
# OAuth and Connect REST API

Connect REST API uses OAuth to securely identify your application before connecting to Salesforce. To use Connect REST API, create a REST entry point in your org. Salesforce defines this entry point as an external client app. See [Step Two: Set Up Authorization](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/CR_quickstart_oauth.md) to create your external client app.

## OAuth Flows

A user must be authenticated before accessing Salesforce. OAuth has multiple authentication flows. There are several steps in each authentication flow, as dictated by the OAuth standard and the type of application trying to access Salesforce. On successful authorization, the client application receives access and refresh tokens.

For more information about setting up external client app OAuth flows, see [Set Up OAuth Flows](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps_oauth_flow_config.htm&type=5) in Salesforce Help.

- **[Request Static Assets and Post Forms Directly from HTML](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_requesting_bearer_token_url.md)**  
  HTML pages that aren’t hosted on Salesforce have had difficulty displaying user and group images and posting file attachments in forms. The reason is that URLs for these assets require authentication, which is provided with a session cookie when pages are hosted on Salesforce. Pages not hosted on Salesforce don't have access to the session cookie. Also, it isn’t possible to pass an OAuth token from the HTML contexts `<img>`, `<a>`, and `<form>`.
