---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1fb2c59ab462d5887196451719b0b08481e2ac9d061ff1b91054f64a7a81782
title: BillingArrangement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-billingarrangement.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billingarrangement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14c24731f4f69c79d420aa9a5f34ef7acb957d7582e1f760e0622b326a42b71
products:
  - Revenue Cloud
---

# BillingArrangement

Represents the arrangement for invoicing a transaction’s billing amount to one or more accounts. The arrangement specifies whether the total amount must be invoiced to the owning account or a different billing account, or whether the invoices must be split among multiple billing accounts. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the billing arrangement record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the billing arrangement record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. A user-defined name for the billing arrangement.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the billing arrangement record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RemainderBillingPercentage

-   **Type**: double
-   **Properties**: Filter, Sort
-   **Description**: Required. The percentage of the billing amount that isn’t assigned to any of the billing accounts.

### ShouldBillRemainderToAccount

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether to bill the remainder billing percentage to the owning account (`true`) or not (`false`).

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the status of the billing arrangement.

Valid values are `Active`, `Draft`, or `Inactive`.

### VersionNumber

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: A numerical value indicating the current version of the billing arrangement record. The version number increases when new billing arrangement line records are added or existing billing arrangement line records are updated.

