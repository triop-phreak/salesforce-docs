---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c25408c0550f8b6c25bf635eb98060bd0e02d46eaa8e1c7c84034e9f8cd6de9
title: DisclosureType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-disclosuretype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-disclosuretype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59991429bcdfbd5ecbbca6039195d02fb4b2091d7104c7c1636e1a0f5c70359a
products:
  - Salesforce Platform
---

# DisclosureType

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DisclosureType components are stored in the **disclosureTypes** directory. Files use the **.disclosureType** file extension.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### disclosureBodyLogo

- **Type:** string
- **Required:** No

### disclosureBodyUrl

- **Type:** string
- **Required:** No

### disclosureCategory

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

