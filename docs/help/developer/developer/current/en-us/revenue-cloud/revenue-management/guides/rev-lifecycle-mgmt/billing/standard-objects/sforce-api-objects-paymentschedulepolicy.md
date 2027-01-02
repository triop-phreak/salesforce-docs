---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27a6795ceb8f7125009e947263824bad6acba664a8382ee4f42c4c17998f37e9
title: PaymentSchedulePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-paymentschedulepolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-paymentschedulepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f5b3a3d1fde960ffc175f6f3a3854ab48f2a44d0dbc77cb2f211db749e58add
products:
  - Revenue Cloud
---

# PaymentSchedulePolicy

Represents information about the configuration for the payment schedule. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Payment Admin permission set or the Payment Operations User permission set to access this object.

## Fields

### DefaultTreatmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The default payment schedule treatment.

This field is a relationship field.

-   **Relationship Name**: DefaultTreatment
-   **Refers To**: PaymentScheduleTreatment

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The user-entered description for the payment schedule policy.

### IsOrgDefault

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: If the payment schedule policy is the default policy for the org, this value is set to `true`. If not, this value is set to `false`. An org can have only one default payment policy.

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The user-entered name of the payment schedule policy.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the owner of the PaymentSchedulePolicy record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the payment schedule policy.

Valid values are `Active`, `Canceled`, `Draft`, or `Inactive`.

### TreatmentSelection

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the payment schedule treatment.

Valid value is:

-   `Default`—Uses the payment schedule treatment indicated by the `DefaultTreatmentId` field.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PaymentSchedulePolicyHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

