---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90a9ad0641fe7e051ba18773226397d1fef8d028f72339c34700b4aec9fcf1e6
title: OmniDataTransform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-omnidatatransform.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-omnidatatransform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cacf58a9768b6cf9c10e55685311ddebce6cb19eac46883d5e71c7ce151d4729
products:
  - Salesforce Platform
---
# OmniDataTransform

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OmniDataTransform components are stored in the **omniDataTransforms** directory. Files use the **.rpt** file extension.

## Fields

### active

- **Type:** boolean
- **Required:** No

### aiGeneratedDescription

- **Type:** string
- **Required:** No

### assignmentRulesUsed

- **Type:** boolean
- **Required:** No

### deletedOnSuccess

- **Type:** boolean
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### embeddingPayload

- **Type:** string
- **Required:** No

### errorIgnored

- **Type:** boolean
- **Required:** No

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

### fieldLevelSecurityEnabled

- **Type:** boolean
- **Required:** No

### inputParsingClass

- **Type:** string
- **Required:** No

### inputType

- **Type:** OmniDataTransformInputType (enumeration of type string)
- **Required:** No

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### name

- **Type:** string
- **Required:** Yes

### namespace

- **Type:** string
- **Required:** No

### nullInputsIncludedInOutput

- **Type:** boolean
- **Required:** No

### omniDataTransformItem

- **Type:** [OmniDataTransformItem[]](#omnidatatransformitem-type)
- **Required:** No

### outputParsingClass

- **Type:** string
- **Required:** No

### outputType

- **Type:** string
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

### processSuperBulk

- **Type:** boolean
- **Required:** No

### requiredPermission

- **Type:** string
- **Required:** No

### responseCacheTtlMinutes

- **Type:** double
- **Required:** No

### responseCacheType

- **Type:** string
- **Required:** No

### rollbackOnError

- **Type:** boolean
- **Required:** No

### sourceObject

- **Type:** string
- **Required:** No

### sourceObjectDefault

- **Type:** boolean
- **Required:** No

### synchronousProcessThreshold

- **Type:** double
- **Required:** No

### targetOutputDocumentIdentifier

- **Type:** string
- **Required:** No

### targetOutputFileName

- **Type:** string
- **Required:** No

### type

- **Type:** string
- **Required:** Yes

### uniqueName

- **Type:** string
- **Required:** No

### versionNumber

- **Type:** double
- **Required:** No

### xmlDeclarationRemoved

- **Type:** boolean
- **Required:** No

### xmlOutputTagsOrder

- **Type:** string
- **Required:** No

## OmniDataTransformItem Type

### Fields

#### defaultValue

- **Type:** string
- **Required:** No

#### disabled

- **Type:** boolean
- **Required:** No

#### filterDataType

- **Type:** ODTItemFilterDataType (enumeration of type string)
- **Required:** No

#### filterGroup

- **Type:** double
- **Required:** No

#### filterOperator

- **Type:** string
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

#### inputFieldName

- **Type:** string
- **Required:** No

#### inputObjectName

- **Type:** string
- **Required:** No

#### inputObjectQuerySequence

- **Type:** double
- **Required:** No

#### linkedFieldName

- **Type:** string
- **Required:** No

#### linkedObjectSequence

- **Type:** double
- **Required:** No

#### lookupByFieldName

- **Type:** string
- **Required:** No

#### lookupObjectName

- **Type:** string
- **Required:** No

#### lookupReturnedFieldName

- **Type:** string
- **Required:** No

#### migrationAttribute

- **Type:** string
- **Required:** No

#### migrationCategory

- **Type:** string
- **Required:** No

#### migrationGroup

- **Type:** string
- **Required:** No

#### migrationKey

- **Type:** string
- **Required:** No

#### migrationPattern

- **Type:** string
- **Required:** No

#### migrationProcess

- **Type:** string
- **Required:** No

#### migrationType

- **Type:** string
- **Required:** No

#### migrationValue

- **Type:** string
- **Required:** No

#### name

- **Type:** string
- **Required:** Yes

#### omniDataTransformation

- **Type:** string
- **Required:** No

#### omniDataTransformationId

- **Type:** string
- **Required:** No

#### outputCreationSequence

- **Type:** double
- **Required:** No

#### outputFieldFormat

- **Type:** string
- **Required:** No

#### outputFieldName

- **Type:** string
- **Required:** No

#### outputObjectName

- **Type:** string
- **Required:** No

#### requiredForUpsert

- **Type:** boolean
- **Required:** No

#### transformValuesMappings

- **Type:** string
- **Required:** No

#### upsertKey

- **Type:** boolean
- **Required:** No

