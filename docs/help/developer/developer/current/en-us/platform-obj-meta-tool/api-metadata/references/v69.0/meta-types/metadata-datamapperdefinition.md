---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 084bf62ce8364cdc8bd4a37e88c98ddf2e3ee3fbd9c6e12acf2652cca8167d58
title: DataMapperDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datamapperdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datamapperdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 018f080da69283d99dcd0105ea271f4352b8c7e1eeb21e11caccde399341eddf
products:
  - Salesforce Platform
---

# DataMapperDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### batchSize

- **Type:** double
- **Required:** No

### cleanResponseCacheType

- **Type:** CleanResponseCacheType
- **Required:** No

### dataMapperDefinitionItem

- **Type:** [DataMapperDefinitionItem[]](#datamapperdefinitionitem-type)
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### expectedInputJson

- **Type:** string
- **Required:** No

### expectedInputOtherData

- **Type:** string
- **Required:** No

### expectedInputXml

- **Type:** string
- **Required:** No

### expectedOutputJson

- **Type:** string
- **Required:** No

### expectedOutputOtherData

- **Type:** string
- **Required:** No

### expectedOutputXml

- **Type:** string
- **Required:** No

### globalKey

- **Type:** string
- **Required:** No

### inputParsingClassName

- **Type:** string
- **Required:** No

### inputType

- **Type:** DataMapperInputType (enumeration of type string)
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isAssignmentRulesUsed

- **Type:** boolean
- **Required:** No

### isDeletedOnSuccess

- **Type:** boolean
- **Required:** No

### isErrorIgnored

- **Type:** boolean
- **Required:** No

### isFldLevelSecurityEnabled

- **Type:** boolean
- **Required:** No

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### isNullInpIncludedInOput

- **Type:** boolean
- **Required:** No

### isProcessSuperBulk

- **Type:** boolean
- **Required:** No

### isRollbackOnError

- **Type:** boolean
- **Required:** No

### isSourceObjectDefault

- **Type:** boolean
- **Required:** No

### isXmlDeclarationRemoved

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### outputParsingClassName

- **Type:** string
- **Required:** No

### outputType

- **Type:** DataMapperOutputType (enumeration of type string)
- **Required:** No

### overrideKey

- **Type:** string
- **Required:** No

### preprocessorClassName

- **Type:** string
- **Required:** No

### previewJsonData

- **Type:** string
- **Required:** No

### previewOtherData

- **Type:** string
- **Required:** No

### previewSourceObjectData

- **Type:** string
- **Required:** No

### previewXmlData

- **Type:** string
- **Required:** No

### references

- **Type:** string
- **Required:** No

### requiredPermission

- **Type:** string
- **Required:** No

### responseCacheTtlMinutes

- **Type:** double
- **Required:** No

### sourceObject

- **Type:** string
- **Required:** No

### synchronousProcessThreshold

- **Type:** double
- **Required:** No

### targetOutputDocIdentifier

- **Type:** string
- **Required:** No

### targetOutputFileName

- **Type:** string
- **Required:** No

### type

- **Type:** DataMapperType (enumeration of type string)
- **Required:** Yes

### xmlOutputTagsOrder

- **Type:** string
- **Required:** No

## DataMapperDefinitionItem Type

### Fields

#### dataMapperDefinitionName

- **Type:** string
- **Required:** No

#### dataMapperDefItemName

- **Type:** string
- **Required:** Yes

#### defaultValue

- **Type:** string
- **Required:** No

#### filterDataType

- **Type:** DMItemFilterDataType (enumeration of type string)
- **Required:** No

#### filterGroup

- **Type:** double
- **Required:** No

#### filterOperator

- **Type:** DMItemFilterOperator (enumeration of type string)
- **Required:** No

#### filterValue

- **Type:** string
- **Required:** No

#### formulaConverted

- **Type:** string
- **Required:** No

#### formulaExpression

- **Type:** string
- **Required:** No

#### formulaResultPath

- **Type:** string
- **Required:** No

#### formulaSequence

- **Type:** double
- **Required:** No

#### globalKey

- **Type:** string
- **Required:** No

#### inputField

- **Type:** string
- **Required:** No

#### inputObject

- **Type:** string
- **Required:** No

#### inputObjectQuerySequence

- **Type:** double
- **Required:** No

#### isDisabled

- **Type:** boolean
- **Required:** No

#### isRequiredForUpsert

- **Type:** boolean
- **Required:** No

#### isUpsertKey

- **Type:** boolean
- **Required:** No

#### linkedField

- **Type:** string
- **Required:** No

#### linkedObjectSequence

- **Type:** double
- **Required:** No

#### lookupByField

- **Type:** string
- **Required:** No

#### lookupObject

- **Type:** string
- **Required:** No

#### lookupReturnedField

- **Type:** string
- **Required:** No

#### outputCreationSequence

- **Type:** double
- **Required:** No

#### outputField

- **Type:** string
- **Required:** No

#### outputFieldDataType

- **Type:** string
- **Required:** No

#### outputObject

- **Type:** string
- **Required:** No

#### valueMapping

- **Type:** string
- **Required:** No

