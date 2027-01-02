---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddfd09d77b439a5a6b0fb704f7c2d02a57f65c8e99256fc5470becd2142c6337
title: InsuranceRatingRequestHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insuranceratingrequesthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insuranceratingrequesthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b4c5f3c88e0e1999dcec59ba60aedcad6f9c0e3262fd7fa8167962f85cb624c
products:
  - Salesforce Platform
---

# InsuranceRatingRequestHistory

History for tracked fields of InsuranceRatingRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Rating Request History ID|id| |18| | |
|`InsuranceRatingRequestId`|Insurance Rating Request ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

