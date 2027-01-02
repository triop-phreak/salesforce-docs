---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8f30762b46d2a3b0d79668a33dd2dd181568aaad7ab833c986568cbdaac3c40
title: TaxDisclosureSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-taxdisclosuresummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-taxdisclosuresummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35479dde1cd2e9fd5a643830e2547f0a9fd1537355b9be34a61b52bcdc705e6a
products:
  - Net Zero
---

# TaxDisclosureSummary

Represents statistics about the disclosure of business entity information to all tax jurisdictions. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CustomerTaxCollected

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total tax collected from customers on behalf of a tax authority.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the tax disclosure statistics.

### DisclosedBy

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the business entity disclosing the tax details. A business entity can be an individual or an organization.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reporting period for which the tax disclosure statistics are generated. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Relationship Type**: Lookup
-   **Refers To**: DisclsReportingPeriod

### EmployeeCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total number of employees within the tax jurisdiction.

### EmployeeTaxWithheld

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total tax withheld and paid on behalf of employees.

### EmployeeTotalIncome

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total income of the employee, which includes salaries, bonuses, commissions, retirement savings contributions, and other financial benefits.

### IncomeTaxAccrued

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The income tax accrued by an individual or organization within the tax jurisdiction.

### IncomeTaxPaid

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The income tax paid by an individual or organization within the tax jurisdiction.

### IndustryTaxDue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total industry taxes or payments due to governments.

### IntraCompanyDebt

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total intra-company debt held by a business entity in the tax jurisdiction.

### IntraGroupTrxnRev

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The revenue from intra-group transactions within the tax jurisdiction.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PrimaryActivity

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The primary activity of the business entity for which the tax disclosure is being done.

### ProfitLossBeforeTax

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The profit or loss before tax within the tax jurisdiction. Enter a positive value that indicates profit before tax or negative value that indicates loss before tax.

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### TangibleAssetValue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of the tangible assets within the tax jurisdiction.

### TaxJurisdiction

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The jurisdiction of the tax disclosure.

### ThirdPartySalesRevenue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The revenue from third-party sales within the tax jurisdiction.

### UncertainTaxPositionVal

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total uncertain tax position value.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TaxDisclosureSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 65.0)

    - : Change events are available for the object.

- [TaxDisclosureSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [TaxDisclosureSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [TaxDisclosureSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

