---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b2a7675441a836a61c08539d9898e9f14b8feadc3a8b012c147b90a39bb7c98
title: AgenticCtxtDecorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-agenticctxtdecordefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-agenticctxtdecordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f27b47448db86750f68c0b03164ae45d15bc70de261c8308c6416b2fbc43307f
products:
  - Salesforce Platform
---

# AgenticCtxtDecorDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### agenticContextDecoratorType

- **Type:** AgenticContextDecoratorType (enumeration of type string)
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### greetingMsgPromptTemplate

- **Type:** string
- **Required:** No

### isRecommendationEnabled

- **Type:** boolean
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### recommendationPersnlParm

- **Type:** string
- **Required:** No

### status

- **Type:** AgenticCtxtDecorDefinitionStatus (enumeration of type string)
- **Required:** Yes

