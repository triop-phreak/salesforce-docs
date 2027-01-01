---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1993b5c6232080aca32485d378b4c04d4633353423e84966e2fff84a7c9fb082
title: ProgramRebateTypeFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetypefilter.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetypefilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2ba24f9c6405610a150febe0dbb3b3466ba048fe823af506378bf0212ddf055
products:
  - Sales Cloud
---

# ProgramRebateTypeFilter

The definition that filters the transaction journals eligible for a rebate type. This filter definition is used in the rebates data processing engines. This object is available in API version 51.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FilterField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field name to use for the program rebate type filter.
-   **Possible values**:

    -   `ActivityDate`—Activity date.
    -   `CloneSourceId`—Cloned source ID.
    -   `CreatedById`—Created by.
    -   `CreatedDate`—Created date.
    -   `ExternalTransactionNumber`—External transaction ID.
    -   `Id`— ID
    -   `IsDeleted`—Deleted.
    -   `JournalDate`—Journal date.
    -   `LastModifiedById`—Last modified by.
    -   `LastModifiedDate`—The most recent date on which a user modified this record.
    -   `LastReferencedDate`—The most recent date on which a user referenced this record.
    -   `LastViewedDate`—The most recent date on which a user viewed this record.
    -   `MemberId`—Program Member
    -   `Name`
    -   `OrderId`—Order
    -   `OrderItemId`—Order Product.
    -   `ProductCategoryId`—Product Category
    -   `ProductId`—Product
    -   `Quantity`
    -   `QuantityUnitOfMeasureId`—Quantity Unit
    -   `SystemModstamp`—System Modstamp
    -   `TransactionAmount`—Transaction Amount.
    -   `UsageType`—Usage Type.
    -   `UserRecordAccessId`—Object Access Level.

### Operator

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The filter operator.
-   **Possible values**:

    -   `Contains`—in
    -   `Equals`—equals
    -   `GreaterThan`—greater than
    -   `GreaterThanOrEquals`—greater or equal
    -   `LessThan`—less than
    -   `LessThanOrEquals`—less or equal
    -   `NotEquals`—not equal to

### ProgramRebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent program rebate type associated with the filter.

### Sequence

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique sequence number for each condition within the program rebate type filter.

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The value for filtering the program rebate type.

