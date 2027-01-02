---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2857c5bd4d2fa5ed7c8c43435e7d5bc2a3397b796dad6e961a21d6b6e0ceb981
title: DataDetectPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetectpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7de5e290f36e0029e696b0b5eb555b080e8c8ff08fbe8147190e891300da10bf
products:
  - Salesforce Platform
---

# DataDetectPolicy

Represents a set of parameters that specifies the types of sensitive data for search with in a data scan. DataDetect scan policies can also apply filters to a data scan, along with specific objects and fields for scanning.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the scan policy.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Time and date when the data scan completes.

### IsEncryptedFieldsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### IsScheduled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Determines if the policy is scheduled or not.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the scan policy.

### ScanType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Designates whether the data scan type is `AIInference` or `PatternMatching`.

The default value is `PatternMatching`.
- **Default value:** PatternMatching

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Time and date when the data scan begins. Data scans can start anytime within a 30-day window from the current date.

