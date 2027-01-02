---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d007677973c8d90156a17d965badee7223cfdd3f3dfb71c64333052551b876df
title: TenantSecurityMonitorMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritymonitormetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritymonitormetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15881c73c398160c817d30decaf26ff02ac7c889e585a26ff7e04583558f4bb2
products:
  - Salesforce Platform
---
# TenantSecurityMonitorMetric

Stores the daily count and daily count change for a metric within Security Center. This object is available to Security Center subscribers in API version 53.0 and later.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### ChangeCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** How much the relevant metric changed.

### Count

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The current metric count.

### EndProcessTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time that the metric count process ended.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the type of metric counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the tenant.

### PreviousMetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** The previous ID of the type of metric that was counted. This field is unique within your organization.

### ReferencedMetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The ID of a related metric that is referenced by this metric.

### StartProcessTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time that the metric count process started.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant that was scored.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityMonitorMetricChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityMonitorMetricFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityMonitorMetricHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityMonitorMetricOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityMonitorMetricShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

