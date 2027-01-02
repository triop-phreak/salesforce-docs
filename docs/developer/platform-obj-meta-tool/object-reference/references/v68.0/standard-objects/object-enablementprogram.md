---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e418e6ea578f2b8280459d6240387bd7eb220cf0f25f45c0e019873d434a2aa
title: EnablementProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-enablementprogram.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bab61339e6370ccfeb633a6ab45568cb0f82f4afbf1c8050efac39b7ce3fef1a
products:
  - Salesforce Platform
---
# EnablementProgram

Represents an Enablement program, which includes exercises and measurable milestones to help users such as sales reps achieve specific outcomes related to your company’s revenue goals.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Update
- **Description:** A summary of the program’s goals and content that’s visible to users.

### DoesAllowSelfEnrollment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Indicates whether users can self-enroll in programs that are shared with them (`true`) or take only assigned programs (`false`). The default value is `false`.
- **Default value:** false

### EnablementProgramDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The representation for the program in Metadata API. This field is a relationship field.
- **Relationship name:** EnablementProgramDefinition
- **Relationship type:** relationship
- **Refers to:** [EnablementProgramDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementprogramdefinition.html)

### IsOutcomeBased

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 57.0
- **Description:** Indicates whether the program includes a final, measurable outcome (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the program that’s visible to users. For example, `AE Onboarding`, `Event Prep`, or `New Product Launch`.

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The ID of the supported Experience Cloud site where a partner program is available. For site requirements, see [Considerations for Partner Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_partner_considerations.htm&type=5).
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### PublishedDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that the program is published.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The status of the program. Only a published program is available for an Enablement admin to assign to users or share with users so they can self-enroll.
- **Possible values:**
  - **Archived** — Archived
  - **Draft** — Draft
  - **Published** — Published

### TotalAssigned

- **Type:** int
- **Properties:** Nillable
- **Description:** The number of assignments in this program. For example, if the program is assigned to 3 users, then `TotalAssigned=3`.

### TotalBehind

- **Type:** int
- **Properties:** Nillable
- **Description:** The number of assignments that are behind in this program. For example, if the program is assigned to 3 users, and 2 users are behind on their assignments, then `TotalBehind=2`

### TotalCompleted

- **Type:** int
- **Properties:** Nillable
- **Description:** The number of completed assignments in this program. For example, if the program is assigned to 3 users, and 1 user has completed the program, then `TotalCompleted=1`.

### TotalDays

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Total days of the program. This value is derived from the latest day of all items in the program, including exercises, milestones, and the outcome. This field is a calculated field. For example, a program has Task A on day 1 and Task B on day 2. Since Task B has the latest days of all tasks, then `TotalDays=2`.
- **Default value:** 0

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 59.0
- **Description:** The type of the program.
- **Possible values:**
  - **Enablement** — Enablement — A sales program in Lightning Experience.
  - **PtnrEnablement** — PtnrEnablement — A partner program in a supported Experience Cloud site. Available in API version 60.0 and later.
  - **EmployeeServiceEnablement** — EmployeeServiceEnablement — An employee enablement program in Employee Portal. Available in API version 63.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EnablementProgramOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Introduced in API version 60.0.

- [EnablementProgramShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 60.0.

