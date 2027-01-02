---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98e549396e43d126ec347498028c6eccfe4fe7209d91b7cda6eaa1baa71b66df
title: InsuranceAsyncBulkRequestHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insuranceasyncbulkrequesthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insuranceasyncbulkrequesthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 373a050bf4858c11a5ee58d15f994b2809d90af542ddf67b42e410a155d46aa6
products:
  - Salesforce Platform
---

# InsuranceAsyncBulkRequestHistory

History for tracked fields of InsuranceAsyncBulkRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Async Bulk Request History ID|id| |18| | |
|`InsuranceAsyncBulkRequestId`|Insurance Async Bulk Request ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

