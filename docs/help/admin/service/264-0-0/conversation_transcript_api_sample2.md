---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 282fd3d4e72120183d0707cac318aef1af4a33a2ddd8061357f6c8b6e430a6cf
title: Sample Exchange Access Token for Data 360 Token Request and Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_transcript_api_sample2.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_transcript_api_sample2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea93c385473012f10b3cb930b2546e29db2d2213c882563e068c2fec4fea3a2e
description: This sample request exchanges the access_token value obtained from Sample Access Token Request and Response for dataCloudAuthToken.
products:
  - Service Cloud
release: "264"
---
# Sample Exchange Access Token for Data 360 Token Request and Response

This sample request exchanges the access\_token value obtained from Sample Access Token Request and Response for dataCloudAuthToken.

For this sample, the access token is obtained from [Sample Access Token Request and Response](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_api_sample1.htm&type=5&language=en_US).

## Sample Request

```
curl --location 'https://org_domain/services/a360/token' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--header 'Cookie: BrowserId=asdfsdfdsf-ertert-erter; CookieConsentPolicy=0:1; LSKey-c$CookieConsentPolicy=0:1' \
--data-urlencode 'grant_type=urn:salesforce:grant-type:external:cdp' \
--data-urlencode 'subject_token=your_access_token' \
--data-urlencode 'subject_token_type=urn:ietf:params:oauth:token-type:access_token'
```

## Sample Response

```
{
    "access_token": "dataCloudAuthToken",
    "instance_url": "instance_url",
    "token_type": "Bearer",
    "issued_token_type": "urn:ietf:params:oauth:token-type:jwt",
    "expires_in": 7130
}
```