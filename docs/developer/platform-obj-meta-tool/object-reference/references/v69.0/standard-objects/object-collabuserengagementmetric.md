---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a28fe15347d8b143df98b019f4562b6d951494f990904f384d2fa277fa3aa6
title: CollabUserEngagementMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collabuserengagementmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabuserengagementmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b5b8d3d418b28779b49a0cd799f5a73decbe9e15f3ed9f87c7b101b425d8009
products:
  - Salesforce Platform
---

# CollabUserEngagementMetric

Represents the user engagement metrics for a Quip thread in a Quip template or document.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CommentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of comments by the user for the specified `MetricDate`.

### EditCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of edits by the user for the specified `MetricDate`.

### MetricDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that the metric was gathered in your local time zone.

### MetricDateOnly

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The date that the metric was gathered in UTC.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique name of the CollabUserEngagementMetric object.

### QuipThread

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The Quip thread ID.

### QuipThreadTitle

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The title of the Quip document, sheet, slide, and so forth.

### QuipThreadType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of Quip thread.
- **Possible values:**
  - **CHAT** — CHAT
  - **DOCUMENT** — DOCUMENT
  - **SHEET** — SHEET
  - **SLIDE** — SLIDE
  - **TEMPLATE** — TEMPLATE

### QuipUser

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The ID of the Quip user.

### SalesforceUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Salesforce user.
- **Relationship name:** SalesforceUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Site

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Quip site.

### SourceTemplate

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The ID of the source template.

### ViewCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of views by the user for the specified `MetricDate`.

