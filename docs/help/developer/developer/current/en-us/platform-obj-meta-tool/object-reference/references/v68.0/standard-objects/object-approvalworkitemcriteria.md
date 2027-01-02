---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d679deeaed05a6b296305317e79619b77bf08e60dc8ea38a87d4d39172922a8
title: ApprovalWorkItemCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-approvalworkitemcriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1872fe6aa3d723ea98c675c7059d989e3ef10f44d62f14380b35bc31832061c3
products:
  - Salesforce Platform
---
# ApprovalWorkItemCriteria

Represents the logic by which a smart approval request is evaluated.

## Version

Introduced in API version 64.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available in Enterprise, Professional, Unlimited, and Developer Editions where Advanced Approvals is enabled with the Modify All Data or the Approval Admin user permission.

## Fields

### ApprovalStepApiName

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** The unique API name of the approval step that uses the logic in the approval work item criteria.

### ApprovalWorkItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The parent approval work item associated with the approval work item criteria.

This field is a relationship field.
- **Relationship name:** ApprovalWorkItem
- **Relationship type:** masterdetail
- **Refers to:** [ApprovalWorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitem.html)

### CriteriaType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies whether the requirement logic is for an entry or exit condition.
- **Possible values:**
  - **Entry** — Entry
  - **Exit** — Exit

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The sequentially-generated name of the approval work item criteria record, for example AWCR-000000071.

### RequirementLogic

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The requirement logic of all entry or exit conditions.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApprovalWorkItemCriteriaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ApprovalWorkItemCriteriaFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

