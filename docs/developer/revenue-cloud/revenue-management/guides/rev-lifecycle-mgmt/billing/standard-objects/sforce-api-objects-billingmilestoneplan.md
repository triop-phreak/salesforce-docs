---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 327c27078094144fe254030f24b4bf37542352641eee52f4bc3df4e76a71cf22
title: BillingMilestonePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-billingmilestoneplan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billingmilestoneplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d1077512237ad6a011a7b605301d3260d8e3edf58fee75c2bba803726515182
products:
  - Revenue Cloud
---

# BillingMilestonePlan

Represents a structured approach to invoicing where invoices are scheduled based on predefined milestones. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

You need Revenue Cloud Billing license and the Billing Admin permission set to access this object.

## Fields

### BillingTreatmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The billing treatment associated with the billing milestone plan.

This field is a relationship field.

-   **Relationship Name**: BillingTreatment
-   **Refers To**: BillingTreatment

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional details about the billing milestone plan.

### ExternalReference

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external reference item that links a billing milestone plan item to the original transaction item. Available in API version 65.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed a billing milestone plan record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a billing milestone plan record. If this value is null, it’s possible that the user only accessed the billing milestone plan record or a related list view (`LastReferencedDate`), but not viewed the billing milestone plan record itself.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The name of the billing milestone plan.

### ReferenceItemAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total reference item amount to be billed.

### ReferenceItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the reference item that links a billing milestone plan item to the original order item.

This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceItem
-   **Refers To**: BillingSchedule, OrderItem

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The status of the billing milestone plan.

Valid values are `Active`, `Cancelled`, `Completely Billed`, or `Draft`.

