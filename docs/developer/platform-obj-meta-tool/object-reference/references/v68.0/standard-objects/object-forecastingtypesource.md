---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8f3dda924cef8abd27e4d718155bf988717338eba8034229e1ee9a22cd51f9d
title: ForecastingTypeSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingtypesource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtypesource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 621145f7f1e34977c3af46e6047d6e9fe67b411f67d25c65a566c41c012038ba
products:
  - Salesforce Platform
---
# ForecastingTypeSource

Maps a forecasting source definition to a forecast type.

**note:** The information in this topic applies only to forecast types created in Summer ’21 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name of the forecasting type source.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### ForecastingSourceDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the forecasting source definition. This field is a relationship field.
- **Relationship name:** ForecastingSourceDefinition
- **Relationship type:** relationship
- **Refers to:** [ForecastingSourceDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsourcedefinition.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the forecast type. Can be linked only to forecast types created in Summer ’21 and later. This field is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Language of the forecasting type source.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Controlling label for this forecasting type source.

### ParentSourceDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** For forecast types not based on the opportunity object and not based on a custom measure, this value represents the parent ForecastingSourceDefinition of the linked ForecastingSourceDefinition. This field is a relationship field.

- Opportunity Product is the parent of Opportunity.
- Opportunity Split is the parent of Opportunity.
- Line Item Schedule is the parent of Opportunity Product.
- **Relationship name:** ParentSourceDefinition
- **Relationship type:** relationship
- **Refers to:** [ForecastingSourceDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsourcedefinition.html)

### RelationField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 51.0
- **Description:** Represents the field linking the source objects of the parent ForecastingSourceDefinition to the child ForecastingSourceDefinition.
- **Possible values:**
  - **OpportunityLineItem.OpportunityId** — OpportunityLineItem.OpportunityId
  - **OpportunityLineItem.Product2Id** — OpportunityLineItem.Product2Id
  - **OpportunityLineItemSchedule.OpportunityLineItemId** — OpportunityLineItemSchedule.OpportunityLineItemId
  - **OpportunitySplit.OpportunityId** — OpportunitySplit.OpportunityId

### SourceGroup

- **Type:** int
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. Represents a grouping of forecasting source definitions.

## Usage

Use this object to define a forecast type’s structure. This junction object links `ForecastingSourceDefinition` to `ForecastingType`.

For an example, see [ForecastingSourceDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsourcedefinition.md).

