---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ce1d93adce1da9b0b0975af09b93d6ff8273871f1d7e1a65c69ab79bbfc6a4a
title: CollabTemplateMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-collabtemplatemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabtemplatemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8271242c1541b8423cc7a09f635aa05dd30d41bdb5025834834d1e11e4bf280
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

