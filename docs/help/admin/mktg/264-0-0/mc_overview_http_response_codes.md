---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45cb5b181c6b06a6af8add83cee5d6e07658fef7fee0411010764c77dbcb3cd8
title: HTTP Response Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_http_response_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_http_response_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5ac6cb99162c84a89668c07e50f70807128e8cb346d46ced7adbefe68fa1535
description: The statusCode property handles and sets all HTTP response codes.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# HTTP Response Codes

The statusCode property handles and sets all HTTP response codes.

| Code | Message | Notes |
| --- | --- | --- |
| 200 | OK | Request successfully processed |
| 400 | Bad Request | Improperly formatted request, review request and try again |
| 500 | Internal Server Error | Unexpected error while processing request, try again later |
| 503 | Service Unavailable | Cannot reach service, try again later |

Here's an example of retries and responses after receiving a 4xx or 5xx HTTP response with resolved tokens.

- First error: client retries after five seconds
- Second error: client retries after 30 seconds
- Third error: client retries after 60 seconds
- Fourth error: client retries after 120 seconds.

The client resets after receiving a successful response.

Tokenized sending can return attributes with resolved email addresses or mobile phone numbers. The process overwrites existing profile attributes with the same name as the resolved attribute with the resolved value at send time. You can overwrite null or empty profile attributes. For example, you could reference a profile attribute called SecureValue via AMPscript in the message. If the tokenized response contains a valid SecureValue value at send time, the message includes that value when sent. The value is not written into the database.