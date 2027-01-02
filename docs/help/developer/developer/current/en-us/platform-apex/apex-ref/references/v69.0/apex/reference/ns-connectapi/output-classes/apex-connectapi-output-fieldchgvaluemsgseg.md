---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d830a9a7eb6256adca7d4b6d2dc706340ab89ab05a2a88363efd3fc7750c4ef
title: ConnectApi.FieldChangeValueSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-fieldchgvaluemsgseg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fieldchgvaluemsgseg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d517c29d4b211feee9e79f363d21d73d3a1aae2c97b1605ea5d7328438eeae0a
products:
  - Salesforce Platform
---

# ConnectApi.FieldChangeValueSegment

Field change value segment.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`valueType`|`ConnectApi.​FieldChange​ValueType Enum`|Value type of a field change.<ul><li>`NewValue`—A new value</li><li>`OldValue`—An old value</li></ul>|28.0|
|`url`|String|URL value if the field change is to a URL field (such as a web address)|28.0|

