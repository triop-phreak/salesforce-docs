---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17991427beebff995acbac7c9c0ab13a2bea68a7cee89fd18a1794baa104bfc5
title: AssessmentIndDefinedValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmentinddefinedvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmentinddefinedvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da88a471fddc624bba221d1dc8eaec8582812b3a6f0d8afecf7f24d7d42c744f
products:
  - Consumer Goods
---
# AssessmentIndDefinedValue

Stores the list of acceptable values which are defined as part of assessment indicator definition for a single and multi select question.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentIndicatorDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the associated assessment indicator definition.

This is a relationship field.

**Relationship Name:** AssessmentIndicatorDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentIndicatorDefinition

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the defined value.

### ImageName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the image.

### IsDefault

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the value is a default value.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Name of the record.

### SequenceNumber

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The sequence in which the assessment indicator value is displayed in the UI.

### Value

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Values for the assessment indicator definition.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentIndDefinedValueHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
