---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3ed68c7886f606ad3229d8fc5418430e9e47bd4105f32605c92ecd6877b2b89
title: RuleLibraryDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-rulelibrarydefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-rulelibrarydefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d304178f324b4ee1b0419c493a02cb6cb56d6f635ac0f464e882eaba0916c7db
products:
  - Salesforce Platform
---
# RuleLibraryDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### contextDefinition

- **Type:** string
- **Required:** Yes

### contextRuleStatus

- **Type:** ContextRuleStatus (enumeration of type string)
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### rulesetDefinitions

- **Type:** [RulesetDefinition[]](#rulesetdefinition-type)
- **Required:** No

### usageType

- **Type:** ContextRuleUsageType (enumeration of type string)
- **Required:** Yes

## RuleDefinition Type

### Fields

#### apiName

- **Type:** string
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### endDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date when this component stops being effective. Leave blank for no end date.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### rulePayload

- **Type:** string
- **Required:** Yes

#### ruleStatus

- **Type:** ContextRuleStatus (enumeration of type string)
- **Required:** Yes

#### sequenceNumber

- **Type:** int
- **Required:** No

#### startDate

- **Type:** dateTime
- **Required:** Yes
- **Description:** The date when this component becomes effective.

#### usageSubType

- **Type:** string
- **Required:** No

#### usageType

- **Type:** string
- **Required:** Yes

## RulesetDefinition Type

### Fields

#### apiName

- **Type:** string
- **Required:** Yes

#### endDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date when this component stops being effective. Leave blank for no end date.

#### executionType

- **Type:** ExecutionType (enumeration of type string)
- **Required:** Yes

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### ruleDefinitions

- **Type:** [RuleDefinition[]](#ruledefinition-type)
- **Required:** No

#### startDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date when this component becomes effective.

#### status

- **Type:** ContextRuleStatus (enumeration of type string)
- **Required:** Yes

#### usageType

- **Type:** string
- **Required:** Yes

