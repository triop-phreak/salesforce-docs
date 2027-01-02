---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 358af1ba57ba36b54e972c7043045cd6cd94439e4d49e65387c5ff1ebd5ceb53
title: Opportunity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11111d2eae4212ff5eb063b73bfe70b0fb59cf201550d6d2ac1a22dfa3834552
products:
  - Data 360
---
# Opportunity DMO

## Object Properties

**Object API Name:** `ssot__Opportunity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CustomerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LeadId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **OwnerUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PartnerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **PreviousOpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [AgeInDays](#ageindays)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CloseDate](#closedate)
- [CloseDt](#closedt)
- [CommittedDate](#committeddate)
- [ContractId](#contractid)
- [CreatedDate](#createddate)
- [CurrencyId](#currencyid)
- [CustomerAccountId](#customeraccountid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EstimatedCloseDate](#estimatedclosedate)
- [ExpectedRevenueAmount](#expectedrevenueamount)
- [ExpectedRevenueAmt](#expectedrevenueamt)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FinalizedDate](#finalizeddate)
- [HasOpenActivity](#hasopenactivity)
- [HasOpportunityProduct](#hasopportunityproduct)
- [HasOverdueTask](#hasoverduetask)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsClosed](#isclosed)
- [IsPrivate](#isprivate)
- [IsWon](#iswon)
- [KQ_CustomerAccountId](#kq_customeraccountid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_Id](#kq_id)
- [KQ_LeadId](#kq_leadid)
- [KQ_OwnerUserId](#kq_owneruserid)
- [KQ_PartnerAccountId](#kq_partneraccountid)
- [KQ_PreviousOpportunityId](#kq_previousopportunityid)
- [LastActivityDate](#lastactivitydate)
- [LastActivityInDays](#lastactivityindays)
- [LastModifiedDate](#lastmodifieddate)
- [LastStageChangeDate](#laststagechangedate)
- [LeadId](#leadid)
- [LeadSourceId](#leadsourceid)
- [Name](#name)
- [NextStep](#nextstep)
- [OpportunityForecastCategory](#opportunityforecastcategory)
- [OpportunityForecastCategoryId](#opportunityforecastcategoryid)
- [OpportunityForecastCategoryName](#opportunityforecastcategoryname)
- [OpportunityName](#opportunityname)
- [OpportunityStageId](#opportunitystageid)
- [OpportunityTypeId](#opportunitytypeid)
- [OwnerUserId](#owneruserid)
- [PartnerAccountId](#partneraccountid)
- [PhilanthropicGiftType](#philanthropicgifttype)
- [PreviousOpportunityId](#previousopportunityid)
- [PriceBookId](#pricebookid)
- [Probability](#probability)
- [SalesOpportunityType](#salesopportunitytype)
- [TotalAmount](#totalamount)
- [TotalAmt](#totalamt)
- [TotalProductQuantity](#totalproductquantity)
- [WinProbabilityPercent](#winprobabilitypercent)

### AgeInDays

- **Field API Name:** `AgeInDays__c`
- **Data Type:** DOUBLE
- **Description:** Number of days since the opportunity was created.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The ID of a related Campaign. This field is defined only for those organizations that have the campaign feature Campaigns enabled. The User must have read access rights to the cross-referenced Campaign object to create or update that campaign into this field on the opportunity.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CloseDate

- **Field API Name:** `ssot__CloseDate__c`
- **Data Type:** DATETIME
- **Description:** Required. The Date when the opportunity is expected to close.

### CloseDt

- **Field API Name:** `ssot__CloseDt__c`
- **Data Type:** DATEONLY
- **Description:** Date on which the opportunity is expected to close or was closed.

### CommittedDate

- **Field API Name:** `ssot__CommittedDate__c`
- **Data Type:** DATETIME
- **Description:** When a pledge is received, the Close Date of the proposal is updated to revise the estimated date.

### ContractId

- **Field API Name:** `ssot__ContractId__c`
- **Data Type:** TEXT
- **Description:** The ID of the contract that’s associated with this opportunity.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CurrencyId

- **Field API Name:** `ssot__CurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CustomerAccountId

