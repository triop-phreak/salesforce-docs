---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 642c74000931f49598134f2150bf9545a5e36f7546b932b1976d970991b079c1
title: CollabTemplateMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collabtemplatemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabtemplatemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dc18d5785b9c5e255d9d55826f05cd93143dafac7af1882958392cfeeb54f88
products:
  - Salesforce Platform
---

# CollabTemplateMetric

Represents the engagement metrics for a Quip template.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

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
- **Description:** The name of the Collaboration Template Metric.

### Site

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Quip site on which the template is available.

### Template

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the template.

### TemplateTitle

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The title of the template.

### TemplateUrl

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### TotalDocumentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of documents created based on the template.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CollabTemplateMetricChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

