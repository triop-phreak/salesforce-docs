---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e4d14ee4003c9e012a677599cda60d04078fcb54d39cdb9ea197f30f878bab2
title: RetentionStoreUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-retentionstoreusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-retentionstoreusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35c85edf0b84735de24c1ebe7d07776ea2c28037dc9c223387bbcb320ff571fc
products:
  - Salesforce Platform
---
# RetentionStoreUsage

Represents the total usage of the org's retention store measured at specific points in time.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AttributeDetail

- **Type:** textarea
- **Properties:** Nillable
- **Description:** (For future use) Additional metadata or contextual details about the usage measurement.

### MetricType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes the type of usage being measured. Only DATA type is currently captured. Only DATA type is currently captured.
- **Possible values:**
  - **DATA** — DATA
  - **FILES** — FILES
  - **RECORDS** — RECORDS

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the retention storage usage record.

### RetentionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Identifies which retention system this usage record belongs to.
- **Possible values:**
  - **ARCHIVE** — ARCHIVE
  - **PRIVACY_CENTER** — PRIVACY_CENTER

### UnitOfMeasure

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the unit of measurement for the Usage field value.
- **Possible values:**
  - **BYTES** — BYTES
  - **ROWS** — ROWS

### Usage

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The numeric usage value in the unit of measure specified in `UnitOfMeasure`.

### UsageDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp when the usage measurement was captured.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RetentionStoreUsageOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [RetentionStoreUsageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

