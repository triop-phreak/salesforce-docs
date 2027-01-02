---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ea804961096375f27d89913dffd4c69d55d6c2268d6cc7cac504845838f792e
title: Review
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-review.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65e35350b36b6a6cfdffcc8192b501d0b400a290dbef28577462295288fd2e58
products:
  - Salesforce Platform
---
# Review

Represents a standing review of a specific business record against a defined reference standard. When a review is conducted, it automatically reflects the date and outcome of the most recently completed review execution.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### DefaultReviewerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the user or user group who is set as the default reviewer of executions created for the review.

This field is a polymorphic relationship field.
- **Relationship name:** DefaultReviewer
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Instructions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The standing instructions that apply to every review conducted under this requirement.

### LastReviewDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the latest review execution took place.

### LatestComplianceStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The compliance status of the latest related review execution. The value is automatically derived from the ComplianceStatus field of the latest related review execution record created.

The default value is `NotStarted`.
- **Possible values:**
  - **Compliant** — Compliant
  - **NotCompliant** — NotCompliant — Not Compliant
  - **NotStarted** — NotStarted (default) — Not Started
- **Default value:** NotStarted

### LatestReviewStage

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The stage of the latest related review execution. The value is automatically derived from the Stage field of latest related review execution record created.

The default value is `None`.
- **Possible values:**
  - **Completed** — Completed
  - **Failed** — Failed
  - **InProgress** — InProgress — In Progress
  - **None** — None (default)
  - **NotStarted** — NotStarted — Not Started
  - **Waived** — Waived
- **Default value:** None

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the review.

### ReviewContextReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the regulatory or contractual standard against which the review is conducted.

This field is a polymorphic relationship field.
- **Relationship name:** ReviewContextReference
- **Relationship type:** polymorphic
- **Refers to:** ComplianceControl, RegulationClauseVersion

### ReviewTargetReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the item that the review is for.

This field is a polymorphic relationship field.
- **Relationship name:** ReviewTargetReference
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html), [MarketingTactic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactic.html), [MarketingTacticTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactictemplate.html), RegltCntntVersion

### SourceType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies how the review was created.

The default value is `UserCreated`.
- **Possible values:**
  - **ComplianceControlScope** — ComplianceControlScope — Compliance Control Scope
  - **UserCreated** — UserCreated (default) — User Created
- **Default value:** UserCreated

### UsageType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the usage type of the review.
- **Possible values:**
  - **MARKETING_PLANNING_OPS** — MARKETING_PLANNING_OPS

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ReviewShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

