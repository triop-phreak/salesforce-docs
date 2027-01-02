---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb1f8140921dd5459ac329bb5a6da9863cd417da10307d24389ecaaa67dfd1d5
title: FormulaFunctionCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-formulafunctioncategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-formulafunctioncategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad819d8894e134e9ada038f11c0851cf7cbf1256b14ebfa5d9984e80773d7d33
products:
  - Salesforce Platform
---
# FormulaFunctionCategory

Represents the category to which a formula belongs when building a formula.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label of the FormulaFunctionCategory that appears in the user interface.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the FormulaFunctionCategory.

## Usage

Query FormulaFunctionCategory to search for categories of available formula functions, such as `Math`, `Logical`, `Date and Time`, and others.

