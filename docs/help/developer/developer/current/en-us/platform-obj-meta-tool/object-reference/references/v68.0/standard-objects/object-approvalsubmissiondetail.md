---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c775ca1b81b5ee6a57107fc42ca73921a602a9189be36f0350cc3872d8700655
title: ApprovalSubmissionDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-approvalsubmissiondetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalsubmissiondetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b802ae72d9e74c8a3ed655ab8541d18108c1a1e326f6ea462c15346dbfe6d22a
products:
  - Salesforce Platform
---
# ApprovalSubmissionDetail

ApprovalSubmissionDetail contains additional information about operations happening during the approval lifecycle. It will not hold any information that’s already captured in the existing ApprovalSubmission and ApprovalWorkItem entities.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- This object is available in Enterprise, Performance, Unlimited, and Developer Editions for users with access to the Approval Submission object.

## Fields

### ActionChannelName

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The name of the channel where the action was performed.
- **Possible values:**
  - **Agent** — Agent
  - **ApprovalRecord** — ApprovalRecord
  - **Email** — Email
  - **InvocableAction** — InvocableAction
  - **ScreenFlow** — ScreenFlow
  - **Slack** — Slack
  - **System** — System

### ActionContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The context of the action taken for the item assigned for approval. For example, if the approval has been reassigned the string would be `Reassigned from User Id - <original_assignee_id>`.

### ActionName

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The action taken for the item assigned for approval.
- **Possible values:**
  - **Cancel** — Cancel
  - **Override** — Override
  - **Reassign** — Reassign
  - **Recall** — Recall
  - **Review** — Review

### ActionPerformedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who performed the action on the item submitted for approval.

This field is a relationship field.
- **Relationship name:** ActionPerformedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ActionPerformerRole

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The role of the user who performed the action on the item submitted for approval.
- **Possible values:**
  - **Admin** — Admin
  - **Assignee** — Assignee
  - **Delegate** — Delegate
  - **Submitter** — Submitter
  - **System** — System

### ApprovalSubmissionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The approval submission that's associated with the detail record.

This field is a relationship field.
- **Relationship name:** ApprovalSubmission
- **Relationship type:** masterdetail
- **Refers to:** [ApprovalSubmission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalsubmission.html)

### ApprovalWorkItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The approval assignment associated with the detail record.

This field is a relationship field.
- **Relationship name:** ApprovalWorkItem
- **Relationship type:** relationship
- **Refers to:** [ApprovalWorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitem.html)

### Comments

- **Type:** textarea
- **Properties:** Nillable, Update
- **Description:** The comments that the user adds when they cancel, review, reassign or recall the request.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The sequentially-generated name of the approval submission detail record, for example ASD-000000026.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApprovalSubmissionDetailHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

