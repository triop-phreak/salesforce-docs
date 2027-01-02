---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14bfbafda0f975c48bd15cd1ebc29331ab7c7aca49f8346d3dbab79a845a3f2a
title: Forecasting Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastingitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastingitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a437cec26c28e209230ef251d98a8b14384757dbbfc12fa98ae2bf791e1c716
products:
  - Data 360
---
# Forecasting Item DMO

## Object Properties

**Object API Name:** `ssot__ForecastingItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessPeriodId](#businessperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastAmount](#forecastamount)
- [ForecastAmt](#forecastamt)
- [ForecastingGroupItem](#forecastinggroupitem)
- [ForecastingGroupItemId](#forecastinggroupitemid)
- [ForecastingItemCategory](#forecastingitemcategory)
- [ForecastingTypeId](#forecastingtypeid)
- [ForecastQuantity](#forecastquantity)
- [HasAdjustment](#hasadjustment)
- [HasOwnerAdjustment](#hasowneradjustment)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAmount](#isamount)
- [IsQuantity](#isquantity)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OpportunityForecastCategory](#opportunityforecastcategory)
- [OwnerId](#ownerid)
- [OwnerOnlyAmount](#owneronlyamount)
- [OwnerOnlyAmt](#owneronlyamt)
- [OwnerOnlyQuantity](#owneronlyquantity)
- [ParentForecastingItemId](#parentforecastingitemid)
- [ProductFamily](#productfamily)
- [QuotaAmount](#quotaamount)
- [QuotaAmt](#quotaamt)
- [QuotaQuantity](#quotaquantity)
- [SalesTerritoryId](#salesterritoryid)
- [SystemModstamp](#systemmodstamp)
- [WithoutAdjustmentsAmount](#withoutadjustmentsamount)
- [WithoutAdjustmentsAmt](#withoutadjustmentsamt)
- [WithoutAdjustmentsQuantity](#withoutadjustmentsquantity)
- [WithoutManagerAdjustmentAmount](#withoutmanageradjustmentamount)
- [WithoutManagerAdjustmentAmt](#withoutmanageradjustmentamt)
- [WithoutManagerAdjustmentQuantity](#withoutmanageradjustmentquantity)
- [WithoutOwnerAdjustmentAmount](#withoutowneradjustmentamount)
- [WithoutOwnerAdjustmentAmt](#withoutowneradjustmentamt)
- [WithoutOwnerAdjustmentQuantity](#withoutowneradjustmentquantity)

### BusinessPeriodId

- **Field API Name:** `ssot__BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** Period ID for the forecast. This is a One to One (1:1) relationship field. ForecastingItems is the relationship name and Business Period is the referenced object. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created this forecast item record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Timestamp when this forecast item was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForecastAmount

- **Field API Name:** `ssot__ForecastAmount__c`
- **Data Type:** DOUBLE
- **Description:** The revenue forecast from the forecast manager’s perspective and the sum of the owner’s and subordinates’ and child territories’ opportunities, including all forecast adjustments.

### ForecastAmt

- **Field API Name:** `ssot__ForecastAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the forecast amt. Do not include currency symbols or commas.

### ForecastingGroupItem

- **Field API Name:** `ssot__ForecastingGroupItem__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the forecasting group item.

### ForecastingGroupItemId

- **Field API Name:** `ssot__ForecastingGroupItemId__c`
- **Data Type:** TEXT
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the forecast total belongs to. This field is a relationship field. Available in API version 60.0 and later.

### ForecastingItemCategory

- **Field API Name:** `ssot__ForecastingItemCategory__c`
- **Data Type:** TEXT
- **Description:** This field indicates which type of forecast rollup the forecasting item belongs to. Depending on whether your organization uses individual forecast category rollups or cumulative forecast rollups, you have these possible values for the ForecastingItemCategoryfield.Individual forecast category rollups: - PipelineOnly - Rollup from Pipeline opportunities only. - BestCaseOnly - Rollup from Best Case opportunities only. Adjustable. - MostLikelyOnly - Rollup from Most Likely opportunities only. Adjustable. - CommitOnly - Rollup from Commit opportunities only. Adjustable.   Cumulative forecast rollups: - OpenPipeline - Rollup from Pipeline + Best Case + Most Likely + Commit  opportunities. - BestCaseForecast - Rollup from Best Case + Most Likely + Commit + Closed  opportunities. Adjustable. -MostLikelyForecast - Rollup from Most Likely + Commit + Closed opportunities. Adjustable. - CommitForecast - Rollup from Commit + Closed opportunities. Adjustable.   Either cumulative or individual forecast category rollups: - ClosedOnly - Rollup from Closed opportunities only. The ForecastingItemCategory field differs from the ForecastCategoryName field. - The ForecastCategoryName field represents the forecast category of the underlying opportunities rolling up to forecast amounts. In organizations using cumulative forecast rollups, the ForecastCategoryName field can be null because the cumulative forecast amounts include opportunities from multiple forecast categories. - The new ForecastingItemCategory field represents the type of rollup a forecast amount or adjustment is from. In organizations using individual forecast category columns, it contains the individual forecast rollup categories. In organizations using cumulative forecast rollups, it contains the cumulative rollup categories.

### ForecastingTypeId

