---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36f7f42ffc58e364b9e57a103120ab97b117176d4a0cee75ee9d5411e6f112f5
title: DataDetPlcyDataSrchExps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetplcydatasrchexps.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetplcydatasrchexps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7dd5a4d9c5752ab001c455f0e09c1d102b8bc3f17015ef654a3e3d5844ba131
products:
  - Salesforce Platform
---

# DataDetPlcyDataSrchExps

Represents data search expressions for scanning DataDetect scan policies based on Java regex.

**note:** When working with regex, Salesforce recommends Java 17 or later.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataDetectPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the scan policy associated with the data search expression.

This field is a relationship field.
- **Relationship name:** DataDetectPolicy
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html)

### Expression

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Regular expression that represents sensitive data to be scanned.

### IsCaseSensitive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Designates whether the expression is case-sensitive `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### IsKeywordSearch

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Designates whether the expression can be used as a search keyword `(true)` or not `(false)`.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the expression.

