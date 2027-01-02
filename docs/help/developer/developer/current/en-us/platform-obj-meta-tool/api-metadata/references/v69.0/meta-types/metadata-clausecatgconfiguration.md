---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32c36fec3f9b5df506f51e070d52c8ede1e787ba614b1527b40078093aad6091
title: ClauseCatgConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-clausecatgconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-clausecatgconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a4e2eaf7f6a5101c28a6514784e33949eba6f13eb9c535a7dc5dc64ed5bedd6
products:
  - Salesforce Platform
---

# ClauseCatgConfiguration

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ClauseCatgConfiguration components are stored in the **clauseCatgConfigurations** directory. Files use the **.clauseCatgConfiguration** file extension.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### usageType

- **Type:** ClmCategoryUsageType (enumeration of type string)
- **Required:** Yes

