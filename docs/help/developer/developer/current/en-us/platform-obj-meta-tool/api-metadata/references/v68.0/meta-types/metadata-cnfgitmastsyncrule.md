---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bebd53813c2dd2b46d6ad3a50a4a07a9c849eb2696e70e29084c4e17447684ad
title: CnfgItmAstSyncRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-cnfgitmastsyncrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitmastsyncrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d01fa111195ec5db77824e645855d4a5c7b9251832b2a826c9bfc711cc25a60
products:
  - Salesforce Platform
---
# CnfgItmAstSyncRule

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### cnfgItmTypeDef

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

