---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c61f137102fe08d93c85025f46fb3da4ab19b3e0236164b6f037ae3f736250ba
title: HomePageLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-homepagelayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-homepagelayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c8aad1d6503d67bf5c9f9e49b79d397ac3fbf447a5b0ff5900a1b792782bd28
products:
  - Salesforce Platform
---

# HomePageLayout

Represents a home page layout.

## Version

Introduced in API version 35.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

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
- **Description:** The home page layout name.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique string to distinguish this type from any others.

