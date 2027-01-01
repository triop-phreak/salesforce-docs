---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94d9fdd60e4ca7ce4f6a03630fa68dc098fcf3e14bc4a513929e9c1f3147c8cd
title: ProgramRebateTypEligibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetypeligibility.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetypeligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1308419fc1fa70978a0d2f900d0a874d28eba765e4e0bff2cf6a3a184cbad4ee
products:
  - Sales Cloud
---

# ProgramRebateTypEligibility

Represents the rules and criteria to determine rebate type eligibility and terms for calculating payouts. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### PriceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the price category applied for rebate calculation.
-   **Possible values**:

    -   `List Price`
    -   `Contract Price`

### SupportedQuantityPercent

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the percentage of product quantity eligible for stock rotation.

### StockRotationMethod

-   **Type**: piclist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the stock rotation method for the incentive term.
-   **Possible values**:

    -   `Return`
    -   `Scrap`
    -   `Return Or Scrap`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProgramRebateTypEligibilityHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

