---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f67e6dd5676f739f945453c25bda1e826531d98cd4a0c60fbec47215e1be7f7d
title: ForecastingSourceDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingsourcedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsourcedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef42e3a10e4e2d6b939b71533ff65a6d34fecc9edda7a81be7515b3602e9a394
products:
  - Salesforce Platform
---
# ForecastingSourceDefinition

Represents the object, measure, date type, and hierarchy that a forecast uses to project sales.

**note:** The information in this topic applies only to forecast types created in Summer ’21 and later.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CategoryField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Name of the forecast category that is associated with the forecast type.
- **Possible values:**
  - **Opportunity.ForecastCategoryName** — Opportunity.ForecastCategoryName

### DateField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Field that is used for the forecast type’s date type. For example, the CloseDate field on Opportunity is used for opportunity close date-based forecast types.
- **Possible values:**
  - **Opportunity.CloseDate** — Opportunity.CloseDate
  - **OpportunityLineItem.ServiceDate** — OpportunityLineItem.ServiceDate
  - **OpportunityLineItemSchedule.ScheduleDate** — OpportunityLineItemSchedule.ScheduleDate

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name of the forecasting source definition.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FamilyField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Use this field to group forecasts by product family.
- **Possible values:**
  - **Product2.Family** — Product2.Family

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Language of the forecasting source definition. For example, English.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Controlling label for this forecasting source definition.

### MeasureField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Field that is used for the forecast type’s measure. For example, the Amount field on Opportunity is associated with revenue-based forecast types.

Possible values are*: *Where `Custom` represents the name of the custom field that a forecast type’s measure is based on. Example: Use `Megawatts__c` to forecast energy consumption.
- **Possible values:**
  - **Opportunity.Amount** — Opportunity.Amount
  - **Opportunity.Custom** — Opportunity.Custom
  - **Opportunity.TotalOpportunityQuantity** — Opportunity.TotalOpportunityQuantity
  - **OpportunityLineItem.Custom** — OpportunityLineItem.Custom
  - **OpportunityLineItem.Quantity** — OpportunityLineItem.Quantity
  - **OpportunityLineItem.TotalPrice** — OpportunityLineItem.TotalPrice
  - **OpportunityLineItemSchedule.Custom** — OpportunityLineItemSchedule.Custom
  - **OpportunityLineItemSchedule.Quantity** — OpportunityLineItemSchedule.Quantity
  - **OpportunityLineItemSchedule.Revenue** — OpportunityLineItemSchedule.Revenue
  - **OpportunitySplit.Custom** — OpportunitySplit.Custom
  - **OpportunitySplit.SplitAmount** — OpportunitySplit.SplitAmount

### SourceObject

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Object associated with this forecasting source definition.
- **Possible values:**
  - **Opportunity** — Opportunity
  - **OpportunityLineItem** — OpportunityLineItem
  - **OpportunityLineItemSchedule** — OpportunityLineItemSchedule
  - **OpportunitySplit** — OpportunitySplit
  - **Product2** — Product2

### Territory2Field

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** For a territory-based forecast type, indicates the field that is used for territory information.

For user role-based forecast types, this value is `null`.
- **Possible values:**
  - **Opportunity.Territory2Id** — Opportunity.Territory2Id

### UserField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies who owns the forecast.
- **Possible values:**
  - **Opportunity.OwnerId** — Opportunity.OwnerId
  - **OpportunitySplit.SplitOwnerId** — OpportunitySplit.SplitOwnerId

## Usage

Use ForecastingSourceDefinition to define a forecast type’s structure. A forecasting source definition is joined via `ForecastingTypeSource` to `ForecastingType`.

In this example, a user role-based forecast type called Custom Amount Forecast is based on the Amount and Close Date fields on opportunities.

```
ForecastingType type = new  sforce.SObject("ForecastingType");
type.DeveloperName = "Custom_Amount_Forecast";
type.MasterLabel = "Custom Amount Forecast";
type.IsAmount = true;
type.IsQuantity = false;
type.RoleType = "R";
type.DateType = "OpportunityCloseDate";
String typeId = insert(type);

ForecastingSourceDefinition sourceDefinition = new sforce.SObject("ForecastingSourceDefinition")
sourceDefinition.DeveloperName = "Custom Amount Source";
sourceDefinition.MasterLabel = "Custom_Amount_Source";
sourceDefinition.SourceObject = "Opportunity";
sourceDefinition.MeasureField = "Opportunity.Amount";
sourceDefinition.DateField = "Opportunity.CloseDate";
sourceDefinition.UserField = "Opportunity.OwnerId";
sourceDefinition.CategoryField = "Opportunity.ForecastCategoryName";
String sourceDefinitionId = insert(sourceDefinition);

ForecastingTypeSource typeSource = new sforce.SObject("ForecastingTypeSource");
typeSource.MasterLabel = "Custom Amount Type Source";
typeSource.DeveloperName = "Custom_Amount_Type_Source";
typeSource.ForecastingTypeId = typeId;
typeSource.ForecastingSourceDefinitionId = sourceDefinitionId;
typeSource.SourceGroup = 1;
insert(typeSource);
```

