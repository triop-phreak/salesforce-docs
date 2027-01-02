---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4870d7deb4e9fd60d851efd692aabd8a49b46c0385bf3ac4ddff6a21c838b592
title: DocProcReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-docprocreview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-docprocreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5b007b61c04b092f31df352a34a0f615e34fc49d315912231386dd32b02c251
products:
  - Salesforce Platform
---

# DocProcReview

Represents a document processing review task that manages human verification and correction of data extracted by the Intelligent Document Processing (IDP).

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access the DocProcReview object, your organization must have the `flowDocumentProcessingAddon` license enabled. This object is available only to users with appropriate permissions in organizations that have purchased the Intelligent Document Processing add-on.

## Fields

### AssignedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user or queue assigned to review this document.

This field is a polymorphic relationship field.
- **Relationship name:** AssignedTo
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### ContentDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The uploaded file under review.

This field is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### CorrelationIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Unique correlation ID used by InvocableIdpAsyncAction. Joins this review to the originating extraction and is carried in the post-review platform event so the paused Flow can resume.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the review task.

### DocProcDefinitionVerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DocProcDefinitionVer
- **Relationship type:** relationship
- **Refers to:** DocProcDefinitionVer

### ErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Error message if the review encounters a failure.

### ExtractedData

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Extracted document payload (JSON) captured at extraction completion. Surfaced to the reviewer in the Review UI and carried in the post-review platform event payload.

### FlowElement

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The developer name of the flow element that triggered the review.

### FlowVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The current running flow version that triggered this review.

This field is a relationship field.
- **Relationship name:** FlowVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### MasterFlowVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The master flow version that triggered this review.

This field is a relationship field.
- **Relationship name:** MasterFlowVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### ModifiedData

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Reviewer-modified document payload (JSON) captured after review. Reflects the corrections the reviewer made to the originally extracted data, and is carried in the post-review platform event payload.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the review task. This is an auto-generated number of format HR-{000000000}.

### ReviewerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user currently working on this review.

This field is a relationship field.
- **Relationship name:** Reviewer
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the review task.
- **Possible values:**
  - **Completed** — Completed
  - **InProgress** — InProgress — In Progress
  - **New** — New
  - **Rejected** — Rejected
  - **TimedOut** — TimedOut — Timed Out

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DocProcReviewChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [DocProcReviewFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DocProcReviewHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DocProcReviewOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DocProcReviewShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

