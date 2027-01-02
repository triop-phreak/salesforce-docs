---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa6a84c2a861671f92ea621ec4bdc2be19e8881490c5c787c33fe87791114221
title: TenantSecurityLoginIpRangeTrend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityloginiprangetrend.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityloginiprangetrend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 872e8ef0dcb40d9b79accfb66f1080dc8fede20b2906477339d556bbac95c2e2
products:
  - Salesforce Platform
---
# TenantSecurityLoginIpRangeTrend

Stores details of changes related to login IP ranges in Security Center.

## Version

Introduced in API version 59.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available only for Security Center subscribers. This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of change made to the login IP range. Possible values are:

- `ADDED`
- `REMOVED`
- `UPDATED`

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the person who made this change.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The timestamp for when this change was made.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The description of the login IP range record.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The identifier for the tenant security login IP range trend detail record. This field is unique within your org.

### IpEndAddress

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The end IP address of the login IP range. For example, `10.0.0.0 – 10.255.255.255`.

### IpRangeIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Unique identifier of the IP range.

### IpStartAddress

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The start IP address of the login IP range. For example, `10.0.0.0 – 10.255.255.255`.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the corresponding TenantSecurityMonitorMetric.

### MetricsType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of metric for the data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### ProfileIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the profile that is assigned to this login IP range.

### ProfileName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the profile that is assigned to this login IP range.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the tenant (org) that this record is for.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant (org) that this record is for.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityLoginIpRangeTrendChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityLoginIpRangeTrendFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityLoginIpRangeTrendHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityLoginIpRangeTrendOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityLoginIpRangeTrendShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

