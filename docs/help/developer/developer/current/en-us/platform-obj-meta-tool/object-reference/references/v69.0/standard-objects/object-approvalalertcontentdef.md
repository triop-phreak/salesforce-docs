---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bc669d7231d033be93afa1ebb53fd48fe1aa42a2f9313bf23e1e965be2840e3
title: ApprovalAlertContentDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-approvalalertcontentdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalalertcontentdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78322b3410349c05ecd2ad43166af3fa4d461bb771db07a7fae8469e26951afe
products:
  - Salesforce Platform
---

# ApprovalAlertContentDef

Represents the mapping that links specific user-created email templates to different notification events such as initial assignment or reassignment within an Advanced Approvals flow.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available in Enterprise, Professional, Unlimited, and Developer Editions where Advanced Approvals is enabled.

## Fields

### ApprovalFlowApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name of the approval workflow.

### ApprovalStepApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique API name of the approval step.

### EmailTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The email template that's associated with an approval step in the approval workflow.

This field is a relationship field.
- **Relationship name:** EmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the approval alert content definition.

### NotificationReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The reason within an approval step's lifecycle that triggers the notification for which an email is sent. For example, when an approval work item is moved from one user to another, a reassignment notification email is sent to the user.
- **Possible values:**
  - **ApprovalCreationSuccess** — ApprovalCreationSuccess
  - **ApprovalStepAssignment** — ApprovalStepAssignment
  - **ApprovalStepAssignmentToDelegate** — ApprovalStepAssignmentToDelegate
  - **ApprovalStepReassignment** — ApprovalStepReassignment
  - **ApprovalStepReassignmentToDelegate** — ApprovalStepReassignmentToDelegate
  - **ApprovalSubmissionApprovedOrRejectedStatusUpdate** — ApprovalSubmissionApprovedOrRejectedStatusUpdate
  - **ApprovalWorkItemStatusUpdate** — ApprovalWorkItemStatusUpdate
  - **AutoApprovalConfirmation** — AutoApprovalConfirmation

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApprovalAlertContentDefHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

