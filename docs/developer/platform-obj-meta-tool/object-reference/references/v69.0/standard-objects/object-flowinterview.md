---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f319043fd7984bc222795e1bb8ba7c3ed86d84585450dda75f27297eb0cbd5b1
title: FlowInterview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flowinterview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 534f6ed4e0a5777f30304958b497693a6d2b6a85b1a9ad6bf672e075f4eafcd6
products:
  - Salesforce Platform
---
# FlowInterview

Represents a flow interview. A flow interview is a running instance of a flow.

## Version

Introduced in API version 33.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To delete a flow interview, you must have the “Manage Flow” user permission. All other calls require the “Run Flows” user permission or the `Flow User` field enabled on the user detail page. If **Override default behavior and restrict access to enabled profiles or permission sets** is selected for an individual flow, access to that specific flow and its interviews is given to users by profile or permission set.

## Fields

### CurrentElement

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The flow element at which the interview is paused.

### CurrentFlowVersion

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** For internal use only.

### EngineType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The engine type used to run the flow interview.

### Error

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 62.0
- **Description:** The error message that explains why the flow interview failed.

### FlowVersionViewId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** This field is a relationship field.

### Guid

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 35.0
- **Description:** Globally unique identifier for the interview.

### InterviewLabel

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Description:** Label for the interview. This label helps users and administrators differentiate interviews from the same flow.

In the user interface, this label appears in the Paused Flow Interviews component on the user’s Home tab and in the list of paused flow interviews in Setup.

### InterviewStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 51.0
- **Description:** Status of the interview.
- **Possible values:**
  - **Completed** — Completed — This flow is complete. There are no more records to process.
  - **Error** — Error — This flow has one or more errors. To resolve each error, check the error code for instructions.
  - **Paused** — Paused — This flow is paused. No new processes are added until the flow is resumed.
  - **Running** — Running — This flow is running or is ready to run.
  - **VersionPaused** — VersionPaused — This flow version is paused. No more records are processed until the flow is resumed. This value is available in API version 60.0 and later.

### MasterFlowVersion

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** For internal use only.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name for the interview.

### PauseLabel

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Description:** Information about why the interview was paused. This string is entered by the user who paused the flow interview. The label is **Why Paused**.

### SerializedView

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** For internal use only.

### WasPausedFromScreen

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** Whether the flow interview was paused by a user from a flow Screen element (`true `) or not (`false `).
- **Default value:** false

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowInterviewOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterviewownersharingrule.md)

- [FlowInterviewShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterviewshare.md)

