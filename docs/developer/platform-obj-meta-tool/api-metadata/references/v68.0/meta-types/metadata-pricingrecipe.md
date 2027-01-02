---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc41edf9d2fcaa922bd6a29cb578d3eb2e76ac7e9591497207dc475ac9453789
title: PricingRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-pricingrecipe.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pricingrecipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b28f1c5493fb50f6359bc1d24d5bc352693a9f88e67760353dad5e1812d49ef2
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

## ExpsSetProcessType Type

Process type of an expression set. The values you can use depend on the industry solution and the permission sets in the org.

## ExpsSetType Type

Type of an expression set definition.

## ExpsSetUsageSubtype Type

Usage subtype of an expression set definition.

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

