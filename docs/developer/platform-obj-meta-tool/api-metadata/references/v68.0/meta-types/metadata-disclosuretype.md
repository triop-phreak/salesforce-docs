---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d421dfcc98dfd70247cc7107f3b56ebc76fc9eeffaf9471862ec7e45f56bbd5
title: DisclosureType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-disclosuretype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-disclosuretype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57e89747c9136a5aaea823f4beac16a6ecb79cf8be11d8a7426634112fcce29a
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

