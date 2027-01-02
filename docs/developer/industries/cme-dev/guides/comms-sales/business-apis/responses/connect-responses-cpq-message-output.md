---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac785796a8744c64162185fdafcdbf08bdd87d5d7187439022e47d2a3ee34db4
title: CPQ Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-cpq-message-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-cpq-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10d66bbe58ea93599b2077b7499b2aca37c04f5530b0479550a22e22cfa29fc8
products:
  - Industry Solutions
---

# CPQ Message

Output representation of the API messages.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code specifying the type of message. Valid value is `CartValidationError`.|Small, 60.0|60.0|
|`detail`|String|Required details other than the message text.|Small, 60.0|60.0|
|`message`|String|Text of the API message.|Small, 60.0|60.0|
|`severity`|String|Severity of the API message. Valid values are:<ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>|Small, 60.0|60.0|

