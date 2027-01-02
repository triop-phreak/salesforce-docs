---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1c9831eda6f9f7ba73d3528feedc5d6ced0584b886226c982ac4b894e7c9e9
title: DataDetPlcyDataSrchExps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datadetplcydatasrchexps.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetplcydatasrchexps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc12da52e6741a299e435799592ecf848a1efb9ca9125c3378e984bcca604663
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

