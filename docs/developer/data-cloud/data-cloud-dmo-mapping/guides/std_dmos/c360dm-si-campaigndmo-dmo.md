---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa92450128adc1ebc79b64a75ffbeb57017d539366f8ee8b2ec64a465df9567
title: Campaign DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-campaigndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27feb12d4a25327b03d72dfd03c5d20b1944a155a139bb4fd22763a4789bbc54
products:
  - Data 360
---
# Campaign DMO

## Object Properties

**Object API Name:** `ssot__Campaign__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentCampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [ActualCostAmount](#actualcostamount)
- [AdvertiserId](#advertiserid)
- [AdvertiserName](#advertisername)
- [AgencyName](#agencyname)
- [BudgetCadenceType](#budgetcadencetype)
- [BudgetedCostAmount](#budgetedcostamount)
- [BudgetResourceIdentifier](#budgetresourceidentifier)
- [CampaignBillingMethodDescription](#campaignbillingmethoddescription)
- [CampaignEndDate](#campaignenddate)
- [CampaignGroup](#campaigngroup)
- [CampaignMethod](#campaignmethod)
- [CampaignName](#campaignname)
- [CampaignStartDate](#campaignstartdate)
- [CampaignStatus](#campaignstatus)
- [CampaignType](#campaigntype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DailyBudgetAmount](#dailybudgetamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpectedResponsePercent](#expectedresponsepercent)
- [ExpectedRevenueAmount](#expectedrevenueamount)
- [ExternalKey](#externalkey)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsBudgetShared](#isbudgetshared)
- [KQ_Id](#kq_id)
- [KQ_ParentCampaignId](#kq_parentcampaignid)
- [ModifiedDate](#modifieddate)
- [Name](#name)
- [ParentCampaignId](#parentcampaignid)
- [PrimaryGoalText](#primarygoaltext)
- [ResponseCount](#responsecount)
- [TotalEmailsDeliveredCount](#totalemailsdeliveredcount)
- [TotalFormSubmissionCount](#totalformsubmissioncount)
- [TotalFormViewCount](#totalformviewcount)
- [TotalLandingPageFormSbmsCount](#totallandingpageformsbmscount)
- [TotalLandingPageSbmsCount](#totallandingpagesbmscount)
- [TotalLandingPageViewCount](#totallandingpageviewcount)
- [UniqueEmailOpensCount](#uniqueemailopenscount)
- [UniqueEmailTrackedLinkClickCount](#uniqueemailtrackedlinkclickcount)
- [UniqueMarketingLinkClickCount](#uniquemarketinglinkclickcount)

### ActualCostAmount

- **Field API Name:** `ssot__ActualCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of money spent to run the campaign. Label is Actual Cost in Campaign.

### AdvertiserId

- **Field API Name:** `ssot__AdvertiserId__c`
- **Data Type:** TEXT
- **Description:** An identifier used to specify the advertiser associated with the campaign.

### AdvertiserName

- **Field API Name:** `ssot__AdvertiserName__c`
- **Data Type:** TEXT
- **Description:** The company or individual under whose name the campaign is conducted.

### AgencyName

- **Field API Name:** `ssot__AgencyName__c`
- **Data Type:** TEXT
- **Description:** The agency responsible for the campaign's execution or management.

### BudgetCadenceType

- **Field API Name:** `BudgetCadenceType__c`
- **Data Type:** TEXT
- **Description:** Indicates the budget cadence of the campaign. Values: DAILY, LIFETIME, TOTAL, CUSTOM, INFINITE, MONTHLY.

### BudgetedCostAmount

- **Field API Name:** `ssot__BudgetedCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of money budgeted for the campaign. Label is Budgeted Cost in Campaign.

### BudgetResourceIdentifier

- **Field API Name:** `BudgetResourceIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the budget resource associated with the campaign.

### CampaignBillingMethodDescription

- **Field API Name:** `ssot__CampaignBillingMethodDescription__c`
- **Data Type:** TEXT
- **Description:** Campaign Billing Method.

### CampaignEndDate

