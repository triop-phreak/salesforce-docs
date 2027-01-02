---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6184c6bcf4afa75290f05d413f6afd548bb451154b38ef4a9f4d6ee18b72866f
title: Forecasting Fact DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastingfactdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastingfactdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18acfd4312f14da43a18fe536cb21f4fa1c4519daf49abf0733e1f083d6030a4
products:
  - Data 360
---
# Forecasting Fact DMO

## Object Properties

**Object API Name:** `ssot__ForecastingFact__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessPeriodId](#businessperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastedObject](#forecastedobject)
- [ForecastedObjectId](#forecastedobjectid)
- [ForecastedOpportunityProductId](#forecastedopportunityproductid)
- [ForecastedOpportunitySplitId](#forecastedopportunitysplitid)
- [ForecastedSubObject](#forecastedsubobject)
- [ForecastedSubObjectId](#forecastedsubobjectid)
- [ForecastedSubOpportunitySplitId](#forecastedsubopportunitysplitid)
- [ForecastedSubOppProductSplit](#forecastedsuboppproductsplit)
- [ForecastingGroupItemId](#forecastinggroupitemid)
- [ForecastingItemId](#forecastingitemid)
- [ForecastingTypeId](#forecastingtypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OpportunityForecastCategory](#opportunityforecastcategory)
- [OpportunityId](#opportunityid)
- [OwnerId](#ownerid)
- [ProductFamily](#productfamily)
- [SalesTerritoryId](#salesterritoryid)
- [TargetValueNumber](#targetvaluenumber)

### BusinessPeriodId

- **Field API Name:** `ssot__BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** Period ID for the forecast. This is a One to One (1:1) relationship field. ForecastingFacts is the relationship name and Business Period is the referenced object. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForecastedObject

- **Field API Name:** `ssot__ForecastedObject__c`
- **Data Type:** TEXT
- **Description:** Forecasted Object's Domain Name.

### ForecastedObjectId

- **Field API Name:** `ssot__ForecastedObjectId__c`
- **Data Type:** TEXT
- **Description:** Contains the Split ID of the forecasted OpportunitySplit object if the forecast data source is opportunity splits or the OpportunityLineItem ID of the forecasted opportunity if the data source is product families. If the data source is product families and the opportunity has no line item, this field is null. If the forecast data source is opportunities, this field is null. This field is available in API version 29 and later. This field is read only.

### ForecastedOpportunityProductId

- **Field API Name:** `ssot__ForecastedOpportunityProductId__c`
- **Data Type:** TEXT
- **Description:** Opportunity Line Item (Opportunity Product) used in forecasted fact. Opportunity line item links a Product2 to an Opportunity under a specific Pricebook.

### ForecastedOpportunitySplitId

- **Field API Name:** `ssot__ForecastedOpportunitySplitId__c`
- **Data Type:** TEXT
- **Description:** Opportunity Split used in forecasted fact. OpportunitySplit credits one or more opportunity team members with a portion of the opportunity amount.

### ForecastedSubObject

- **Field API Name:** `ssot__ForecastedSubObject__c`
- **Data Type:** TEXT
- **Description:** Forecasted SubObject's Domain Name.

### ForecastedSubObjectId

- **Field API Name:** `ssot__ForecastedSubObjectId__c`
- **Data Type:** TEXT
- **Description:** Possible values: - If the forecast data source is OpportunityLineItemSplit, and the opportunity has line items and line item splits, then this field contains the ID of the forecasted OpportunityLineItemSplit object. - If the forecast data source is OpportunityLineItemSplit, and the opportunity has line items but no line item splits, this field contains the ID of the forecasted OpportunitySplit object. - If the forecast data source is OpportunityLineItemSchedule, this field contains the OpportunityLineItemSchedule ID of the forecasted opportunity. - If the forecast data source is OpportunityLineItemSplit and the opportunity has no line item, this field is null. - If the forecast data source is OpportunityLineItemSchedule and the opportunity has no line item, this field is null. This field is available in API version 58.0 and later. This field is read only. This field is a polymorphic relationship field.

### ForecastedSubOpportunitySplitId

- **Field API Name:** `ssot__ForecastedSubOpportunitySplitId__c`
- **Data Type:** TEXT
- **Description:** Opportunity Split used in next level of forecasted fact. It credits one or more opportunity team members with a portion of the opportunity amount.

### ForecastedSubOppProductSplit

- **Field API Name:** `ssot__ForecastedSubOppProductSplit__c`
- **Data Type:** TEXT
- **Description:** Opportunity Product Split used in next level of forecasted fact. Itincludes SplitOwner, SplitPercentage, and SplitAmount fields.

### ForecastingGroupItemId

- **Field API Name:** `ssot__ForecastingGroupItemId__c`
- **Data Type:** TEXT
- **Description:** ForecastingGroupItem reference.  Dimension using a picklist other than PF.

### ForecastingItemId

- **Field API Name:** `ssot__ForecastingItemId__c`
- **Data Type:** TEXT
- **Description:** The ID of the ForecastingItem.

### ForecastingTypeId

- **Field API Name:** `ssot__ForecastingTypeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related ForecastingType.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of Forecasting Fact.

### OpportunityForecastCategory

- **Field API Name:** `ssot__OpportunityForecastCategory__c`
- **Data Type:** TEXT
- **Description:** The category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can customize the forecast category names.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The opportunity ID.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the opportunity owner.

### ProductFamily

- **Field API Name:** `ssot__ProductFamily__c`
- **Data Type:** TEXT
- **Description:** The product family grouping when product‑based forecasting is used. Picklist?

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The ID of the territory to forecast on. Maximum size is 15 characters.

### TargetValueNumber

- **Field API Name:** `ssot__TargetValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Target value of the forecast amount.
