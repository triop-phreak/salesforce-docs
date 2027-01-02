---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75aabaf2a4b2b5b52a5902e2f7dfa0f168a9f8cfa12559a572ca0506971d6e25
title: CaseHistory2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casehistory2.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casehistory2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d575c8b6b683cb40f9768a68e533d408280651b397b9f1e0e639db80b7a755d
products:
  - Salesforce Platform
---

# CaseHistory2

Represents historical information about owner and status changes that have been made to the associated Case.

## Version

Introduced in API version 59.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is always read-only.

## Fields

### CaseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Case associated with this record.

This is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### PreviousUpdate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the case was last updated.

### Status

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The status of the case, such as `New`, `Closed`, or `Escalated`.

## Usage

CaseHistory2 entries are intended for case history reports.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CaseHistory2ChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

