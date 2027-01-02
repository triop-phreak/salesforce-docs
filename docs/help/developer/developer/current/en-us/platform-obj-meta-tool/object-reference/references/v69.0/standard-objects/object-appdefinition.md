---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64ab1bfa267686d5d882a72b62e2b2ccb5f3a8633c34ac85c9844d58abcb52cf
title: AppDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84156001461785afa9c6694191e1acfc22b535883dea80cdfae0de2a2c7c7834
products:
  - Salesforce Platform
---

# AppDefinition

Represents the metadata of an app and its navigation items. Metadata is returned only for apps that the current user can access.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The optional description of the application.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The developer name of the application.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique virtual Salesforce ID for the application.

### HeaderColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The header color in the application. Specify the color with a hexadecimal code, such as #0000FF for blue.

### IsLargeFormFactorSupported

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the Large form factor is set in the `CustomApplication` metadata.

### IsMediumFormFactorSupported

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the Medium form factor is set in the `CustomApplication` metadata.

### IsNavAutoTempTabsDisabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the navigation automatically creates temporary tabs settings.

### IsNavPersonalizationDisabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether navigation personalization is disabled.

### IsNavTabPersistenceDisabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 54.0
- **Description:** Indicates whether workspace tabs are cleared for each new console session.

### IsOmniPinnedViewEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Description:** Indicates whether the Omni-Channel component is enabled in sidebar view. The default is false.

### IsOverrideOrgTheme

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether to override the global theme for the org. When true, the color scheme and logo that the user has set are used. When false, the global theme for the org is used, even if the user has set a color scheme and logo.

### IsSmallFormFactorSupported

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the Small form factor is set in the `CustomApplication` metadata.

### Label

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The localized label value corresponding to the MasterLabel field.

### LogoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The logo URL of the application as selected by the admin.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The non-translated label entered when the application was created.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the application.

### NavType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of navigation for the application. The value `Standard` is for Lightning Experience. The value `Console` is for Salesforce console. A null value is for Salesforce Classic.

### UiType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the type of custom application. The value `Aloha` is for Salesforce Classic, and `Lightning` is for Lightning Experience.

### UtilityBar

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the utility bar associated with this application.

