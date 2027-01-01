---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94f951297b6f76b01e92e9b0b54ef42b07d24181b9e3053f3087e75e8f144d86
title: RebateClaimAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebateclaimadjustment.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebateclaimadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 968e578df1d7114488450500d86afd621ac7c9f8d4aa490b9a63a1cd345f3bae
products:
  - Sales Cloud
---

# RebateClaimAdjustment

Represents information about the adjustments made to the rebate claim. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The adjustment amount for the rebate claim.

### ApprovedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the rebate claim adjustment was approved.

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The details about the adjustment made to the rebate claim.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The currency ISO code associated with the record. This is available when multiple currencies are enabled.
-   **Default value**: `EUR`
-   **Possible values**:

    -   `EUR`—Euro
    -   `USD`—U.S. Dollar

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the rebate claim adjustment.

### RebateClaimId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The rebate claim record to which the adjustment was made.

    This field is a relationship field.

-   **Relationship Name**: RebateClaim
-   **Relationship Type**: Lookup
-   **Refers To**: RebateClaim

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the adjustment made to the rebate claim.
-   **Default value**: `InReview`
-   **Possible values**:

    -   `Approved`
    -   `InReview`—Under Review
    -   `Rejected`

