---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfa5e06558da19fea7983ecfd5126ab731fe892fb42c2266c79a2d9ef18cb52f
title: CustomApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-customapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e3750b61ad2b418ef1defb8a2cb8d39f71980a9903e8043ad5de2217181e8b3
products:
  - Salesforce Platform
---
# CustomApplication

Represents a custom or standard application.

## Version

Introduced in API version 42.0.

## Supported SOAP API Calls

`describeSObjects()`, `create()`, `delete()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`Query`, `GET`, `POST`, `PATCH`

## Fields

### BrandId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The optional description of the application.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The developer name of the application.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The full name of the application.

### IsNavAutoTempTabsDisabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** Indicates whether the navigation automatically creates temporary tabs settings. Defaults to `false`.

### IsNavPersonalizationDisabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** Indicates whether navigation personalization is disabled. Defaults to `false`.

### IsNavTabPersistenceDisabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** Indicates whether workspace tabs are cleared for each new console session (`true`) or not (`false`). Defaults to `false`.

### IsOmniPinnedViewEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the application.

### ManageableState

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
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

### Metadata

- **Type:** CustomApplication
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Provides access to the associated CustomApplication type and related fields in Metadata API.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix of the application.

### NavType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Not updateable. The type of navigation the application uses.

### SetupExperienceId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### UiType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of user interface that the application uses.

### UtilityBarId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the utility bar associated with this application.

