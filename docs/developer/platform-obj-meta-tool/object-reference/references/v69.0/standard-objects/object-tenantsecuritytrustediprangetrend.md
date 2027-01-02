---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b3bc912497c0706be6a6317170173c789b2022ba5d327a3fabca4c0baa16153
title: TenantSecurityTrustedIpRangeTrend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritytrustediprangetrend.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritytrustediprangetrend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a35245266332f0b403693da7787d84156821cd0b035285ec247cf8a448d2adfc
products:
  - Salesforce Platform
---
# TenantSecurityTrustedIpRangeTrend

Stores details of changes related to trusted IP ranges in Security Center.

## Version

Introduced in API version 54.0.

This object is available for Security Center subscribers in API version 54.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Stores information on a change to the policy. Available options include:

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
- **Description:** When this change was made.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** A description of the trusted IP range. For example, "Trusting the IP addresses from NA-West region".

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The identifier for the tenant security trusted IP range trend detail record. This field is unique within your org.

### IpEndAddress

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The end IP address of a trusted IP range. For example, `10.0.0.0 – 10.255.255.255`.

### IpRangeIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Unique identifier of the IP range.

### IpStartAddress

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The start IP address of a trusted IP range. For example, `10.0.0.0 – 10.255.255.255`.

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

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the tenant (org) that this record is for.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant (org) that this record is for.

### UsageOptions

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** For internal use only.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityTrustedIpRangeTrendChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityTrustedIpRangeTrendFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityTrustedIpRangeTrendHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityTrustedIpRangeTrendOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityTrustedIpRangeTrendShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

