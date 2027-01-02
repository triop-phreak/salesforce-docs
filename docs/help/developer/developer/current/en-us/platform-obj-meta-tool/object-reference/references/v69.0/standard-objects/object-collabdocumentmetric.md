---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6a044a61eeef10e3cad6f80acc9838acc46536581fcd0b03054631d4ef7b89
title: CollabDocumentMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collabdocumentmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabdocumentmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0204572e70e16f0e337e0442dd1f2f4fbd3f793e1d526671f9f29447d947c21b
products:
  - Salesforce Platform
---

# CollabDocumentMetric

Represents the engagement metrics for a Quip thread (document or spreadsheet) that’s linked to a Salesforce record.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CommenterCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For the specified MetricDate, the number of users who commented on the Quip thread.

### Document

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Quip thread ID.

### DocumentTitle

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The title of the thread.

### DocumentUrl

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### EditorCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For the specified MetricDate, the number of users who edited the Quip thread.

### LastUpdatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that the thread was created, last edited, or last shared in your local time zone.

### LastUpdatedDateOnly

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The date that the thread was created, last edited, or last shared in UTC.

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
- **Description:** The name of the Collaboration Document Metric.

### Site

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Quip site in which the thread is located.

### SourceTemplate

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The ID of the template (if any) on which a Quip thread is based.

### SourceTemplateUrl

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### UpdateCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of edits made on the thread on a given day.

### ViewerCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of thread views by user for the specified MetricDate.

