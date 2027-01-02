---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f956b2fa154c32b5dbd8afbda4f3ca917f14f77435cf4c1b60e544a82bcb7e0d
title: TenantSecurityMetricDetailLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritymetricdetaillink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritymetricdetaillink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef314e00746a08c914f04eaf1993a5fc36caa29012e1e6da1d685e23be084930
products:
  - Salesforce Platform
---
# TenantSecurityMetricDetailLink

Represents the link between the metric count and metric drill down.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique identifier for this detail record.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the type of metric counted. This field is unique within your organization.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the tenant that was targeted in the event.

