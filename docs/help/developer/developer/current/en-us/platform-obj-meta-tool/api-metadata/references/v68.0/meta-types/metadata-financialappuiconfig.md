---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed2e77c7b844e07847a2d000d806dd93c6eb52562ba3df80614d957a9f5d34aa
title: FinancialAppUiConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-financialappuiconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-financialappuiconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53091510a6dbf56e3f872905177a861e51ca26bb2ca852361148dd6a2c2c5deb
products:
  - Salesforce Platform
---
# FinancialAppUiConfig

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### appDomain

- **Type:** FinancialAppDomain (enumeration of type string)
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### platformType

- **Type:** FinancialAppPlatformType (enumeration of type string)
- **Required:** Yes

### tabs

- **Type:** [FinancialAppUiTabConfig[]](#financialappuitabconfig-type)
- **Required:** No

## FinancialAppUiTabConfig Type

### Fields

#### components

- **Type:** [FinancialAppUiTabCpntConfig[]](#financialappuitabcpntconfig-type)
- **Required:** No

#### displayLabel

- **Type:** string
- **Required:** No

#### displayOrder

- **Type:** int
- **Required:** No

#### tabLevel

- **Type:** FinancialAppTabLevel (enumeration of type string)
- **Required:** Yes

#### tabType

- **Type:** FinancialAppTabType (enumeration of type string)
- **Required:** Yes

## FinancialAppUiTabCpntConfig Type

### Fields

#### componentProperties

- **Type:** string
- **Required:** No

#### componentType

- **Type:** FinancialAppComponentType (enumeration of type string)
- **Required:** Yes

#### displayOrder

- **Type:** int
- **Required:** No

#### isVisible

- **Type:** boolean
- **Required:** No

