---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02a5265dd35be9427f4a244fec63342e333157368753bcc5f1f21ad88d6571d2
title: TenantSecurityCustomMetricDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritycustommetricdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritycustommetricdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea57806b7dce7a207b79c75aa8db38aca3e3cd34ddab721deac886d8bc83abf6
products:
  - Salesforce Platform
---
# TenantSecurityCustomMetricDetail

Stores TenantSecurityCustomMetricStat drill down details.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Whether the metric detail record was added, updated, or removed.

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The user who performs the action.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** When this change was made.

### CustomObjectIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A virtual foreign key reference to a Custom Object in which the metric details are stored.

### DiffFieldValueListHash

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The hash of custom metric `diff `fields value.

### FieldValueListHash

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The hash of custom metric fields value.

### MetricStatIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A virtual foreign key reference to TenantSecurityCustomMetricStat.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The Custom Object Api Name associates to the custom metric.

