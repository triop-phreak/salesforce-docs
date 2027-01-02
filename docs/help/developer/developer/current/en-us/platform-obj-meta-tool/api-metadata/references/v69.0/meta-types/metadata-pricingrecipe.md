---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cfc76271509ac93915a53f3f3ae9a0445d8d3b5896e12b36ea660bcbc6349c5
title: PricingRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-pricingrecipe.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pricingrecipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 097560fed947d2cb00bbe111211db440967ff78019bf9ffdb5fef7bbecfb0f57
products:
  - Salesforce Platform
---
# PricingRecipe

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PricingRecipe components are stored in the **pricingRecipe** directory. Files use the **.pricingRecipe** file extension.

## Fields

### defaultPricingProcedure

- **Type:** [ExpressionSetDefinition](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-expressionsetdefinition.md)
- **Required:** No

### defaultPricingProcedureDeveloperName

- **Type:** string
- **Required:** No

### defaultPricingProcedureId

- **Type:** string
- **Required:** No

### developerName

- **Type:** string
- **Required:** No
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isInternal

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### pricingRecipeTableMapping

- **Type:** [PricingRecipeTableMapping[]](#pricingrecipetablemapping-type)
- **Required:** No

### pricingUsageSubType

- **Type:** string
- **Required:** No

## ExplainabilityMessageTemplateTokenMapping Type

### Fields

#### expressionSetMessageToken

- **Type:** string
- **Required:** Yes

#### resourceReference

- **Type:** string
- **Required:** Yes

## PricingProcedureOutputMap Type

### Fields

#### fieldName

- **Type:** string
- **Required:** No

#### isPricingRecipeActive

- **Type:** boolean
- **Required:** No

#### outputFieldName

- **Type:** string
- **Required:** No

#### outputFieldNameString

- **Type:** string
- **Required:** No

#### outputType

- **Type:** string
- **Required:** No

#### pricingElementType

- **Type:** PricingElementType (enumeration of type string)
- **Required:** No

## PricingRecipeTableMapping Type

### Fields

#### fileBasedDecisionTableName

- **Type:** string
- **Required:** No

#### isInternal

- **Type:** boolean
- **Required:** No

#### lookupTable

- **Type:** [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md)
- **Required:** No

#### lookupTableDeveloperName

- **Type:** string
- **Required:** No

#### pricingComponentType

- **Type:** string
- **Required:** No

#### pricingProcedureOutputMapList

- **Type:** [PricingProcedureOutputMap[]](#pricingprocedureoutputmap-type)
- **Required:** No

#### pricingRecipe

- **Type:** string
- **Required:** Yes

