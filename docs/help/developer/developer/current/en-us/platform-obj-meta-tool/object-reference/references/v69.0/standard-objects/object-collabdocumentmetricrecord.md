---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76798628d389ea025e6972e8d7127ca785f1a9777bb96808313370689bf2a4d7
title: CollabDocumentMetricRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collabdocumentmetricrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabdocumentmetricrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adb092f096ed9bd1568fecde34968c2914315ee30a4c9bf1081ccb7ea2a9ab33
products:
  - Salesforce Platform
---

# CollabDocumentMetricRecord

Represents an association between a CollabDocumentMetric and a Salesforce record.It tracks which Salesforce record, such as an Account or Contact, is linked to a Quip thread for which metrics were gathered using CollabDocumentMetric.

## Version

CollabDocumentMetricRecord is available in API version 50.0 and later.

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
- **Description:** The ID of the CollabDocumentMetric record.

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

