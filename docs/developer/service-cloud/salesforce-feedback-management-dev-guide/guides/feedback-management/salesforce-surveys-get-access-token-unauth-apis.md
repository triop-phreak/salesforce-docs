---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddbaeb81331978fc69360e6113893abb7d7c9a13ac3225375d647e5e000cc92c
title: Access Token
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/salesforce-surveys-get-access-token-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/salesforce-surveys-get-access-token-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eb28f3ab7757de3c71d491cc9ba521f606092a6666c85a3faae026d6042fa49
products:
  - Feedback Management
---

# Access Token

Create an access token to enable survey invitation creation, and gather feedback from unauthenticated participants.

## Resource

```nolang
/<MyDomainURL>/<AppPrefix>/accessToken
```

## Resource Example

```nolang
https://yourInstance.salesforce-scrt.com​/surveys/v1/accessToken
```

## HTTP Methods

POST

## Request Body for POST

Pass the 18 digit `orgId` in the request. Make a `Query()` request on the Organization object to fetch the organization ID. See[ Execute a SOQL Query](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm).

```nolang
{
"orgId": "00DSB00000026pJ2AQ"
}
```

## Response Body for POST

### JSON Example

```nolang
{
    "accessToken": "eyJraWQiOiIwM2ZiN......-UA",
    "expiresIn": 3600,
    "tokenType": "Bearer"
}
```

