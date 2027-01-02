---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 602cf77a1919ebad6eef1651d264d4b505f204e8fb8905d6d92257cd8de2667e
title: UsageGrantRolloverPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usagegrantrolloverpolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usagegrantrolloverpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bcece324007200e2ffe503c62ec08bc31662e6e972e66b8ceafd910f162d316
products:
  - Revenue Cloud
---

# UsageGrantRolloverPolicy

Represents a policy about the rollover of a usage grant.This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: A unique user-defined string for the usage grant rollover policy.

### IsRolloverAllowed

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the policy allows the rollover of the usage grant.

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### MaximumRolloverCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of times that the usage grant can roll over.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the rollover policy record.

### ShouldAllowRolloverExpiry

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the rollover for the associated usage grant is allowed to expire.

The default value is `false`.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the rollover policy.

Possible values are `Active`, `Draft`, or `Inactive`

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[UsageGrantRolloverPolicyFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[UsageGrantRolloverPolicyHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

