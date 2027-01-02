---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 568e459e3e8558b42c7fb75bd768e9716a7c8308ba569f7363746b83a04513e3
title: MetricDataLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-metricdatalink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metricdatalink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4b7f1a540144607e0ded6cd5a092e3fc2cc1cdd3b71ed8cdc34dfa54f3c88a
products:
  - Salesforce Platform
---

# MetricDataLink

The link between the metric and the data source, such as a report.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DatasourceFieldName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The field name of the data source, such as a report summary field.

### DataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the data source.
- **Relationship name:** DataSource
- **Relationship type:** relationship
- **Refers to:** [Report](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-report.html)

### LastSynchronizationTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The last time the data was synchronized.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name given to the data link record.

### TargetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the metric that the data is linked to.
- **Relationship name:** Target
- **Relationship type:** masterdetail
- **Refers to:** [Metric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metric.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MetricDataLinkHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

