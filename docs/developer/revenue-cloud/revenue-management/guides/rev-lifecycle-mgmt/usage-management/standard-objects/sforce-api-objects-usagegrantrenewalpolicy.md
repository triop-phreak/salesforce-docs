---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 768520fcc015006db69188b2f28e5aef402c8349d4905258dfa97e1713124b1a
title: UsageGrantRenewalPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usagegrantrenewalpolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usagegrantrenewalpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5d768f0030e24db8252142f48ab2d7e347624cebc930223da324ac315ee366d
products:
  - Revenue Cloud
---

# UsageGrantRenewalPolicy

Represents a policy about the rollover of a usage grant. This object is available in API version 62.0 and later.

A usage grant renewal policy is used if you want to never renew a usage grant or renew on a specific frequency.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: A unique user-defined string for the usage grant renewal policy.

### IsRenewalAllowed

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the policy renewal is allowed (`true`) or not (`false`). If `true`, then the policy can be renewed.

The default value is `false`.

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
-   **Description**: The name of the renewal policy record.

### RenewalFrequency

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The frequency of the policy renewals, when used with the `RenewalFrequencyUnit` field.

### RenewalFrequencyUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The renewal duration for a policy.

Valid values are `Month`, `Quarter`, or `Year`.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the renewal policy.

Valid values are `Active`, `Draft`, or `Inactive`.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[UsageGrantRenewalPolicyFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[UsageGrantRenewalPolicyHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

