---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2ea374ca47c9c61bac745071bf79c77bc4cf1be164ed4da4b650e781a7195f0
title: AccountPlanObjMeasCalcDefLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-accountplanobjmeascalcdeflocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeascalcdeflocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a24b540657aef8b585552685db00264018c7e75ebb0bc223be6381fd285f6e0e
products:
  - Salesforce Platform
---

# AccountPlanObjMeasCalcDefLocalization

Represents the translated value of the definition of a target object, rollup field, and logic for calculating the current value of a sales account plan objective measure.

## Version

Introduced in API version 63.0.

This object is available in API version 63.0 and later when the Translation Workbench is enabled.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Your organization must be using Lightning Experience with Sales Cloud in Enterprise, Performance, Unlimited, and Einstein 1 Sales Edition editions.
- Translation Workbench must be enabled for your org.
- Sales account plans must be turned on for your org.
- Users with the Customize Application or Manage Translation permission can create or update AccountPlanObjMeasCalcDef translations.

## Fields

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of these values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related account plan objective measure calculation definition.
- **Relationship name:** Parent
- **Relationship type:** relationship

### Value

- **Type:** textarea
- **Properties:** Create, Filter, Sort, Update
- **Description:** The translated label of the account plan objective measure calculation definition.

## Usage

Translate the labels of your account plan objective measure calculation definitions for supported languages .

