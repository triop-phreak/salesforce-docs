---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f4953fccbf9b5e071d308f83db3c51c49b7387ac79c9cbdc2c8fe6e636bc4cc
title: AgenticCtxtDecorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-agenticctxtdecordefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-agenticctxtdecordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4758ec3db2f680dd50685ee5966bd3a427d95c17007d27a577adcd686d39928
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

