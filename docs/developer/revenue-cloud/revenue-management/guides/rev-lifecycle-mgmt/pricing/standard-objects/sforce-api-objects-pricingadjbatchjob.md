---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2be25040c1d6a4e5de05d9a79a40698eb8ef177cf7a1ad1e706425fae3f18f2
title: PricingAdjBatchJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-pricingadjbatchjob.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingadjbatchjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b713111cad007e582caa9ceda5e419bf33722fdb0df81e39b9d491ea6bfafb55
products:
  - Revenue Cloud
---

# PricingAdjBatchJob

Represents the collective update of multiple records on their prices and other adjustments.  This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the updated value can be considered for a pricing adjustment batch job.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time until when the updated value is effective and can be considered for a pricing adjustment batch job.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Indicates whether the pricing adjustment batch job has been archived (`true`) or not (`false`). This field is read-only.

### LastTriggeredDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the pricing adjustment batch job was last triggered.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the pricing adjustment batch job.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The Salesforce ID of the sales representative who owns the pricing procedure resolution.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProcessedRecordsCount

-   **Type**: long
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The total number of records that were successfully updated.

### RecordCount

-   **Type**: long
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The total number of records that have been processed.

### RecordList

-   **Type**: textarea
-   **Properties**: Create
-   **Description**: The list of record IDs eligible for a pricing adjustment batch job.

### ShouldSkipBulkRetry

-   **Type**: boolean
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: For internal use only.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The processing status of the pricing adjustment batch job.

Valid values are `Completed`, `Failed`, `InProgress`, `New`, `PartiallyCompleted`, or `Rerun`.

### TargetObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The target object of the pricing adjustment batch job.

Valid values are `AttributeBasedAdjustment`, `BundleBasedAdjustment`, `PriceAdjustmentTier`, or `PricebookEntry`.

### UpdateType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of update being made by the pricing adjustment batch job.

Valid values are `Amount`, `Override`, or `Percentage`.

### UpdateValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The numerical value of the update.

## Usage

To execute a pricing adjustment batch job through an API request, make a POST request to the `/services/data/v68.0/sobjects/PricingAdjBatchJob` resource. Here's a sample request payload.


```nolang
{
  "TargetObject": "PriceAdjustmentTier",
  "UpdateType": "Amount",
  "UpdateValue": "10",
  "RecordList": "84YDU00000010ig2AA,84YDU00000010ig2AB,84YDU00000010ig2AC",
  "EffectiveFrom": "2024-08-01T10:07:09.000+0000",
  "EffectiveTo": "2024-08-05T10:07:09.000+0000"
}
```

You can specify a comma-separated list of record IDs that are eligible for a pricing adjustment batch job.

To rerun a pricing adjustment batch job, make a PATCH request to the `/services/data/v68.0/sobjects/PricingAdjBatchJob/PRICING_ADJ_BATCH_JOB_ID` resource. Here's a sample request payload.


```nolang
{
  "Status": "Rerun"
}
```

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PricingAdjBatchJobFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[PricingAdjBatchJobHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[PricingAdjBatchJobShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

