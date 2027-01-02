---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 885d2e69478018c528ef001914ec7d9e164f04fd0a7486f42922a6a8557cb964
title: CollabUserEngmtRecordLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collabuserengmtrecordlink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabuserengmtrecordlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df0068cce51976b222b7f46800376978387754c55b60df68faa8fd6f1f71f91b
products:
  - Salesforce Platform
---

# CollabUserEngmtRecordLink

Represents an association between a CollabUserEngagementMetric and a Salesforce record. It tracks which Salesforce record, such as an Account or Contact, is associated with the user engagement metric.

**note:** The CollabUserEngmtRecordLink object is now deprecated. You can still access user engagement metrics for metric dates before August 12, 2021. To obtain user engagement metric for dates starting from August 12, 2021, follow the instructions in the [Quip Engagement Metrics documentation](https://help.salesforce.com/articleView?id=xcloud.quip_template_metrics.htm&type=5).

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### MetricDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date of the gathered metric.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique name of the CollabUserEngmtRecordLink object.

### ObjectType

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The object type of the Salesforce record, such as Account or Contact.

### ParentRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Salesforce record.

### UserEngagementMetricId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the [CollabUserEngagementMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collabuserengagementmetric.md) record.

