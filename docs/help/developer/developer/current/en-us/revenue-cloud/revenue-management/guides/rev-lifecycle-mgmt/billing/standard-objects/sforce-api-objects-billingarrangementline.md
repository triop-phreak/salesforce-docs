---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf5e02162f3c7f4e80a71102c7530f5053a668320ec0e60966b044be617b5646
title: BillingArrangementLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-billingarrangementline.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billingarrangementline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4113d7eb30554bc67b453b8ab2c67e1275ad300ec1d4e675b5dfb537b3fc1c2a
products:
  - Revenue Cloud
---

# BillingArrangementLine

Represents the billing account, billing profile, and the percentage of billing amount to be invoiced. Each billing arrangement line results in a separate invoice addressed to the selected billing account. This object is available in API version 66.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the account that's related to the billing arrangement line.

This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### BillingAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the billing account record that's related to the billing arrangement line.

This field is a relationship field.

-   **Relationship Name**: BillingAccount
-   **Refers To**: BillingAccount

### BillingArrangementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The ID of the billing arrangement record that's related to the billing arrangement line.

This field is a relationship field.

-   **Relationship Name**: BillingArrangement
-   **Relationship Type**: Master-detail
-   **Refers To**: BillingArrangement (the master object)

### BillingArrangementLineName

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort

### BillingPercentage

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Sort, Update
-   **Description**: Required. The percentage of the billing amount to be assigned to the billing account of the billing arrangement line.

### ShouldBillRemainder

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the remainder percentage must be billed to the billing account of the billing arrangement line (`true`) or not (`false`).

The default value is `false`.

### VersionNumber

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: A numerical value indicating the current version of the billing arrangement record. The version number increases when new billing arrangement line records are added or existing billing arrangement line records are updated.

