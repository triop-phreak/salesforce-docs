---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54724d72e8e0f012a98585cd1a70ceaf99662564effb446ca60d930b6aa54ceb
title: AsmtTaskDefTemplateIndDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_asmttaskdeftemplateinddef.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttaskdeftemplateinddef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8193bd850dcfdf9f114ca6967fb47e5320d9f2b70ba74246e65395ec889251cc
products:
  - Consumer Goods
---
# AsmtTaskDefTemplateIndDef

Each row links an assessment task definition template with an assessment indicator definition, ensuring needed quality or safety checks are included for relevant task definitions.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AsmtTskDefTmplId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment task definition template related to the record

This is a relationship field.

**Relationship Name:** AsmtTskDefTmpl

**Relationship Type:** Master-Detail

**Refers To:** AsmtTskDefTmpl

### AssessmentIndDefId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The assessment indicator definition template to the record.

This is a relationship field.

**Relationship Name:** AssessmentIndDef

**Relationship Type:** Lookup

**Refers To:** AssessmentIndicatorDefinition

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the record is active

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

-   **[AsmtTaskDefTemplateIndDefHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
