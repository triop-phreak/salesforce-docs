---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f38a42f5b07529507bfa9a5af0d90ec0ee27f1f8f503317f908293f265b071e6
title: AuraDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-auradefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-auradefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bb24fcf69a5a7c045c26911f123be905812a64a3ffdda2f154576e154373756
products:
  - Salesforce Platform
---

# AuraDefinition

Represents an Aura component definition, such as component markup, a client-side controller, or an event.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### AuraDefinitionBundleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the bundle containing the definition. A bundle contains a Lightning definition and all its related resources.

This is a relationship field.
- **Relationship name:** AuraDefinitionBundle
- **Relationship type:** masterdetail
- **Refers to:** [AuraDefinitionBundle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-auradefinitionbundle.html)

### DefType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The definition type.
- **Possible values:**
  - **APPLICATION** — APPLICATION — Lightning Aura Components app
  - **CONTROLLER** — CONTROLLER — client-side controller
  - **COMPONENT** — COMPONENT — component markup
  - **EVENT** — EVENT — event definition
  - **HELPER** — HELPER — client-side helper
  - **INTERFACE** — INTERFACE — interface definition
  - **RENDERER** — RENDERER — client-side renderer
  - **STYLE** — STYLE — style (CSS) resource
  - **PROVIDER** — PROVIDER — reserved for future use
  - **MODEL** — MODEL — deprecated, do not use
  - **TESTSUITE** — TESTSUITE — reserved for future use
  - **DOCUMENTATION** — DOCUMENTATION — documentation markup
  - **TOKENS** — TOKENS — tokens collection
  - **DESIGN** — DESIGN — design definition
  - **SVG** — SVG — SVG graphic resource
  - **MODULE** — MODULE — reserved for future use

### Format

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The format of the definition.
- **Possible values:**
  - **XML** — XML
  - **JS** — JS
  - **CSS** — CSS
  - **TEMPLATE_CSS** — TEMPLATE_CSS
  - **SVG** — SVG

### Source

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The contents of the definition. This is all the markup or code for the definition.

## Usage

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/).

