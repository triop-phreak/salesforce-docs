---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea7d452c99725049f756855c704ddc94af9f02a411b7e62abb296103b4a72dff
title: RecordsetFltrCritMonitor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-recordsetfltrcritmonitor.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfltrcritmonitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ff63ac5022050cc50f5b5ca1ddf22ea8f5b904e3212470aa606ffcc2807bb1d
products:
  - Salesforce Platform
---
# RecordsetFltrCritMonitor

Monitors whether the value of an asset attribute is within the threshold of a recordset filter criteria (RFC).

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the asset to link the RFC to.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the RFC associated with the recordset filter criteria monitor.

### IsWithinThreshold

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the value of the asset attribute is within the threshold of the RFC.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the recordset filter criteria monitor.

### RecordsetFilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the recordset filter criteria.

This field is a relationship field.
- **Relationship name:** RecordsetFilterCriteria
- **Relationship type:** masterdetail
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RecordsetFltrCritMonitorChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [RecordsetFltrCritMonitorHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

