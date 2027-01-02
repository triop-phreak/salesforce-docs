---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dfb553dce9e0a4fd63d0dbd653c0ac9090258bd9db831bc2434a8750c605abc
title: CaseRelatedIssue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-caserelatedissue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caserelatedissue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9b6a1355c2d18bef0d4fa8e4da97af30b3a325e34941d0922a093ab3c486121
products:
  - Salesforce Platform
---
# CaseRelatedIssue

This object acts as a junction between a customer issue (Case) and the Incident or Problem that represents an associated service failure.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A relationship field that represents the case you're linking a Problem or Incident to.
- **Relationship name:** Case
- **Relationship type:** masterdetail
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A brief description of the related case.

### RelatedEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Shows what type of object the related entity is.
- **Possible values:**
  - **Incident** — Incident
  - **Problem** — Problem

### RelatedIssueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A polymorphic relationship field that represents a related Problem or Incident.
- **Relationship name:** RelatedIssue
- **Relationship type:** polymorphic
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html)

### RelationshipType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shows how two records relate to each other.

The default value is 'Root Cause'.
- **Possible values:**
  - **Root Cause** — Root Cause
  - **Similar** — Similar

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CaseRelatedIssueChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 59.0.

- [CaseRelatedIssueFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CaseRelatedIssueHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

