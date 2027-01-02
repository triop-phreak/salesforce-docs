---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61f56bebd3dd17302ba74b56fc18e1cec5cd7da4c94ba826b2220ed14628883c
title: ForecastingFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingfact.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5fc1800205dffeecaf8a9beca7f1b02fb4794e4a9c568a7dad03efca94343db
products:
  - Salesforce Platform
---
# ForecastingFact

This object is read-only and links a ForecastingItem with its opportunities, such as opportunities that share the same owner or forecast category and have a closing date within the period of the forecasting item.

## Version

Introduced in API version 26.0.

Available in API versions 26 and greater.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### ForecastCategoryName

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** A forecast category is the category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can customize the forecast category names.

### ForecastedObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** Contains the Split ID of the forecasted OpportunitySplit object if the forecast data source is opportunity splits or the OpportunityLineItem ID of the forecasted opportunity if the data source is product families. If the data source is product families and the opportunity has no line item, this field is null. If the forecast data source is opportunities, this field is null. Read-only.
- **Relationship name:** ForecastedObject
- **Relationship type:** polymorphic
- **Refers to:** [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), [OpportunitySplit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html)

### ForecastedSubObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Possible values:

- If the forecast data source is OpportunityLineItemSplit, and the opportunity has line items and line item splits, then this field contains the ID of the forecasted OpportunityLineItemSplit object.
- If the forecast data source is OpportunityLineItemSplit, and the opportunity has line items but no line item splits, this field contains the ID of the forecasted OpportunitySplit object.
- If the forecast data source is OpportunityLineItemSchedule, this field contains the OpportunityLineItemSchedule ID of the forecasted opportunity.
- If the forecast data source is OpportunityLineItemSplit and the opportunity has no line item, this field is null.
- If the forecast data source is OpportunityLineItemSchedule and the opportunity has no line item, this field is null. Read-only. This field is a polymorphic relationship field.
- **Relationship name:** ForecastedSubObject
- **Relationship type:** polymorphic
- **Refers to:** [OpportunityLineItemSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitemschedule.html), [OpportunityLineItemSplit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitemsplit.html), [OpportunitySplit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html)

### ForecastingCustomCategoryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ForecastingCustomCategory
- **Relationship type:** relationship
- **Refers to:** [ForecastingCustomCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcustomcategory.html)

### ForecastingItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the ForecastingItem.
- **Relationship name:** ForecastingItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingitem.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The ID of the related ForecastingType.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### OpportunityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The opportunity ID.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### PeriodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Period ID for the forecast.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### TargetValue

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Target value of the forecast amount.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the territory to forecast on.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Use this object to get information about opportunities linked to forecasting items.

**note:** Beginning with API version 30.0, organizations can have more than one forecasting type enabled. The `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingOwnerAdjustment`, `ForecastingItem`, and `ForecastingFact` objects can all have records with different `ForecastingTypeId` values. Use the ForecastingType object to determine the ID for each forecast type and then filter `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingItem`, or `ForecastingFact` records as necessary.