- **Field API Name:** `ssot__CampaignEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the campaign end date.

### CampaignGroup

- **Field API Name:** `ssot__CampaignGroup__c`
- **Data Type:** TEXT
- **Description:** Campaign Group.

### CampaignMethod

- **Field API Name:** `ssot__CampaignMethod__c`
- **Data Type:** TEXT
- **Description:** Campaign Method.

### CampaignName

- **Field API Name:** `ssot__CampaignName__c`
- **Data Type:** TEXT
- **Description:** Short name for a Campaign.

### CampaignStartDate

- **Field API Name:** `ssot__CampaignStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the campaign start date.

### CampaignStatus

- **Field API Name:** `ssot__CampaignStatus__c`
- **Data Type:** TEXT
- **Description:** Required. Status of the campaign, for example, Planned, In Progress. Maximum size is 36 characters.

### CampaignType

- **Field API Name:** `ssot__CampaignType__c`
- **Data Type:** TEXT
- **Description:** Required. Type of campaign, for example, Direct Mail or Referral Program. Maximum size is 36 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Created Date

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** A system of money in general use in a particular country.

### DailyBudgetAmount

- **Field API Name:** `DailyBudgetAmount__c`
- **Data Type:** DOUBLE
- **Description:** The campaign's current daily budget amount.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the campaign. Limit: 32 KB. Only the first 255 characters display in reports.

### ExpectedResponsePercent

- **Field API Name:** `ssot__ExpectedResponsePercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage of responses you expect to receive for the campaign.

### ExpectedRevenueAmount

- **Field API Name:** `ssot__ExpectedRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of money you expect to generate from the campaign.

### ExternalKey

- **Field API Name:** `ExternalKey__c`
- **Data Type:** TEXT
- **Description:** External Key

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Campaign record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this campaign is active (true) or not (false). The default value is false. The label is Active.

### IsBudgetShared

- **Field API Name:** `IsBudgetShared__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the campaign's budget is shared with other campaigns.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentCampaignId

- **Field API Name:** `KQ_ParentCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCampaignId

### ModifiedDate

- **Field API Name:** `ModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Modified Date

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the campaign. Limit: is 80 characters.

### ParentCampaignId

- **Field API Name:** `ssot__ParentCampaignId__c`
- **Data Type:** TEXT
- **Description:** A campaign which groups together this campaign and other campaigns.

### PrimaryGoalText

- **Field API Name:** `ssot__PrimaryGoalText__c`
- **Data Type:** TEXT
- **Description:** The most important objective of the campaign.

### ResponseCount

- **Field API Name:** `ssot__ResponseCount__c`
- **Data Type:** DOUBLE
- **Description:** The actual number of responses to the  Campaign.

### TotalEmailsDeliveredCount

- **Field API Name:** `ssot__TotalEmailsDeliveredCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign email messages that reached their intended recipients.

### TotalFormSubmissionCount

- **Field API Name:** `ssot__TotalFormSubmissionCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign audience members who submitted a form anywhere on the campaign site.

### TotalFormViewCount

- **Field API Name:** `ssot__TotalFormViewCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign audience members who viewed a form on the campaign site.

### TotalLandingPageFormSbmsCount

- **Field API Name:** `ssot__TotalLandingPageFormSbmsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign audience members who submitted a form on the campaign site's landing page.

### TotalLandingPageSbmsCount

- **Field API Name:** `ssot__TotalLandingPageSbmsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign audience members who submitted a campaign site's landing page without submitting a form.

### TotalLandingPageViewCount

- **Field API Name:** `ssot__TotalLandingPageViewCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign audience members who viewed the campaign's landing page.

### UniqueEmailOpensCount

- **Field API Name:** `ssot__UniqueEmailOpensCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign emails that were opened at least once. An email that's  opened more than once is counted only once.

### UniqueEmailTrackedLinkClickCount

- **Field API Name:** `ssot__UniqueEmailTrackedLinkClickCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign email links that were used by campaign audience membrers.

### UniqueMarketingLinkClickCount

- **Field API Name:** `ssot__UniqueMarketingLinkClickCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of campaign email marketing links that were used by campaign audience membrers.
