---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecb664038ac8ab2f1dd633048f602fd22c567caea13d1b3bd3cd821570bab88a
title: GiftTransactionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-gifttransactionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-gifttransactionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd9bfe75bebfc3b3fc39cda0116211dd6fff97a6bf7ecfc9154e2d3bbaa505dc
products:
  - Salesforce Platform
---

# GiftTransactionHistory

History for tracked fields of GiftTransaction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GiftTransactionId`|Gift Transaction ID|reference| |18| | |
|`Id`|Gift Transaction History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

