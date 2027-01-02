---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5f19507f127dea99d91d7d18068d3e098bfee298278e3eb7535589344fb3211
title: GiftCmtChangeAttrLogHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-giftcmtchangeattrloghistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-giftcmtchangeattrloghistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37ad9eec6b62c35840c08207158c01808821ee93d7c8914896612dcadbb8e400
products:
  - Salesforce Platform
---

# GiftCmtChangeAttrLogHistory

History for tracked fields of GiftCmtChangeAttrLog.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GiftCmtChangeAttrLogId`|Gift Commitment Change Attribution Log ID|reference| |18| | |
|`Id`|Gift Commitment Change Attribution Log History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

