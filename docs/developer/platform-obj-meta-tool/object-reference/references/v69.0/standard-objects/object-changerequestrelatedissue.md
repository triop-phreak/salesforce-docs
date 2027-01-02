---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47d924309fb71134fae98a58793368bf502b264cf2ea464fcb24c48c17c60703
title: ChangeRequestRelatedIssue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-changerequestrelatedissue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequestrelatedissue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2264c7eb7c1d7230204c3d888998cec7399a9d6943279daab0fc417f5be73d6
products:
  - Salesforce Platform
---

# ChangeRequestRelatedIssue

Represents a junction object that relates a ChangeRequest to an Incident or Problem due to a service failure.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ChangeRequest ID that's linked to the Problem or Incident.
- **Relationship name:** ChangeRequest
- **Relationship type:** masterdetail
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A description of the change request as it relates to the problem or incident.

### RelatedEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the related object type.
- **Possible values:**
  - **Incident** — Incident
  - **Problem** — Problem

### RelatedIssueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A polymorphic relationship field that represents the related Problem or Incident.
- **Relationship name:** RelatedIssue
- **Relationship type:** polymorphic
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html)

### RelationshipType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shows how the ChangeRequest and Incident or Problem records relate to each other.

The default value is 'Caused By'.
- **Possible values:**
  - **Caused By** — Caused By
  - **Fixed By** — Fixed By

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ChangeRequestRelatedIssueChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ChangeRequestRelatedIssueFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ChangeRequestRelatedIssueHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