- **Field API Name:** `ssot__CustomerAccountId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the account associated with this opportunity. This is a relationship field. Maximum size is 36 characters.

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
- **Description:** Text description of the opportunity. Limit: 32, 000 characters.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** An actor or business that serves as a provider for an Engagement Channel Type. For example AT&T, Telia and T-Mobile are Engagement Channels for the telephone call Engagement Channel Type.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstimatedCloseDate

- **Field API Name:** `ssot__EstimatedCloseDate__c`
- **Data Type:** DATETIME
- **Description:** When a proposal is created, an estimated date is entered into Close Date that represents when a pledge is estimated to commit.

### ExpectedRevenueAmount

- **Field API Name:** `ssot__ExpectedRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Read only. Equal to the product of the OpportunityAmount field and the Probability. You can’t directly set this field, but you can indirectly set it by setting the Amount or Probability fields.

### ExpectedRevenueAmt

- **Field API Name:** `ssot__ExpectedRevenueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Expected monetary revenue amount associated with the opportunity.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinalizedDate

- **Field API Name:** `ssot__FinalizedDate__c`
- **Data Type:** DATETIME
- **Description:** When all payments are received or a pledge is written off. No additional transactions or changes are expected.

### HasOpenActivity

- **Field API Name:** `HasOpenActivity__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record has open activity (true) or not (false).

### HasOpportunityProduct

- **Field API Name:** `ssot__HasOpportunityProduct__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record has opportunity product (true) or not (false).

### HasOverdueTask

- **Field API Name:** `ssot__HasOverdueTask__c`
- **Data Type:** BOOLEAN
- **Description:** Whether an opportunity has an overdue task (true) or not (false). Available in API version 35.0 and later.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Opportunity record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsClosed

- **Field API Name:** `ssot__IsClosed__c`
- **Data Type:** TEXT
- **Description:** Directly controlled byStageName. You can query and filter on this field, but you can’t directly set it in a create, upsert, or update request. It can only be set viaStageName. Label isClosed.

### IsPrivate

- **Field API Name:** `ssot__IsPrivate__c`
- **Data Type:** TEXT
- **Description:** Iftrue, only the opportunity owner, users above that role in the hierarchy, and admins can view the opportunity or query it via the API. When you mark opportunities as private, opportunity teams, opportunity splits, and sharing are removed. Label isPrivate. The default value isFalse.

### IsWon

- **Field API Name:** `ssot__IsWon__c`
- **Data Type:** TEXT
- **Description:** Directly controlled byStageName. You can query and filter on this field, but you can’t directly set the value. It can only be set viaStageName. Label isWon.

### KQ_CustomerAccountId

- **Field API Name:** `KQ_CustomerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustomerAccountId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LeadId

- **Field API Name:** `KQ_LeadId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadId

### KQ_OwnerUserId

- **Field API Name:** `KQ_OwnerUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerUserId

### KQ_PartnerAccountId

- **Field API Name:** `KQ_PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartnerAccountId

### KQ_PreviousOpportunityId

- **Field API Name:** `KQ_PreviousOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreviousOpportunityId

### LastActivityDate

- **Field API Name:** `ssot__LastActivityDate__c`
- **Data Type:** DATETIME
- **Description:** Value is one of the following, whichever is the most recent: - Due date of the most recent event logged against the record. - Due date of the most recently closed task associated with the record.

### LastActivityInDays

- **Field API Name:** `LastActivityInDays__c`
- **Data Type:** DOUBLE
- **Description:** Number of days since the last activity was recorded on the opportunity.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LastStageChangeDate

- **Field API Name:** `ssot__LastStageChangeDate__c`
- **Data Type:** DATETIME
- **Description:** The date of the last change made to theStagefield on this opportunity record. This field is available in API version 52.0 and later.

### LeadId

- **Field API Name:** `ssot__LeadId__c`
- **Data Type:** TEXT
- **Description:** A person or company that showed interest in the companys products.

