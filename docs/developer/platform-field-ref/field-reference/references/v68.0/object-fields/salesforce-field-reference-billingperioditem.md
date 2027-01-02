---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6812c9b76f5bce17f918708b602ce2b4b4928cb70b06453ba093d8b966457f0b
title: BillingPeriodItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingperioditem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingperioditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f526092c273829936b600a283730b422002fdc9c657018afe483f3876769a20
products:
  - Salesforce Platform
---

# BillingPeriodItem

Represents one payment period for a subscription. The billing period item is used to pass billing information to an invoice line item in Subscription Management. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BillingPeriodItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_billingperioditem.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`BillingPeriodEndDate`|Billing Period End Date|date| | | | |
|`BillingPeriodItemNumber`|Name|string| |255| | |
|`BillingPeriodStartDate`|Billing Period Start Date|date| | | | |
|`BillingScheduleGroupId`|Billing Schedule Group ID|reference| |18| | |
|`BillingScheduleId`|Billing Schedule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Billing Period Item ID|id| |18| | |
|`InvoiceBatchRunId`|Invoice Batch Run ID|reference| |18| | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`InvoiceLineId`|Invoice Line ID|reference| |18| | |
|`InvoiceStatus`|Invoice Status|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelatedMilestonePlanItemId`|Billing Milestone Plan Item ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

