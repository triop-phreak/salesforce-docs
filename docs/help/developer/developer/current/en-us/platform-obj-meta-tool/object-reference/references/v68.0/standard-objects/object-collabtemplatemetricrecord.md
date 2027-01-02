---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84426c8d1b78309119b32a00c7aa587f43a88b338e83425efa8251c81cf0e5e2
title: CollabTemplateMetricRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-collabtemplatemetricrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabtemplatemetricrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3664bb8339627aff310ef71f653a1366793ebac7a7dd66b924994ae4839497b3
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

