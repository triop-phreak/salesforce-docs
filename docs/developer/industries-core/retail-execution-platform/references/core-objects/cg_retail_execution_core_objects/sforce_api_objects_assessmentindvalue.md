---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1b29105027ddd78b3ab0029d9e8254eaae17875d432edf09c5339f748bdf757
title: AssessmentIndValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmentindvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmentindvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2031888f7c2abba5718816a4fb81a41f8fbaca0e183a8196dfa1ded06dc8863f
products:
  - Consumer Goods
---
# AssessmentIndValue

Stores the list of target or captured values which are defined as part of assessment indicator definition for a single and multi select question.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentIndDefinedValueId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Id of the associated assessment indicator definition value.

This is a relationship field.

**Relationship Name:** AssessmentIndDefinedValue

**Relationship Type:** Lookup

**Refers To:** AssessmentIndDefinedValue

### AssessmentValueCategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the category of the value.

Possible values are:

-   `Condition`
-   `ConditionAndScore`
-   `Score`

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

**Description:** Name of the assessment indicator definition value record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the owner of this record.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### SourceObjectId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The associated assessment indicator definition.

This is a polymorphic relationship field.

**Relationship Name:** SourceObject

**Relationship Type:** Lookup

**Refers To:** AssessmentTaskIndDefinition, RetailStoreKpi, RetailVisitKpi

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentIndValueHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssessmentIndValueOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssessmentIndValueShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
