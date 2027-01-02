---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbc18f250efe4db9dd21664b70f4a5792742df46bcd84fb4150440da9f67631c
title: RecordAggregationDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-recordaggregationdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordaggregationdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04b9d62120cb16d26a8572a6e952d890f517d555513880b162afd97172fc92b0
products:
  - Salesforce Platform
---
# RecordAggregationDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RecordAggregationDefinition components are stored in the **RecordAggregationDefinitions** directory. Files use the **.RecordAggregationDefinition** file extension.

## Fields

### aggregateFromObject

- **Type:** string
- **Required:** Yes

### aggregateToObject

- **Type:** string
- **Required:** Yes

### aggregationType

- **Type:** RecordAggregationDefinitionAggregationType (enumeration of type string)
- **Required:** Yes

### batchProcessingDefinition

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### displayName

- **Type:** string
- **Required:** Yes

### onDemandProcDefinition

- **Type:** string
- **Required:** No

### recordAggregationObject

- **Type:** [RecordAggregationObject[]](#recordaggregationobject-type)
- **Required:** No

### status

- **Type:** RecordAggregationDefinitionStatus (enumeration of type string)
- **Required:** Yes

## RecordAggregationJoinCondition Type

### Fields

#### joinField

- **Type:** string
- **Required:** Yes

#### navigationSequenceNumber

- **Type:** int
- **Required:** Yes

#### relatedJoinField

- **Type:** string
- **Required:** Yes

#### relatedRecordAggregationObject

- **Type:** string
- **Required:** Yes

#### type

- **Type:** RecordAggregationJoinConditionType (enumeration of type string)
- **Required:** Yes

## RecordAggregationObject Type

### Fields

#### associatedObject

- **Type:** string
- **Required:** Yes

#### developerName

- **Type:** string
- **Required:** No
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### filterLogic

- **Type:** string
- **Required:** No

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### recordAggregationJoinCondition

- **Type:** [RecordAggregationJoinCondition[]](#recordaggregationjoincondition-type)
- **Required:** No

#### recordAggregationObjectFilter

- **Type:** [RecordAggregationObjectFilter[]](#recordaggregationobjectfilter-type)
- **Required:** No

## RecordAggregationObjectFilter Type

### Fields

#### associatedObjectField

- **Type:** string
- **Required:** Yes

#### operator

- **Type:** RecordAggregationObjectFilterOperator (enumeration of type string)
- **Required:** Yes

#### sequenceNumber

- **Type:** int
- **Required:** Yes

#### value

- **Type:** string
- **Required:** Yes

