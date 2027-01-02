---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 332f20e300ed4c4f85afb6ba957cfc98598a2627b5fae8601155ce35f1b4e09d
title: ProgramRbtTypeAcruSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrbttypeacrusource.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrbttypeacrusource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65cfad390ddba6a4006ff79c530ff3d1e27f608912eca2cc4bd03fbdcdc1db4c
products:
  - Sales Cloud
---

# ProgramRbtTypeAcruSource

Stores source-level accrual details, including calculated amounts and tier or rate adjustments. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccruedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The accrued amount calculated by the system for this source record without any retroactive adjustments are applied.

### BenefitQualifierValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The specific benefit qualifier value associated with this rebate type accrual source.

### BenefitValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The final calculated benefit amount for this accrual source record.

### MeasureValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The specific measure value considered in the accrual calculation for this rebate type.

### PriorPeriodAdjustedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The specific adjustment amount for this record resulting from a retroactive change in benefit tiers or due to lately reported PoS transactions.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with this accrual source record for traceability at the item level.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProgramRebateTypeAccrualId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program rebate type accrual record associated with this source record.

    This field is a relationship field.

-   **Relationship Name**: ProgramRebateTypeAccrual
-   **Relationship Type**: Master-detail
-   **Refers To**: ProgramRebateTypeAccrual (the master object)

### ProgramRebateTypeBenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rebate type benefit associated with this accrual source record.

    This field is a relationship field.

-   **Relationship Name**: ProgramRebateTypeBenefit
-   **Refers To**: ProgramRebateTypeBenefit

### RateAdjustedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The specific adjustment amount resulting from rate changes applied to this source record.

### RebateProgramMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The rebate program member associated with this accrual source record.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMember
-   **Refers To**: RebateProgramMember

### TransactionJournalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The transaction journal associated with this accrual source record.

    This field is a relationship field.

-   **Relationship Name**: TransactionJournal
-   **Refers To**: TransactionJournal

