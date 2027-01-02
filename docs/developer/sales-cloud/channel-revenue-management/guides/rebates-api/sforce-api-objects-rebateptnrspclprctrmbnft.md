---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d0884ddbb2f93330e1520a188280f671d24a65281e79d1af2a6ab7613b38fb7
title: RebatePtnrSpclPrcTrmBnft
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebateptnrspclprctrmbnft.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebateptnrspclprctrmbnft.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f0dcedb9c714599ce66092b0478e18ac38883b578026eb930cd025b01e99cd7
products:
  - Sales Cloud
---

# RebatePtnrSpclPrcTrmBnft

Represents information about the benefit tier in a rebate partner special pricing term. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The currency ISO code associated with the record. This is available when multiple currencies are enabled.
-   **Default value**: `EUR`
-   **Possible values**:

    -   `EUR`—Euro
    -   `USD`—U.S. Dollar

### Discount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The discount that's applicable for the rebate partner special pricing term benefit.

### EffectiveEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date until when the rebate partner special pricing term benefit is effective.

### EffectiveStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the rebate partner special pricing term benefit is effective.

### IsDiscountByPercent

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the discount is given by percentage (`true`) or amount (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MaximumQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum quantity of product sold that is eligible for the rebate partner special pricing term benefit.

### MinimumQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum quantity of product sold that is eligible for the rebate partner special pricing term benefit.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the rebate partner special pricing term benefit.

### RebatePartnerSpecialPrcTrmId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The rebate partner special pricing term that's associated with the rebate partner special pricing term benefit.

    This field is a relationship field.

-   **Relationship Name**: RebatePartnerSpecialPrcTrm
-   **Relationship Type**: Lookup
-   **Refers To**: RebatePartnerSpecialPrcTrm

### ReferencePricePerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The reference price per unit that’s applicable for the rebate partner special pricing term benefit.

