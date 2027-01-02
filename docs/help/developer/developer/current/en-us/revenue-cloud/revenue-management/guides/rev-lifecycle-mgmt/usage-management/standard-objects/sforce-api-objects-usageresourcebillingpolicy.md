---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caf415ce8a7f74f112959a4a6e783e8d05f025576f1e131badb3a7d57c7db46c
title: UsageResourceBillingPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usageresourcebillingpolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usageresourcebillingpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 867ca31525ad97855c8280af3800fd1cfd2dcbd13f90da1281f67c532d7b9f31
products:
  - Revenue Cloud
---

# UsageResourceBillingPolicy

Represents information about how the usage is accumulated before rating a usage resource.This object is available in API version 62.0 and later.

A usage resource billing policy object is used to configure the properties of usage resources related to how aggregation is performed on the usage records before rating. Usage resource billing policies are defined at the usage resource level and can be reused across multiple usage resources.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: A unique user-defined string for the usage resource billing policy.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the usage resource billing policy record.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the policy.

Valid values are `Active`, `Draft`, or `Inactive`.

### UsageAccumulationMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update, Defaulted On Create
-   **Description**: The method used to accumulate the usage.

Valid values are `Peak` or `Sum`.

### UsageAccumulationPeriod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The duration for which the usage is accumulated.

Valid values are `Daily` or `Monthly`.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[UsageResourceBillingPolicyFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[UsageResourceBillingPolicyHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

