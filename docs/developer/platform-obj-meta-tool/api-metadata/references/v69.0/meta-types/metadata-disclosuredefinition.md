---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ce49b4c462f28a581b08dd228f4e371d171a5871af1a97083226e2480b7017e
title: DisclosureDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-disclosuredefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-disclosuredefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f3eca0b9d92a88223c0885d99c0d6c682fd5fb0b6c9060134102cdc81fef59e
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

