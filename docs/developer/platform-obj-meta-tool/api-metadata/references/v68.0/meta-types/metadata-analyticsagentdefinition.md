---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5db4e7f7958acf5f3ed47b3e4680274407ea2176aa915b6762d62369b2b108eb
title: AnalyticsAgentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-analyticsagentdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-analyticsagentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbac0af244e3206e2124dc44aae5b4c39580a55d382834690b1d93fb759de049
products:
  - Salesforce Platform
---
# AnalyticsAgentDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### bot

- **Type:** string
- **Required:** No

### isDiscoveryAgent

- **Type:** boolean
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### llmOverride

- **Type:** string
- **Required:** No

### mode

- **Type:** AnalyticsAgentDefinitionMode (enumeration of type string)
- **Required:** No

### type

- **Type:** AnalyticsAgentDefinitionType (enumeration of type string)
- **Required:** No

