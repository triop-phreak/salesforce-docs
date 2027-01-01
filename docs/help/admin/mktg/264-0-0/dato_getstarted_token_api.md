---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0349b44da102c5e58d7e1edfaeb821b6ff8b03f91c4b4db81b09fbb060b42d5
title: Token API and Authorization Settings in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_token_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e42a13cf3d7675f0e2063c5c2b4f72bb27179242ab4afc94df7a27115b83efc3
description: Marketing Cloud Intelligence uses unique tokens to identify users and grant access to API resources. A user generates a token on the intelligence platform to be included in subsequent API calls. Account admins can enable or disable the Token API generator for specific users.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Token API and Authorization Settings in Marketing Cloud Intelligence

Marketing Cloud Intelligence uses unique tokens to identify users and grant access to API resources. A user generates a token on the intelligence platform to be included in subsequent API calls. Account admins can enable or disable the Token API generator for specific users.

A token is valid for 24 months from the time it’s generated. The generated token is the only copy of the private key, and the user is responsible for storing it securely. When a user generates a new API token, the previous token expires immediately.

The token doesn’t display authentication data. The approved client authentication method is a JSON web token.

The process for creating and authorizing API tokens is as follows:

- [Step 1:Create an API Service Account](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_generate.htm&release=264.0.0&type=5 "You can create an API service account from your profile if you have API access. The client ID and private key are valid for 24 months.")
- [Step 2: Generate a JSON web Token](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_jwt.htm&release=264.0.0&type=5 "To obtain an access token, you need to generate a JWT with specific claims, and sign it using the RS256 algorithm with your private key.")
- [Step 3: Use the Access Token](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_use.htm&release=264.0.0&type=5 "After you have obtained the access token from the token request response, you can use it to make authenticated API calls to other endpoints.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note API access via JWT is now available, and will be enforced starting in Dec 2023. Until then, existing (old) tokens will still be supported.

- **[Give Users API Access in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_access.htm&release=264.0.0&type=5)**  
    An API token is required to perform actions via the Intelligence API. An admin must enable API access for a user to generate a token.
- **[Create an API Service Account in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_generate.htm&release=264.0.0&type=5)**  
    You can create an API service account from your profile if you have API access. The client ID and private key are valid for 24 months.
- **[Generate a JSON Web Token (JWT)](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_jwt.htm&release=264.0.0&type=5)**  
    To obtain an access token, you need to generate a JWT with specific claims, and sign it using the RS256 algorithm with your private key.
- **[Use the Access Token](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_use.htm&release=264.0.0&type=5)**  
    After you have obtained the access token from the token request response, you can use it to make authenticated API calls to other endpoints.