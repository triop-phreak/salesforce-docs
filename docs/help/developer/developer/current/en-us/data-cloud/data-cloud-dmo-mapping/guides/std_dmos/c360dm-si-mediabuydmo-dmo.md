---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff25c6702cb80321fd9693b8cdce6d57d1e6bb7499b7264be050fad8d2def7a6
title: Media Buy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-mediabuydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-mediabuydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47c36dd92ecbee82e11f865a8b23c1a3bf1899ec18a2cb8b50a55e82939306d4
products:
  - Data 360
---
# Media Buy DMO

## Object Properties

**Object API Name:** `ssot__MediaBuy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdSiteId](#adsiteid)
- [BudgetAmount](#budgetamount)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DailyBudgetAmount](#dailybudgetamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [FrequencyCapNumber](#frequencycapnumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MarketingChannelId](#marketingchannelid)
- [MediaBuyCategory](#mediabuycategory)
- [MediaBuyCostModel](#mediabuycostmodel)
- [MediaBuyDayPart](#mediabuydaypart)
- [MediaBuyFormat](#mediabuyformat)
- [MediaBuyPackageId](#mediabuypackageid)
- [MediaBuyStatus](#mediabuystatus)
- [MediaBuyType](#mediabuytype)
- [Name](#name)
- [PositionNumber](#positionnumber)
- [ProductId](#productid)
- [SectionName](#sectionname)
- [SizeNumber](#sizenumber)
- [StartDate](#startdate)

### AdSiteId

- **Field API Name:** `ssot__AdSiteId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. MediaBuys is the relationship name and Ad Site is the referenced object. Maximum size is 15 characters.

### BudgetAmount

- **Field API Name:** `ssot__BudgetAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total budget allocated for the media buy.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Campaign record. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** A system of money in general use in a particular country.

### DailyBudgetAmount

- **Field API Name:** `ssot__DailyBudgetAmount__c`
- **Data Type:** DOUBLE
- **Description:** The daily budget allocation for the media buy.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the media buying period.

### FrequencyCapNumber

- **Field API Name:** `ssot__FrequencyCapNumber__c`
- **Data Type:** DOUBLE
- **Description:** Limits the number of times your Display or Video ads appear to the same person.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MediaBuy record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MarketingChannelId

- **Field API Name:** `ssot__MarketingChannelId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. MediaBuys is the relationship name and Marketing Channel is the referenced object. Maximum size is 15 characters.

### MediaBuyCategory

- **Field API Name:** `ssot__MediaBuyCategory__c`
- **Data Type:** TEXT
- **Description:** Media Buy Category.

### MediaBuyCostModel

- **Field API Name:** `ssot__MediaBuyCostModel__c`
- **Data Type:** TEXT
- **Description:** Media Buy Cost Model.

### MediaBuyDayPart

- **Field API Name:** `ssot__MediaBuyDayPart__c`
- **Data Type:** TEXT
- **Description:** Media Buy Day Part.

### MediaBuyFormat

- **Field API Name:** `ssot__MediaBuyFormat__c`
- **Data Type:** TEXT
- **Description:** The format of the media purchase, such as digital, print, or broadcast.

### MediaBuyPackageId

- **Field API Name:** `ssot__MediaBuyPackageId__c`
- **Data Type:** TEXT
- **Description:** The bundled media buy package.

### MediaBuyStatus

- **Field API Name:** `ssot__MediaBuyStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the media buy. Maximum size is 15 characters.

### MediaBuyType

- **Field API Name:** `ssot__MediaBuyType__c`
- **Data Type:** TEXT
- **Description:** The type of media buy. Maximum size is 15 characters.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the media buy.

### PositionNumber

- **Field API Name:** `ssot__PositionNumber__c`
- **Data Type:** TEXT
- **Description:** The specific position or media buy of an ad within the media property.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Product record. Maximum size is 15 characters.

### SectionName

- **Field API Name:** `ssot__SectionName__c`
- **Data Type:** TEXT
- **Description:** The section of a website or media channel where the ad is displayed.

### SizeNumber

- **Field API Name:** `ssot__SizeNumber__c`
- **Data Type:** TEXT
- **Description:** Specific dimensions of an ad part of media buy.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the media buying period.
