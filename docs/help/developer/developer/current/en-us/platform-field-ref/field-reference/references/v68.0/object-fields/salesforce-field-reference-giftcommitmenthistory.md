---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d901b6a2277963e3ddfcf4c5becff25eac55169b5ec1d23cfb8efc152b3384d0
title: GiftCommitmentHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-giftcommitmenthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-giftcommitmenthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3b7a7f86e8d08b13eb0450b152bfa6e66ca5f0d0bb8ba340bd2573504294cdd
products:
  - Salesforce Platform
---

# GiftCommitmentHistory

History for tracked fields of GiftCommitment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GiftCommitmentId`|Gift Commitment ID|reference| |18| | |
|`Id`|Gift Commitment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

