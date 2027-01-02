---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5857f95d86a07e826e7eee290704624a34ea9f1b2e0a7ac7da599f856375929
title: CnfgItmAstSyncRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-cnfgitmastsyncrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitmastsyncrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46a8b78a3898cb3b7a2738ee3608561faa4be756c26b20c4fb51db2bc6019110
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

