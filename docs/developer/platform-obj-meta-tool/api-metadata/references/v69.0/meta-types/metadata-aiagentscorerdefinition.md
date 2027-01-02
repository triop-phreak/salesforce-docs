---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 345fb8994c449f7f43b8d891d2bbf46e5781dcaee22072eef5b77e1e45afba3d
title: AiAgentScorerDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiagentscorerdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiagentscorerdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ed084fc6ac9e8acafd1cb9da9e26a6a43e5e21374d062f940ccd7e630d87b62
products:
  - Salesforce Platform
---

# AiAgentScorerDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### dataType

- **Type:** string
- **Required:** Yes

### inputScope

- **Type:** string
- **Required:** Yes

### lightningType

- **Type:** string
- **Required:** No

### scorerType

- **Type:** string
- **Required:** No

### scorerVersion

- **Type:** [AiAgentScorerVersion[]](#aiagentscorerversion-type)
- **Required:** No

### semanticType

- **Type:** string
- **Required:** No

## AiAgentScorerAssociation Type

### Fields

#### agentApiName

- **Type:** string
- **Required:** Yes

#### inputScope

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### samplingRate

- **Type:** double
- **Required:** No

## AiAgentScorerEngine Type

### Fields

#### engineRef

- **Type:** string
- **Required:** No

#### engineType

- **Type:** string
- **Required:** Yes

#### engineValue

- **Type:** string
- **Required:** No

## AiAgentScorerOutputEnumValue Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### isFallback

- **Type:** boolean
- **Required:** No

#### isSystemFallback

- **Type:** boolean
- **Required:** No

#### outcomeType

- **Type:** string
- **Required:** No

#### value

- **Type:** string
- **Required:** Yes

## AiAgentScorerSpecification Type

### Fields

#### valueSpecification

- **Type:** [AiAgentScorerValueSpecification](#aiagentscorervaluespecification-type)
- **Required:** No

## AiAgentScorerValueSpecification Type

### Fields

#### max

- **Type:** double
- **Required:** Yes

#### min

- **Type:** double
- **Required:** Yes

#### step

- **Type:** double
- **Required:** Yes

#### threshold

- **Type:** double
- **Required:** No

## AiAgentScorerVersion Type

### Fields

#### agentAssociation

- **Type:** [AiAgentScorerAssociation[]](#aiagentscorerassociation-type)
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### engine

- **Type:** [AiAgentScorerEngine](#aiagentscorerengine-type)
- **Required:** Yes

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### outputEnumValue

- **Type:** [AiAgentScorerOutputEnumValue[]](#aiagentscoreroutputenumvalue-type)
- **Required:** No

#### specification

- **Type:** [AiAgentScorerSpecification](#aiagentscorerspecification-type)
- **Required:** No

#### status

- **Type:** string
- **Required:** Yes

#### versionNumber

- **Type:** int
- **Required:** Yes

