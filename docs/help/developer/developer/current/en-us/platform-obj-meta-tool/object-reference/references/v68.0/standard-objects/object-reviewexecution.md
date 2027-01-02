---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4075e766a696dfedbcc50f75bee3bde593de2c87328be3ce42ea1fe3032df1e
title: ReviewExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-reviewexecution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reviewexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c8736eccef33ec2db30a5967305d4d9b4f7921bca3bb6738cb12c7d00f8fb48
products:
  - Salesforce Platform
---
# ReviewExecution

Represents a single review event conducted by an assigned user or group to fulfill a review, capturing the outcome at a specific point in time.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### AssignedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the user or group responsible for executing this review.

This field is a polymorphic relationship field.
- **Relationship name:** AssignedTo
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Category

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the category of the review execution.

### ComplianceReason

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The reason due to which the review execution was set to the current compliance status.

### ComplianceStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the compliance outcome of this review execution.

The default value is `NotStarted`.
- **Possible values:**
  - **Compliant** — Compliant
  - **NotCompliant** — NotCompliant — Not Compliant
  - **NotStarted** — NotStarted (default) — Not Started
- **Default value:** NotStarted

### Instructions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The instructions specific to this review execution.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the review execution.

### ReviewContextReferenceId

- **Type:** reference
- **Properties:** Nillable
- **Description:** The ID of the regulatory or contractual standard this execution is evaluated against.

This field is a polymorphic relationship field.
- **Relationship name:** ReviewContextReference
- **Relationship type:** polymorphic
- **Refers to:** ComplianceControl, RegulationClauseVersion

### ReviewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the review that this execution fulfills.

This field is a relationship field.
- **Relationship name:** Review
- **Relationship type:** relationship
- **Refers to:** [Review](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-review.html)

### ReviewTargetReferenceId

- **Type:** reference
- **Properties:** Nillable
- **Description:** The ID of the business record reviewed in this execution.

This field is a polymorphic relationship field.
- **Relationship name:** ReviewTargetReference
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html), [MarketingTactic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactic.html), [MarketingTacticTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactictemplate.html), RegltCntntVersion

### Stage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the current stage of the review execution.

The default value is `None`.
- **Possible values:**
  - **Completed** — Completed
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **None** — None (default)
  - **NotStarted** — NotStarted
  - **Waived** — Waived
- **Default value:** None

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ReviewExecutionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

