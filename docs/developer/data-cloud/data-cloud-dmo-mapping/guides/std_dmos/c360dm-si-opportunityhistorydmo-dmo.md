---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68e74b88fb45354510cf2c7bde0cd8b1dbc59f00a3e34ce693801ca030513bee
title: Opportunity History DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunityhistorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunityhistorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 426569eeea55197963b5650a5abba5cb4a9fe72d62fb9d36d4afb76b100d97bd
products:
  - Data 360
---
# Opportunity History DMO

## Object Properties

**Object API Name:** `ssot__OpportunityHistory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CloseDate](#closedate)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndEffectiveDate](#endeffectivedate)
- [ExpectedRevenueAmount](#expectedrevenueamount)
- [FirstEffectiveDate](#firsteffectivedate)
- [ForecastCategory](#forecastcategory)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [OpportunityId](#opportunityid)
- [OpportunityStageId](#opportunitystageid)
- [PreviousCloseDate](#previousclosedate)
- [PreviousForecastCategoryName](#previousforecastcategoryname)
- [PreviousOpportunityStageName](#previousopportunitystagename)
- [PreviousTotalSaleAmount](#previoustotalsaleamount)
- [ProbabilityPercent](#probabilitypercent)
- [SystemModstamp](#systemmodstamp)
- [TotalSaleAmount](#totalsaleamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CloseDate

- **Field API Name:** `ssot__CloseDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the opportunity is expected to close.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndEffectiveDate

- **Field API Name:** `ssot__EndEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date when the Opportunity Stage was in effect for this Opportunity.

### ExpectedRevenueAmount

- **Field API Name:** `ssot__ExpectedRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Calculated revenue based on the and fields.

### FirstEffectiveDate

- **Field API Name:** `ssot__FirstEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The first date when the Opportunity Stage was in effect for this Opportunity.

### ForecastCategory

- **Field API Name:** `ssot__ForecastCategory__c`
- **Data Type:** TEXT
- **Description:** The Category that determines the column in which an opportunity is totaled in a forecast. Label is ToForecastCategory.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OpportunityHistory record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The ID of the associated opportunity.

### OpportunityStageId

- **Field API Name:** `ssot__OpportunityStageId__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the current stage of the opportunity, for example, Prospect or Proposal. Maximum size is 36 characters.

### PreviousCloseDate

- **Field API Name:** `ssot__PreviousCloseDate__c`
- **Data Type:** DATETIME
- **Description:** The value in the Opportunity’s Close Date field before the update of the Opportunity.

### PreviousForecastCategoryName

- **Field API Name:** `ssot__PreviousForecastCategoryName__c`
- **Data Type:** TEXT
- **Description:** The Forecast Category before update.

### PreviousOpportunityStageName

- **Field API Name:** `ssot__PreviousOpportunityStageName__c`
- **Data Type:** TEXT
- **Description:** The opportunity stage Name before update.

### PreviousTotalSaleAmount

- **Field API Name:** `ssot__PreviousTotalSaleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value in the Opportunity’s Amount field before the update of the Opportunity.

### ProbabilityPercent

- **Field API Name:** `ssot__ProbabilityPercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage of estimated confidence in closing the Opportunity.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### TotalSaleAmount

- **Field API Name:** `ssot__TotalSaleAmount__c`
- **Data Type:** DOUBLE
- **Description:** Estimated total sale amount.
