---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25acd1f78a8c05e0b8a15bd24a67c55dae53a03c99188c33ec4c1de6f05371a8
title: UsageRatableSumCmtAssetRt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usageratablesumcmtassetrt.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usageratablesumcmtassetrt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddcf317f1127f68e4d31316482509123c70cab8deee4c7c7223c9395cba1cbcb
products:
  - Revenue Cloud
---

# UsageRatableSumCmtAssetRt

Represents the rate that’s calculated and applicable for the usage resource associated with the commitment assets related to an anchor. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### CommitmentAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The asset ID associated with the Usage Ratable Summary.

This field is a relationship field.

-   **Relationship Name**: CommitmentAsset
-   **Refers To**: Asset

### ErrorCode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unique code generated when an error occurs.

Valid value is `INTERNAL_ERROR`.

### ErrorDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the description of the error that occurred.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the Usage Commitment Summary record.

### NetUnitRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The calculated per-unit rate for usage after applying commitment-specific discounts during the rating process.

### UsageRatableSummaryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The usage ratable summary associated with the usage commitment summary record.

This field is a relationship field.

-   **Relationship Name**: UsageRatableSummary
-   **Relationship Type**: Master-detail
-   **Refers To**: UsageRatableSummary (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[UsageRatableSumCmtAssetRtHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

