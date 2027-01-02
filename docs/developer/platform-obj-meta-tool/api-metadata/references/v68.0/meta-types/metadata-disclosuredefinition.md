---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36616072b9f7c4cbc36740aa5839e7edd59d0f5a09a79523b1c649bb3822c4d
title: DisclosureDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-disclosuredefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-disclosuredefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ab942604272d3fa7d0dcc91fdab1f1020a3420ebe2cf04b6c9d233c9b7601b6
products:
  - Salesforce Platform
---
# DisclosureDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DisclosureDefinition components are stored in the **disclosureDefinitions** directory. Files use the **.disclosureDefinition** file extension.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### disclosureType

- **Type:** string
- **Required:** Yes

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

