---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999922c3be6b56b4b37c2fc3b6feacaa813e31982b3f3f9c320fc1348ad97706
title: PgmRebateTypBnftMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-pgmrebatetypbnftmapping.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-pgmrebatetypbnftmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ca91d81ddc0105d75d836c54d20d8717e0b4b01fc125496f02648aadbee53c7
products:
  - Sales Cloud
---

# PgmRebateTypBnftMapping

If benefit table is extended, defines mapping of benefit field to the aggregate object fields. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AggregateField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Used to describe the join conditions between the aggregate object and the Program Rebate Type Benefit entity.
-   **Possible values**:

    -   `RebateMemberProductAggregate.GrowthAmount`—Growth Amount
    -   `RebateMemberProductAggregate.GrowthAmountPercent`—Growth Amount Percent
    -   `RebateMemberProductAggregate.GrowthQuantity`—Growth Quantity
    -   `RebateMemberProductAggregate.GrowthQuantityPercent`—Growth Quantity Percent
    -   `RebateMemberProductAggregate.LastReferencedDate`—Last Referenced Date
    -   `RebateMemberProductAggregate.LastViewedDate`—Last Viewed Date
    -   `RebateMemberProductAggregate.PriorTotalQuantity`—Prior Total Quantity
    -   `RebateMemberProductAggregate.PriorTotalTransactionAmount`—Prior Total Transaction Amount
    -   `RebateMemberProductAggregate.ProductId`—Product ID
    -   `RebateMemberProductAggregate.ProgramRebateTypeId`—Program Rebate ID
    -   `RebateMemberProductAggregate.RebateProgramMemberId`—Rebate Program Member ID
    -   `RebateMemberProductAggregate.RebateProgramPayoutPeriodId`—Rebate Program Payout Period ID
    -   `RebateMemberProductAggregate.TotalQuantity`—Total Quantity
    -   `RebateMemberProductAggregate.TotalTransactionAmount`—Total Transaction Amount
    -   `RebateMemberProductAggregate.TransactionJournalId`— ID

### PayoutSourceField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the join conditions between the payout source object and the program rebate type benefit entity.
-   **Possible values**:

    -   `AggregateIdentifierId`—Aggregate Source
    -   `MemberId`—Member
    -   `ProductId`— Product
    -   `ProgramRebateTypeBenefitId`—Applied Benefit
    -   `ProgramRebateTypePayoutId`—Rebate Type Payout
    -   `TransactionJournalId`— Transaction Journal
    -   `UserRecordAccessId`—Object Access Level

### ProgramRebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Parent identifier

### RebateTypeBenefitField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Used to describe the join conditions between the aggregate object and the Program Rebate Type Benefit entity.
-   **Possible values**:

    -   `ProductId`—ID of the Product

