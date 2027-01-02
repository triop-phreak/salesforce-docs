---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08a17961bf7b3c50abfae55fadcb67f38868c528825b4ed7a678ee7997a34ba3
title: RequestType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/requesttype/apex-enum-commercepayments-requesttype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercepayments-requesttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d53ef3073c622b401b42f7cf54d15e39addfad5593788790c9fc3de8e0c7da4
products:
  - Salesforce Platform
---

# RequestType Enum

Defines the type of payment transaction request made to the payment gateway.

## Enum Values

The following are the values of the `commercepayments.RequestType` enum.

|Value|Description|
|-----|-----------|
|`Authorize`|Payment authorization request|
|`PostAuth`|Post authorization request|
|`Capture`|Payment capture request|
|`AuthorizationReversal`|Authorization Reversal request|
|`ReferencedRefund`|Payment refund request|
|`Sale` `commercepayments.RequestType, Sale`|Sale request|
|`Tokenize` `commercepayments.RequestType, Tokenize`|Payment tokenize request|

