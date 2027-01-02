---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ea33a73383085bd1135e794bacb3ae83d4d7649742b5855a15aa9292f21a0b6
title: SvcCatalogCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-svccatalogcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b30442b23dd71460548acd175951a541124d119ee301961e37d8a1cb4e2db8b
products:
  - Salesforce Platform
---
# SvcCatalogCategory

Represents a group of Service Catalog items by functional area.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, get the Service Catalog Access permission set license , Employee Productivity Starter license, or Employee Productivity Plus add-on license.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Unique developer name for the catalog item category.

### ImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Allows a builder to pick an image displayed in the catalog.

This field is a relationship field.
- **Relationship name:** Image
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Allows service catalog builders to deprecate categories or create in-draft categories.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Possible values are: da —Danish de —German en_US —English es —Spanish es_MX —Spanish (Mexico) fi —Finnish fr —French it —Italian ja —Japanese ko —Korean nl_NL —Dutch no —Norwegian pt_BR —Portuguese (Brazil) ru —Russian sv —Swedish th —Thai zh_CN —Chinese (Simplified) zh_TW —Chinese (Traditional)
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this Service Catalog Category value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ParentCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Parent category of this category. Allows categories to be grouped up to a max depth of 3.

This field is a relationship field.
- **Relationship name:** ParentCategory
- **Relationship type:** relationship
- **Refers to:** [SvcCatalogCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogcategory.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Determines the order that the category is displayed to the end user.

