---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc5f65c9ed2b05cb163c5be7f499b1ae74402d74155fd75a0bae07fe9b0c655a
title: UsageCommitmentPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usagecommitmentpolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usagecommitmentpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf10d06101666dd46449853cad6ee0270fc5f7c1a10e3278bfc762bbcd6c8d8a
products:
  - Revenue Cloud
---

# UsageCommitmentPolicy

Represents the set of rules that determines how commitments are applied to a usage resource. This object is available in API version 65 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### CommitmentRate

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The rate that’s applicable to the usage resource’s units consumed post the commitment is utilized, but the commitment period is still active.

Valid values are `Bounded Object Rate` or `Lowest Commitment Rate`.

The default value is `Lowest Commitment Rate`.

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
-   **Description**: The name of the usage commitment policy.

