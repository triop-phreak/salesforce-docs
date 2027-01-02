---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ccc1de7cc31dd1c99347e36d83ae77ede5efd470c6c9c85a058d7a845539a3c
title: AsmtTskDefActionableList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_asmttskdefactionablelist.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdefactionablelist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecb8ea5926352f707079535ca1cb3df374abd809a638c4b7ffbe744418f545fb
products:
  - Consumer Goods
---
# AsmtTskDefActionableList

Assessment Task Definition Actionable List links an Assessment Task Definition to specific Actionable Lists. This mapping enables users to efficiently plan and deploy standardized assessment tasks across multiple store locations simultaneously.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The actionable list to which the assessment task definition is assigned.

This is a relationship field.

**Relationship Name:** ActionableList

**Relationship Type:** Lookup

**Refers To:** ActionableList

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment task definition related to the actionable list.

This is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTaskDefinition

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AsmtTskDefActionableListHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
