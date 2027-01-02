---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ea42ecc806d7b3919f4292422e6d09aabb4d2505c81a5ab7201314383ec10cb
title: AuraDefinitionBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-auradefinitionbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-auradefinitionbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76b31850a3a48c6d664daf0b382f91c9b05f914d5445e5b6ccd35029759c6f54
products:
  - Salesforce Platform
---
# AuraDefinitionBundle

Represents a Lightning Aura component definition bundle, such as a component or application bundle. A bundle contains a Lightning Aura component definition and all its related resources.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ApiVersion

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The API version for this bundle. Every bundle has an API version specified at creation.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The text description of the bundle. Maximum size of 255 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the record in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the `MasterLabel`.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Master label for the Lightning bundle. This internal label doesn’t get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

## Usage

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/).

