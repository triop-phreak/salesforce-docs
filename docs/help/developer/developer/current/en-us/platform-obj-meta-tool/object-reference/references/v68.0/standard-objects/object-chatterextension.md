---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94120d7251f46261b94e0a426e3afaf815ed9ef5213ba258088089c7420bb7cc
title: ChatterExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-chatterextension.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af3d9e876b16a69d90ef62f163c32db56583746df35b2054fc759de0a87094c6
products:
  - Salesforce Platform
---
# ChatterExtension

Represents a Rich Publisher App that’s integrated with the Chatter publisher.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CompositionComponentEnumOrId

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The ID of the composition component for the Rich Publisher App. This field requires a value.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The description of your custom Rich Publisher App. This field requires a value.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the developer who is responsible for the app.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### ExtensionName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of your extension. This field requires a value.

### HeaderText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The text to show in the header of your app composer. Header text is required for Lightning type extensions.

### HoverText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The text to show when a user mouses over your extension’s icon. Mouse-over text is required for Lightning type extensions.

### IconId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The icon to show in the Chatter publisher. Use an existing file asset ID from your org. This field requires a value.

This is a relationship field.
- **Relationship name:** Icon
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### IsProtected

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** An auto-generated value. It currently has no impact.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language used for this instance of the `ChatterExtension`. This field requires a value.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label for the `ChatterExtension` object. This field requires a value.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The prefix to use for the extension’s namespace.

### RenderComponentEnumOrId

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The rendering component of the Rich Publisher App that you provide. It’s comprised of the `lightning:availableForChatterExtensionRenderer` interface. This field requires a value.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Describes the type of the extension. Currently, the only value supported is `Lightning`. Included to allow for other possible types in the future.

