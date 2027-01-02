---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbc1501a7a0a9c6a971ab50ea8253dbbd18156855cb09fb9c88ed6e7ce605d69
title: HomePageComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-homepagecomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-homepagecomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc49afb7874d4189db34418da9f889cc9d7f87be029c2ced63242f1762ba8c8c
products:
  - Salesforce Platform
---
# HomePageComponent

Represents a home page component.

## Version

Introduced in API version 35.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### Body

- **Type:** textarea
- **Required:** No
- **Properties:** Nillable
- **Description:** If this component is an HTML page component, this field is the body of the HTML.

### Height

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required for Visualforce Area components. Indicates the height (in pixels) of the component.

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the home page component.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique string to distinguish this type from any others.

### ShowLabel

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** ID of the home page layout.
- **Default value:** false

### ShowScrollbars

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** ID of the home page layout.
- **Default value:** false

