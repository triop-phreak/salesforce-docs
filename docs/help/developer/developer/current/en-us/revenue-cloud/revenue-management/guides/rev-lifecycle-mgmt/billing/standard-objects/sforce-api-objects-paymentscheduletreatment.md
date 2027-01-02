---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa5dff0064b84d34f346173dae59c3c9d56d4d5413139589ad065400d478920
title: PaymentScheduleTreatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-paymentscheduletreatment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-paymentscheduletreatment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41e51a3140d2ec6180e1a07726e7e1fa6c3d658b7723cce93e3f44f04a28d2ac
products:
  - Revenue Cloud
---

# PaymentScheduleTreatment

Represents information about the processing of payment schedules including the payment method and the payment amount for the payment schedule. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Payment Admin permission set or the Payment Operations User permission set to access this object.

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The user-entered description of the payment schedule treatment.

### DueDateWindow

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The number that indicates the due date window of the payment schedule treatment. Available in API version 67.0 and later.

This field is a calculated field.

### GroupingSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies how the payment schedule treatments are grouped, such as by an invoice or account. Available in API version 67.0 and later.

Valid values are:

-   `Invoice`
-   `Account`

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
-   **Description**: Required. The user-entered name of the payment schedule treatment.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the owner of the PaymentScheduleTreatment record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PaymentSchedulePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the related payment schedule policy.

This field is a relationship field.

-   **Relationship Name**: PaymentSchedulePolicy
-   **Refers To**: PaymentSchedulePolicy

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The status of the payment schedule treatment.

Valid values are `Active`, `Canceled`, `Draft`, or `Inactive`.

### TriggerSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The action that caused the payment schedule treatment to be created.

Valid value is `InvoicePosted`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PaymentScheduleTreatmentHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

