---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2382836cd26ed660cf76dd1ec4ef624074ddcfb77ddf90eb58897a52a3282f39
title: Message Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-message-rules-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-message-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a1d12fc6379f7f094614a62122004194119e486a2103350cd1e5993a4a6b925
products:
  - Revenue Cloud
---

# Message Rules

Output representation of the details of the message rules.

## JSON Example


```nolang
{
  "message": "Constraints is running for laptop",
  "messageType": "Info",
  "primaryRecordId": "0QLxx0000004CU0GAM",
  "relatedRecordId": "0QLxx0000004CU1GAM"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|List of message strings to display to the user.|Small, 67.0|67.0|
|`messageType`|String|Severity level of the message. Valid values are `INFO`, `WARNING`, or `ERROR`.|Small, 67.0|67.0|
|`primaryRecordId`|String|ID of the primary sales transaction item record.|Small, 67.0|67.0|
|`relatedRecordId`|String|ID of the related record.|Small, 67.0|67.0|

