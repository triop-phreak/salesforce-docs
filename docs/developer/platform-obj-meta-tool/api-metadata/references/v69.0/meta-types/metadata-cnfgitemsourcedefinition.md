---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be168d41b8dc1c58e59276cd5253534c5c644f463c579702ca48268eb39ff6c1
title: CnfgItemSourceDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-cnfgitemsourcedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitemsourcedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfbeb58ce602dc56aa7e35879c9d9dcbfd07decf0fd69de8e01190722ad26968
products:
  - Salesforce Platform
---

# CnfgItemSourceDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isCustom

- **Type:** boolean
- **Required:** Yes

### isEnabled

- **Type:** boolean
- **Required:** Yes

### isIcpltCnfgItmAllowed

- **Type:** boolean
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### sourceName

- **Type:** string
- **Required:** Yes

