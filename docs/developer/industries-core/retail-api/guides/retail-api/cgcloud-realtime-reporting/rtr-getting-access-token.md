---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84a9e30ba5b0dd02bbd6ae2916ff06387ff1bc1200ab24801b218982e8bef807
title: Getting Access Token for the User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-getting-access-token.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-getting-access-token.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddeacb222329b25c3ed73c79b67de22081aa2e10712e91435171c7506c2d877f
products:
  - Consumer Goods
---

# Getting Access Token for the User

To perform subsequent requests to the Integration API, you must get an access token for accessing the Integration API. You can get access tokens in multiple ways before sending requests to the RTR API endpoints. This example uses the simple username-password combination (not recommended in non-DEV environments). The response contains "access_token", which is needed for subsequent requests.

## cURL example:


```nolang
curl --location --request POST 'https://login.salesforce.com/services/oauth2/token' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--header 'Cookie: BrowserId=S0x8SC_iEeu04d3AnIIK0w; CookieConsentPolicy=0:0' \
--data-urlencode 'grant_type=password' \
--data-urlencode 'client_id={{CONNECTED APP CLIENT ID}}' \
--data-urlencode 'client_secret={{CONNECTED APP CLIENT SECRET}}' \
--data-urlencode 'username={{USERNAME}}' \
--data-urlencode 'password={{PASSWORT}}'
```

## Sample Response:


```nolang
{
"access_token": "xyz!xyz",
"instance_url": "xyz",
"id": "https://login.salesforce.com/id/xyz/xyz",
"token_type": "Bearer",
"issued_at": "1631625949723",
"signature": "xyz“
}
```

