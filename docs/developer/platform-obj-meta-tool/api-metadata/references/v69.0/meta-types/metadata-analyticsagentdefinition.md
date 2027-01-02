---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce6b48a70045a1c51b4ef1ff79721c42b5ed9c22b896882431d16e20ac20b8d7
title: AnalyticsAgentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-analyticsagentdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-analyticsagentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ccfdbc41a63d9b3d36670b80103771e62e368eef1c589ff19906c0840c2bdae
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

