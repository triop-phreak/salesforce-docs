---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7cc08b2fd096de5430385d02e32b546dd366045fa0e6affe6955919af17129d
title: E-signature Notification Expiration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-notification-expiration-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-notification-expiration-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91dc6a9d4ec0102e10db0b035d9c5b9f14f907af5dac2192f2ddd6d35d999581
products:
  - Salesforce Contracts
---

# E-signature Notification Expiration

E-signature notification expiration settings.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`expireAfter`|Integer|Integer specifying the number of days that a sent envelope remains active before it expires.|Small, 56.0|56.0|
|`expireEnabled`|Boolean|Indicates whether the envelope is no longer available for signing after the specified number of days after it was sent.|Small, 56.0|56.0|
|`expireWarn`|Integer|Integer that specifying the number of days before the envelope expires that an expiration warning email is sent to the recipient; if set to 0 (zero), no warning email is sent.|Small, 56.0|56.0|

