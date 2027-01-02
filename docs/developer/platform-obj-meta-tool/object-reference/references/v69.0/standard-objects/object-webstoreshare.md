---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb69b8c5a22928a26a1942e81bbf7f801109e011a26b0bed3a4fc991687f55f3
title: WebStoreShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webstoreshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstoreshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5d8321ab37a2854b9b6cf4552ed907edaeba7742cda59ec082682ce967fd28c
products:
  - Salesforce Platform
---
# WebStoreShare

Represents a sharing entry on a B2B or D2C store.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Your Salesforce admin can manage this object using standard Salesforce sharing rules and CRUD access for the WebStore.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of sharing allowed.
- **Possible values:**
  - **All** — Owner
  - **Edit** — Read/Write
  - **Read** — Read Only

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent folder for the record.

This field is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If you’re creating a sharing entry, the only permitted value is `Manual`. If no value is specified, the field defaults to `Manual`. All other RowCause values are read-only. After the sharing entry is created, this field can’t be edited.
- **Possible values:**
  - **ALMAssignmentSharing** — Actionable List Member Sharing Rule
  - **CompliantDataSharing** — Compliant Data Sharing
  - **GuestParentImplicit** — Associated guest user sharing
  - **GuestPersonImplicit** — Associated Guest User Sharing
  - **GuestRule** — Guest User Sharing Rule
  - **ImplicitChild** — Account Sharing
  - **ImplicitParent** — Associated record owner or sharing
  - **ImplicitPerson** — Person Contact
  - **LearningAssignment** — Learning Assignment Share
  - **LearningAssignmentImplicit** — Learning Assignment Implicit Share
  - **LearningItemAssignment** — Learning Item Assignment Share
  - **Manual** — Manual Sharing
  - **MfgTargetShare** — Manufacturing Target Sharing Rule
  - **ObligationAssigneeShare** — Obligation Assignee Share
  - **Owner**
  - **Rule** — Sharing Rule
  - **SharingRecordCollection** — Record Collection
  - **SurveyShare** — Survey Sharing Rule
  - **Team** — Sales Team
  - **Territory** — Territory Assignment Rule
  - **Territory2AssociationManual** — Territory Manual
  - **Territory2Forecast** — Territory assignment for forecasting and reporting
  - **Territory2SplitsForecast** — Territory Splits Share
  - **TerritoryManual** — Territory Manual
  - **TerritoryRule** — Territory Sharing Rule

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the User. This field can’t be updated.

This field is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

