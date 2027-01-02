---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94900cc0849966509f0d67f3d61529c1636b74b83727c1dd8f8b41800eac077d
title: Repossession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossession.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f45a9fc92d230c3527e736e1b8b68e6e4eb8a59972785b52fbe7a4e599a61b99
products:
  - Automotive
---

# Repossession

Represents a repossession case that tracks the recovery of an asset from initial assignment to final disposition. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The customer account associated with the repossession. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `CollectionPlanId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The collection plan record associated with the repossession. This field is a relationship field.
-   **Relationship Name**: CollectionPlan
-   **Relationship Type**: Lookup
-   **Refers To**: CollectionPlan

### `EndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the repossession case was closed, either through asset recovery, customer redemption, or account write-off.

### `FinancialAccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The specific lending or lease account associated with the repossession. This field is a relationship field.
-   **Relationship Name**: FinancialAccount
-   **Relationship Type**: Lookup
-   **Refers To**: FinancialAccount

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: A unique system-generated identifier for the repossession record.

### `Purpose`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The purpose of the initiated repossession process, such as lease expiry, delinquency, or lapsed insurance coverage. Possible values are:

-   `Delinquency`
-   `Lease Expiry`
-   `Lapsed Insurance Coverage`
-   `Prohibited Use of Vehicle`
-   `Vehicle Abandonment`
-   `Voluntary Surrender`

### `Stage`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The current stage of the repossession, tracking the lifecycle from initial assignment to final asset disposition. Possible values are: `Pre-Repossession`, `Repossession In Progress`, or `Repossession Complete`.

### `StartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date the repossession process was officially initiated.

