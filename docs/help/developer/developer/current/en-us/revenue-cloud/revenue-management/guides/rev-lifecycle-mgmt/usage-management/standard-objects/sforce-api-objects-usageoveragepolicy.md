---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6209e5f067f6daddecd3ab1a6aa31ad45231948c9d1584358f68745f64adbb8e
title: UsageOveragePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usageoveragepolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usageoveragepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be619c77b98e5a7741333356e307848841a9c8e339e7add19d5d070d42d13714
products:
  - Revenue Cloud
---

# UsageOveragePolicy

Represents the set of rules that determine the management of usage resource’s units consumed beyond the granted limit. This object is available in API version 65 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the current user last viewed or modified this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the current user last viewed or modified this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the usage overage policy.

### OverageChargeable

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the overconsumption beyond the granted quantity is to be charged.

Valid values are `No` or `Yes`.

