---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e63e80882691593eb186609251481d168e6c954e94e5cfe2ccc01ad4e1432f6
title: InvoiceBatchRunRecovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoicebatchrunrecovery.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoicebatchrunrecovery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adf1465fc7bfaebd33ccb6ce8c7e41d7c8af2c53ecda07aff0410f5aff8fa94d
products:
  - Salesforce Platform
---

# InvoiceBatchRunRecovery

Provides information about an invoice batch run recovery procedure. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [InvoiceBatchRunRecovery](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoicebatchrunrecovery.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchJobId`|Run ID|reference| |18| | |
|`Comments`|Comments|textarea| |1000| | |
|`CompletionTime`|Completion time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Invoice Batch Run Recovery ID|id| |18| | |
|`InvoiceBatchRunId`|Invoice Batch Run ID|reference| |18| | |
|`InvoiceBatchRunRecoveryNumber`|Invoice Batch Run Recovery Number|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`StartTime`|Start time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

