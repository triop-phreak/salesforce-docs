---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 502d0c6b139a171c3574a7e67bda6f8aeee6898a9536039592e45ac7a4493a4b
title: TenantSecurityCustomMetricSetup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritycustommetricsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritycustommetricsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d72641bd07e9710201b80be166cfbbc35c95a0b7e4e8d2a2633199bab7b57a1
products:
  - Salesforce Platform
---
# TenantSecurityCustomMetricSetup

Represents the configuration for a custom metric within Security Center.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CustomMetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The unique identifier for the custom metric.

### CustomObjectIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique identifier for the custom object for this custom metric.

### CustomObjectName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique name of the custom object for this custom metric.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the custom metric.

### DiffFieldIdentifierList

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 62.0
- **Description:** The list of fields that were selected for `Diff` display.

### DisplayFieldIdentifierList

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 62.0
- **Description:** The list of fields that were selected for display.

### MetricDisplayType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The display type for this metric. For example, `diff` or `non-diff.`

### MetricGroup

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The category of the custom metric. Some category examples include `Authentication`and `Configuration`.

### MetricName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the custom metric. The `MetricName` and `Name` fields have the same value.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the custom metric. The `MetricName` and `Name` fields have the same value.

