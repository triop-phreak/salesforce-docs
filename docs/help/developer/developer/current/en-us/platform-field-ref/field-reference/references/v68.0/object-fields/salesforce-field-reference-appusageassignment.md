---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0e02340cb2d8f806543b2554a16110c4bb62f386e42187e85340bbef0ed73d7
title: AppUsageAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appusageassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appusageassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7b14ca6b84ce4d09bb79a2089dcdeae2dcaf9c41fb72a8a98d99f31446d30dd
products:
  - Salesforce Platform
---

# AppUsageAssignment

Provides application context for a record. A record can have different allowed actions or different related objects when it’s created for different applications. For example, a Revenue Lifecycle Management order has a related RevenueLifecycleManagement AppUsageAssignment, so Salesforce knows it can create assets for that order. Available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppUsageAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appusageassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppUsageType`|Application Usage Type|string| |100| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Application Usage Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RecordId`|Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

