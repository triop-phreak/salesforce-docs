---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4081ce5b7df8f642a0c08ff518f3ee033b3f2fff9df00505c6f169445d85666
title: CPQ Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-cpq-message-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-cpq-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9565ef14bd4757f241c327442c6a0357477c920d095e5ffeae37b70ef6e4672
products:
  - Revenue Cloud
---

# CPQ Message

Output representation of the API messages.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code specifying the type of message. Valid value is `CartValidationError`.|Small, 60.0|60.0|
|`detail`|String|Required details other than the message text.|Small, 60.0|60.0|
|`message`|String|Text of the API message.|Small, 60.0|60.0|
|`severity`|String|Severity of the API message. Valid values are `Error`, `Info`, or `Warning`.|Small, 60.0|60.0|

