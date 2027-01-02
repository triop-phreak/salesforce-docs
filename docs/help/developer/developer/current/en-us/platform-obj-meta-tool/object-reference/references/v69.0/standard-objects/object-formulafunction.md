---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a564bb8e385b6fc878985696d687aea4cc9a777b69f00c6f0bf7338330378c9f
title: FormulaFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-formulafunction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-formulafunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30b990eaa2132aee97cb544945e12e43471f64dada69252bfe45981675446d19
products:
  - Salesforce Platform
---
# FormulaFunction

Represents a function used when building a formula, including examples and uses.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### CategoryId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the FormulaFunctionCategory.

This is a relationship field.

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the formula function.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### ExampleString

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Describes the function and what arguments you can use with it.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The formula function label that appears in the user interface.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the formula function.

## Usage

Query FormulaFunction to search for available formula functions, such as `AND()`, `ISBLANK()`, `MAX()`, `MIN()`, and others.

