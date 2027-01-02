---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d729025987ea4ddcc70d827a26ebbae12f27a3be83b65cd307d288722c0f8eaf
title: RetrievalSummaryDefField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-retrievalsummarydeffield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-retrievalsummarydeffield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9440765bb43ff12b6a7716e8dc914194c2069df76b4e26834dc77da6c7b0fa
products:
  - Salesforce Platform
---

# RetrievalSummaryDefField

Represents a table that stores the fields to retrieve from the target object of a rollup definition. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RetrievalSummaryDefField in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Field`|Custom Field Definition ID|picklist| |255| | |
|`Id`|Retrieval Summary Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RetrievalSummaryDefOrObjectId`|Retrieval Summary Definition Or Object ID|reference| |18| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