### LeadSourceId

- **Field API Name:** `ssot__LeadSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. A name for this opportunity. Limit: 120 characters.

### NextStep

- **Field API Name:** `ssot__NextStep__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the next step.

### OpportunityForecastCategory

- **Field API Name:** `ssot__OpportunityForecastCategory__c`
- **Data Type:** TEXT
- **Description:** Forecast category assigned to the opportunity, indicating its likelihood of closing.

### OpportunityForecastCategoryId

- **Field API Name:** `ssot__OpportunityForecastCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OpportunityForecastCategoryName

- **Field API Name:** `ssot__OpportunityForecastCategoryName__c`
- **Data Type:** TEXT
- **Description:** A revenue probability category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted, and Closed.

### OpportunityName

- **Field API Name:** `ssot__OpportunityName__c`
- **Data Type:** TEXT
- **Description:** Required. A name for this opportunity. Limit: 120 characters.

### OpportunityStageId

- **Field API Name:** `ssot__OpportunityStageId__c`
- **Data Type:** TEXT
- **Description:** Required. Current stage of this record. The StageName field controls several other fields on an opportunity. Each of the fields can be directly set or implied by changing the StageName field. In addition, the StageName field is a picklist, so it has additional members in the returned describeSObjectResult to indicate how it affects the other fields. To obtain the stage name values in the picklist, query the OpportunityStage object. If the StageName is updated, then the ForecastCategoryName, IsClosed, IsWon, and Probability are automatically updated based on the stage-category mapping. Maximum size is 36 characters.

### OpportunityTypeId

- **Field API Name:** `ssot__OpportunityTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OwnerUserId

- **Field API Name:** `ssot__OwnerUserId__c`
- **Data Type:** TEXT
- **Description:** ID of the User who is assigned to work this opportunity. If you update this field, the previous owner's access becomes Read Only or the access specified in your organization-wide default for opportunities, whichever is greater. This is a One to One (1:1) relationship field. Opportunities is the relationship name and User is the referenced object. Maximum size is 36 characters.

### PartnerAccountId

- **Field API Name:** `ssot__PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the partner account for the partner user who owns this opportunity. Available if Partner Relationship Management is enabled or if digital experiences is enabled and you have partner portal licenses.

### PhilanthropicGiftType

- **Field API Name:** `ssot__PhilanthropicGiftType__c`
- **Data Type:** TEXT
- **Description:** Types of charitable gifts are: Major, In-Kind and Matching.

### PreviousOpportunityId

- **Field API Name:** `ssot__PreviousOpportunityId__c`
- **Data Type:** TEXT
- **Description:** An existing opportunity that's  related to the current opportunity, as its predecessor.

### PriceBookId

- **Field API Name:** `ssot__PriceBookId__c`
- **Data Type:** TEXT
- **Description:** Sets of prices that are tailored to different needs. Using price books, each product can have mutliple different prices.

### Probability

- **Field API Name:** `ssot__Probability__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the probability. Do not include currency symbols or commas.

### SalesOpportunityType

- **Field API Name:** `ssot__SalesOpportunityType__c`
- **Data Type:** TEXT
- **Description:** Provides a way to categorize opportunities, for example New Business and Existing Business, which can facilitate business decision making and optimize processing of opportunities.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Estimated total sale amount. For opportunities with products, the amount is the sum of the related products. Any attempt to update this field, if the record has products, will be ignored. The update call will not be rejected, and other fields will be updated as specified, but the Amount will be unchanged.

### TotalAmt

- **Field API Name:** `ssot__TotalAmt__c`
- **Data Type:** CURRENCY
- **Description:** Total monetary amount associated with the opportunity.

### TotalProductQuantity

- **Field API Name:** `ssot__TotalProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Total of all Quantity field values for all products in the Products related list if the opportunity has products.

### WinProbabilityPercent

- **Field API Name:** `ssot__WinProbabilityPercent__c`
- **Data Type:** DOUBLE
- **Description:** Likelihood that opportunity closes, stated as a percentage.
