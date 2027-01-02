---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f79f6e66e2e56cd4cbba88c914baa4411643ab7cdd784158a77d84969391628
title: PricingAdjBatchJobLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-pricingadjbatchjoblog.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingadjbatchjoblog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f058d8151f138290fa95eb6e6e6924f602e6f49d1a3cbe884608f87b6f2e90e
products:
  - Revenue Cloud
---

# PricingAdjBatchJobLog

Represents the report that contains a list of failed adjustment requests along with an error message that describes the reason for failure. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustedValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The adjusted value of a record. The stored value is used even if another pricing adjustment batch job is triggered again.

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the failed versioned record is generated. This is only applicable for Price Adjustment records.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time until when the failed versioned record is available. This is applicable only for Price Adjustment records.

### ErrorCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The error code for the failure during the record update process.

### ErrorMessage

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The error message that’s generated for the failure during the record update process.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Indicates whether the pricing adjustment batch job has been archived (`true`) or not (`false`). This field is read-only.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. The name of the pricing adjustment batch job.

### PricingAdjBatchJobId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The pricing adjustment batch job associated with the pricing adjustment batch job log.

This field is a relationship field.

-   **Relationship Name**: PricingAdjBatchJob
-   **Relationship Type**: Master-detail
-   **Refers To**: PricingAdjBatchJob (the master object)

### TargetRecord

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The ID of the record for which a pricing adjustment error was generated.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PricingAdjBatchJobLogFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[PricingAdjBatchJobLogHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

