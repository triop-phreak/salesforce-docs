---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e50865072b880cf6c6b1427039f60f29079786290a23ddae3d010ca5396fa30
title: DynamicDataCapture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dynamicdatacapture.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dynamicdatacapture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb72ea5d16c7bce9e0acb6d062f03239f8beb1f97fc0d48edb510a974f1b93a5
products:
  - Salesforce Platform
---
# DynamicDataCapture

DynamicDataCapture is a junction object that adds a Form tab to Work Order Overview, and to the related list of a work order, work order line item, or service appointment in the Field Service mobile app.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionDefinition

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The associated Data Capture Flow to execute.

### ActionType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The type of platform action that the form is associated with. Possible values are:

The default value is `Flow`.
- **Possible values:**
  - **Flow** — Flow (default)
- **Default value:** Flow

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The description of the form.

### ExecutionOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The order in which the Data Capture flow is executed. Positive integer values or null are supported.

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Boolean value that specifies if this form needs to be completed before moving on to the next form.

### IsUpdatable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the form.

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** The ID that refers to a work order, work order line item, or service appointment that serves as the parent record for junction object.

This field is a polymorphic relationship field.
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html), Visit

### ParentRecordType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The type of parent object associated with the junction object.

Possible values are:

- `Work Order`
- `Work Order Line Item`
- `Service Appointment`

### PausedFlowInterviewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the flow interview that has been paused by a user.

This field is a relationship field.
- **Relationship name:** PausedFlowInterview
- **Relationship type:** relationship
- **Refers to:** [FlowInterview](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html)

### ProcessType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The flow process type for the form.

The default value is `DataCaptureFlow`.
- **Possible values:**
  - **DataCaptureFlow** — DataCaptureFlow (default) — Data Capture Flow
- **Default value:** DataCaptureFlow

### ServiceDocumentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0

### ServiceReportLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0

### StatusCategory

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The category that each status value belongs to.

The default value is `New`.
- **Possible values:**
  - **Completed** — Completed
  - **InProgress** — InProgress — In Progress
  - **New** — New (default)
  - **NotApplicable** — NotApplicable — Not Applicable
  - **Paused** — Paused
- **Default value:** New

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DynamicDataCaptureChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 64.0.

- [DynamicDataCaptureOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Introduced in API version 64.0.

- [DynamicDataCaptureShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 64.0.

