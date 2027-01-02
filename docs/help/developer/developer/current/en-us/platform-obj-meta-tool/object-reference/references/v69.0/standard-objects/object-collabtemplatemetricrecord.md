---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc7ff77ca63f789de09e462a52a087c888d546ceb4a09fe9bd5bb1255d4cd12b
title: CollabTemplateMetricRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collabtemplatemetricrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabtemplatemetricrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28dd802142ff7371624adfb394fa190212a05c281bc369c52d62b2e82dd5c15c
products:
  - Salesforce Platform
---

# CollabTemplateMetricRecord

Represents an association between a CollabTemplateMetric and a Salesforce record.It tracks which Salesforce record, such as an Account or Contact, is linked to a Quip template for which metrics were gathered using CollabTemplateMetric.

## Version

CollabTemplateMetricRecord is available in API version 50.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ParentRecord

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Salesforce record.

### QuipDocumentMetric

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the CollabTemplateMetric record.

### MetricDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that the metric was gathered in your local time zone.

### MetricDateOnly

- **Type:** date
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The date that the metric was gathered in UTC.

### EntityType

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The object type of the Salesforce record, such as Account or Contact.

