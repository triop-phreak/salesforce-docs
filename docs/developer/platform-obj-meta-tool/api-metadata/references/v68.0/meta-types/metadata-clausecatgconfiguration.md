---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d1316a49af932158d08cafc4ffe01cba9ad143d8ca281f4121ab1b8727f7354
title: ClauseCatgConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-clausecatgconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-clausecatgconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c853fac6e4f8f9c391c8e5bf1ef7278fa8ff10ed4988cc09fec56577279aa922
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

