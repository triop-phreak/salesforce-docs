---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19641340850b233ce65096753bd78ca315ac20046d0aca3277ca564f24a4df7c
title: GiftEntryHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-giftentryhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-giftentryhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3c9d3523bc9a0b2c109f60bc13bb9830eb1c6ad76bee447c2bce809acd8085e
products:
  - Salesforce Platform
---

# GiftEntryHistory

History for tracked fields of GiftEntry.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GiftEntryId`|Gift Entry ID|reference| |18| | |
|`Id`|Gift Entry History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

