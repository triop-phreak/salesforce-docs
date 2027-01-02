---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 789d1e945ef586d689738472d554f959cf0d8b15fe1672402d0845d42e40f850
title: FinancialAppUiConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-financialappuiconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-financialappuiconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df996afb69a6a5fa03eeae02ba6a1ff9e7c866d09c0cca8f9b253f9c86a4dce3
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

