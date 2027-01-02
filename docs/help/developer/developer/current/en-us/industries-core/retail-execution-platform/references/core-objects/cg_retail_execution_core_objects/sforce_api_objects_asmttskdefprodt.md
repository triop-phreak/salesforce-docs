---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a06f3b3c71c0e6c80f201dcdd23aec77c516d14b740ea8b86bfa3c1d3a0ed21
title: AsmtTskDefProdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_asmttskdefprodt.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdefprodt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67d8d5e8c49511c68cef198303272fb6790635207bbaf6dc704ce258654b489b
products:
  - Consumer Goods
---
# AsmtTskDefProdt

Each row shows the relationship between a product and an assessment task definition. It ensures relevant task definitions are assigned and only meaningful data is collected for each product.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment task definition related to the product.

This is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTaskDefinition

### IsExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product is applicable for the assessment task definition.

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

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product to use for the assessment task definition.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AsmtTskDefProdtHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
