---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6582b1d6993c16bca7813651c654fe041ca25f4f0110ab7798bdce52a943a11c
title: TenantSecurityCustomMetricStat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritycustommetricstat.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritycustommetricstat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b34ad041317de73381af35dba5883db944470e14841b64f26a9c6996cf51be78
products:
  - Salesforce Platform
---
# TenantSecurityCustomMetricStat

Represents custom metric data within Security Center.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### ChangeCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of times this metric was changed.

### CustomMetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The ID of the custom metric.

### EndProcessTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The end time of the metric being processed.

### MetricCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of times this metric was recorded.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique identifier of the metric.

### MetricName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the custom metric.

### PreviousMetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The previous unique identifier of this metric.

### StartProcessTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start time of the metric being processed.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the tenant with the custom metric.

