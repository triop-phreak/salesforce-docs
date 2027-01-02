---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 521661e47025ffff47bc7cfd05eda8199ca831702dce5f86a8aa3a104fb8bae5
title: DataDetectScanResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datadetectscanresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectscanresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e171f0666b7457709064b19a21b86eccce0a5b2ed07214fa94b028c17bc10c8
products:
  - Salesforce Platform
---
# DataDetectScanResult

Represents the results of a DataDetect data policy scan.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### DataDetectJobSessionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the job session associated with the scan policy.

This field is a relationship field.
- **Relationship name:** DataDetectJobSession
- **Relationship type:** relationship
- **Refers to:** [DataDetectJobSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectjobsession.html)

### FieldName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** UMD name from standard fields, or custom field ID from custom fields.

### NamedEntityCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Number of times PII is found.

### NamedEntityType

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Type of PII found in the record of the scan policy object.

### ObjectName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** KeyPrefix of the scan policy object that contains PII.

### RecordIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier for the record.

### SensitiveValues

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Stores the excerpts in the form of encrypted text.

