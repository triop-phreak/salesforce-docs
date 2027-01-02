---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e15808a47fdd82e420540353f0247f01ba77dbfaf1c06a152783e763ab05dd6
title: AssessmentTaskIndDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assessmenttaskinddefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttaskinddefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f0b06d08d5e0a573747f544daf09d4ceb234c9fce47ae5989c751f30f612a52
products:
  - Consumer Goods
---

# AssessmentTaskIndDefinition

Associate an assessment indicator definition with an assessment task definition.This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AssessmentIndDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment indicator definition that is associated with the assessment task.

This is a relationship field.

**Relationship Name:** AssessmentIndDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentIndicatorDefinition

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment task that is associated with the assessment indicator definition.

This is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTaskDefinition

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Sequence of the assessment task definitions.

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

**Description:** Unique identification of the assessment task indicator definition.
