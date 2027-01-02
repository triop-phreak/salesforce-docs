---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e6675513fe91a70c3677b40e4ea25e7d70167f95b54d391a5f85dbade330eca
title: DisclosureDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-disclosuredefinitionversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-disclosuredefinitionversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 986339c84fd15d7e686b4c3f87475815e3e64c22dd1842830d27e5463bc0699f
products:
  - Salesforce Platform
---

# DisclosureDefinitionVersion

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DisclosureDefinitionVersion components are stored in the **disclosureDefinitionVersions** directory. Files use the **.disclosureDefinitionVersion** file extension.

## Fields

### authoringMode

- **Type:** AuthoringMode (enumeration of type string)
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### disclosureDefCurrVer

- **Type:** string
- **Required:** No

### disclosureDefinition

- **Type:** string
- **Required:** Yes

### documentTemplateGlobalKey

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isCurrentVersion

- **Type:** boolean
- **Required:** No

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### omniScriptCnfgApiName

- **Type:** string
- **Required:** No

### omniScriptConfiguration

- **Type:** string
- **Required:** No

### versionNumber

- **Type:** string
- **Required:** Yes

