---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7fba20a2199d2a73576bc08ec58fabab9807513b3e2d5722f413ed670194be
title: RecLifecyclCompanCpblDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-reclifecyclcompancpbldef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-reclifecyclcompancpbldef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eab452a7049ffe274ea357b593b40b6d971006c2d6eef2e7c9c2653498a4fd4
products:
  - Salesforce Platform
---
# RecLifecyclCompanCpblDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### capabilityInstanceName

- **Type:** string
- **Required:** Yes

### capabilityKey

- **Type:** string
- **Required:** Yes

### configOverride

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

### recordCompanionDef

- **Type:** string
- **Required:** Yes