- **Field API Name:** `ssot__ForecastingTypeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related ForecastingType.

### ForecastQuantity

- **Field API Name:** `ssot__ForecastQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity forecast from the forecast manager’s perspective and the sum of the owner’s and subordinates’ opportunities, including all forecast adjustments. This field is available in API version 28 and later.

### HasAdjustment

- **Field API Name:** `ssot__HasAdjustment__c`
- **Data Type:** BOOLEAN
- **Description:** A flag that indicates the forecasting item includes a manager adjustment. This flag is true only when the item includes an adjustment and the user performing the query has read access to the adjustment.

### HasOwnerAdjustment

- **Field API Name:** `ssot__HasOwnerAdjustment__c`
- **Data Type:** BOOLEAN
- **Description:** A flag that indicates the forecasting item includes an owner adjustment. This flag is true only when the item includes an adjustment and the user performing the query has read access to the adjustment. Available in API version 33.0 and later.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the ForecastingItem record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAmount

- **Field API Name:** `ssot__IsAmount__c`
- **Data Type:** BOOLEAN
- **Description:** True indicates that the adjustment is made in a revenue amount. If false, then IsQuantity must be true. This field is available in API version 28.0 and later.

### IsQuantity

- **Field API Name:** `ssot__IsQuantity__c`
- **Data Type:** BOOLEAN
- **Description:** True indicates that the adjustment is made in a quantity amount. If false, then IsAmount must be true. This field is available in API version 28.0 and later.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who last modified this forecast item record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Timestamp when this forecast item was last modified.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can add a Most Likely category and can customize the forecast category names in single category rollups. Change the forecast category name only. Changing a forecast category’s API name can have unintended results. Maximum size is 255 characters.

### OpportunityForecastCategory

- **Field API Name:** `ssot__OpportunityForecastCategory__c`
- **Data Type:** TEXT
- **Description:** The forecast category mapped from Opportunity Stage.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the forecast owner.

### OwnerOnlyAmount

- **Field API Name:** `ssot__OwnerOnlyAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of a person’s revenue opportunities, without adjustments.

### OwnerOnlyAmt

- **Field API Name:** `ssot__OwnerOnlyAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the owner only amt. Do not include currency symbols or commas.

### OwnerOnlyQuantity

- **Field API Name:** `ssot__OwnerOnlyQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The sum of a person’s quantity opportunities, without adjustments. This field is available in API version 28.0 and later.

### ParentForecastingItemId

- **Field API Name:** `ssot__ParentForecastingItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductFamily

- **Field API Name:** `ssot__ProductFamily__c`
- **Data Type:** TEXT
- **Description:** The product family of the forecast item. This field is available in API version 29.0 and later. This field is read only.

### QuotaAmount

- **Field API Name:** `ssot__QuotaAmount__c`
- **Data Type:** DOUBLE
- **Description:** The quota amount assigned for this forecasting period.

### QuotaAmt

- **Field API Name:** `ssot__QuotaAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the quota amt. Do not include currency symbols or commas.

### QuotaQuantity

- **Field API Name:** `ssot__QuotaQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quota quantity assigned for this forecasting period.

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The Territory that owns this forecast.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp for the last system update to this forecast item.

### WithoutAdjustmentsAmount

- **Field API Name:** `ssot__WithoutAdjustmentsAmount__c`
- **Data Type:** DOUBLE
- **Description:** The forecast amount before any manual adjustments.

### WithoutAdjustmentsAmt

- **Field API Name:** `ssot__WithoutAdjustmentsAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the without adjustments amt. Do not include currency symbols or commas.

### WithoutAdjustmentsQuantity

- **Field API Name:** `ssot__WithoutAdjustmentsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The sum of a person’s owned quantity opportunities and also their subordinates’ opportunities, without adjustments. Subordinates include everyone reporting up to a person in the forecast hierarchy.

### WithoutManagerAdjustmentAmount

- **Field API Name:** `ssot__WithoutManagerAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The forecast amount including only owner adjustments (excluding manager adjustments which is made above the forecast owner).

### WithoutManagerAdjustmentAmt

- **Field API Name:** `ssot__WithoutManagerAdjustmentAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the without manager adjustment amt. Do not include currency symbols or commas.

### WithoutManagerAdjustmentQuantity

- **Field API Name:** `ssot__WithoutManagerAdjustmentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The forecast number as seen by the forecast owner. This number is the sum of the owner’s quantity opportunities and subordinates’ opportunities, including adjustments made on the subordinates’ forecasts. It doesn’t include adjustments made by forecast managers above the owner in the forecast hierarchy.

### WithoutOwnerAdjustmentAmount

- **Field API Name:** `ssot__WithoutOwnerAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The forecast amount includes subordinate's forecast (includes adjustments) and excludes adjustment made by the forecast owner.

### WithoutOwnerAdjustmentAmt

- **Field API Name:** `ssot__WithoutOwnerAdjustmentAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the without owner adjustment amt. Do not include currency symbols or commas.

### WithoutOwnerAdjustmentQuantity

- **Field API Name:** `ssot__WithoutOwnerAdjustmentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The forecast quantity as seen by the forecast owner without the owner's adjustment. This number is the sum of the subordinate's opportunities, including adjustments made by their manager or by the subordinate themselves, plus the rollup of the owner's own opportunities. It doesn’t include adjustments made by the forecast owner.
