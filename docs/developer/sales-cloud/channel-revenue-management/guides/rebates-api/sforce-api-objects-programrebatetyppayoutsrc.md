---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faa2235f4177a5514660c09a97070fefe98c862827e993849709df6175947b25
title: ProgramRebateTypPayoutSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetyppayoutsrc.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetyppayoutsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdead85a45610deec1ea5a1a93046d3484ec2ba9676f604b6cd8b0d3023b53d5
products:
  - Sales Cloud
---

# ProgramRebateTypPayoutSrc

The rebate amount and the tier applied calculated for each row in the aggregate. There is a 1 to 1 relation between payout source and aggregate. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccrualRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The accrual rate for the program rebate type payout source. This field is available in API version 52.0 and later.

### AccruedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The accrued amount for the program rebate type payout source. This field is available in API version 52.0 and later.

### AggregateIdentifierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique identifier for the aggregate row.

### BenefitQualifierValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Value of the attribute from the aggregate object that is set up as Benefit Qualifier.

### MeasureValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Value of the attribute from the aggregate object that is set up as Measure Field.

### MemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Unique identifier for the member.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the rebate program member.

### ProgramRebateTypeBenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Program rebate type benefit identifier.

### ProgramRebateTypePayoutId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Unique identifier of the program rebate type payout.

### RebateAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Rebate amount calculated by invocable actions.

### BenefitValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The final calculated benefit amount for this payout source record.

    Rebate benefit at a level. E.g. 3%, 3000$


### PayoutAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The base rebate amount calculated by the system before any rate adjustments are applied.

### RateAdjustedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of adjustments due to rate changes applied to this source record.

### PriorPeriodAdjustedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The adjustment amount carried over from a previous payout period and applied to this specific payout source record.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with this rebate type payout source for traceability at the item level.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### TransactionJournalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The transaction journal associated with this payout source record.

    This field is a relationship field.

-   **Relationship Name**: TransactionJournal
-   **Refers To**: TransactionJournal

