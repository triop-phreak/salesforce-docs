---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 705c62d1a91aa92cb50a0ce6d34b711cfa51da1bf8704d26bd0cb18b11240dd5
title: Party Philanthropic Milestone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyphilanthropicmilestonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyphilanthropicmilestonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23ea7cf41f51875762d72d1f5fa4acb0be30ab40a9f2ca97972797beed0978a9
products:
  - Data 360
---
# Party Philanthropic Milestone DMO

## Object Properties

**Object API Name:** `ssot__PartyPhilanthropicMilestone__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ResponsiblePersonId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssetLiquidationValueAmount](#assetliquidationvalueamount)
- [BusinessOwnershipValueAmount](#businessownershipvalueamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailedSummaryText](#detailedsummarytext)
- [GivingLevel](#givinglevel)
- [GraduationCohort](#graduationcohort)
- [GraduationStatus](#graduationstatus)
- [Id](#id)
- [IncomeAmount](#incomeamount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_ResponsiblePersonId](#kq_responsiblepersonid)
- [LastAssessmentDate](#lastassessmentdate)
- [MilestoneDate](#milestonedate)
- [Name](#name)
- [OtherAssetsValueAmount](#otherassetsvalueamount)
- [OtherNonprofitGiftAmount](#othernonprofitgiftamount)
- [OtherNonprofitGiftCount](#othernonprofitgiftcount)
- [OverallRating](#overallrating)
- [PartyPhilanthropicAssessmentsCount](#partyphilanthropicassessmentscount)
- [PartyPhilanthropicIndicatorsCount](#partyphilanthropicindicatorscount)
- [PartyPhilanthropicOccurrencesCount](#partyphilanthropicoccurrencescount)
- [RealEstateValueAmount](#realestatevalueamount)
- [ResponsiblePersonId](#responsiblepersonid)
- [RetirementSavingsAmount](#retirementsavingsamount)
- [ShortSummaryText](#shortsummarytext)
- [StockValueAmount](#stockvalueamount)
- [StrengthsAndOpportunitiesDescription](#strengthsandopportunitiesdescription)
- [WeaknessesAndDrawbacksDescription](#weaknessesanddrawbacksdescription)
- [WealthAmount](#wealthamount)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the milestone.

### AssetLiquidationValueAmount

- **Field API Name:** `ssot__AssetLiquidationValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of the entity's assets that can be liquidated within 90 days.

### BusinessOwnershipValueAmount

- **Field API Name:** `ssot__BusinessOwnershipValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of the entity's private businesses.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the milestone.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailedSummaryText

- **Field API Name:** `ssot__DetailedSummaryText__c`
- **Data Type:** TEXT
- **Description:** A detailed summary of the milestone.

### GivingLevel

- **Field API Name:** `ssot__GivingLevel__c`
- **Data Type:** TEXT
- **Description:** The entity's giving level.

### GraduationCohort

- **Field API Name:** `ssot__GraduationCohort__c`
- **Data Type:** TEXT
- **Description:** The person's graduation cohort.

### GraduationStatus

- **Field API Name:** `ssot__GraduationStatus__c`
- **Data Type:** TEXT
- **Description:** The person's graduation status.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyPhilanthropicMilestone record. Maximum size is 15 characters.

### IncomeAmount

- **Field API Name:** `ssot__IncomeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The annual income amount of the entity.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ResponsiblePersonId

- **Field API Name:** `KQ_ResponsiblePersonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResponsiblePersonId

### LastAssessmentDate

- **Field API Name:** `ssot__LastAssessmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the last assessment used to create the milestone.

### MilestoneDate

- **Field API Name:** `ssot__MilestoneDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the milestone.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the party philanthropic milestone.

### OtherAssetsValueAmount

- **Field API Name:** `ssot__OtherAssetsValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of the entity's assets not covered by other measures of net worth.

### OtherNonprofitGiftAmount

- **Field API Name:** `ssot__OtherNonprofitGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The monetary value of donations the entity has given to other nonprofits.

### OtherNonprofitGiftCount

- **Field API Name:** `ssot__OtherNonprofitGiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of donations the entity has given to other nonprofits.

### OverallRating

- **Field API Name:** `ssot__OverallRating__c`
- **Data Type:** TEXT
- **Description:** The overall rating of the milestone.

### PartyPhilanthropicAssessmentsCount

- **Field API Name:** `ssot__PartyPhilanthropicAssessmentsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of party philanthropic assessments within the milestone period.

### PartyPhilanthropicIndicatorsCount

- **Field API Name:** `ssot__PartyPhilanthropicIndicatorsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of party philanthropic indicators within the milestone period.

### PartyPhilanthropicOccurrencesCount

- **Field API Name:** `ssot__PartyPhilanthropicOccurrencesCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of party philanthropic occurrences within the milestone period.

### RealEstateValueAmount

- **Field API Name:** `ssot__RealEstateValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of the entity's real estate.

### ResponsiblePersonId

- **Field API Name:** `ssot__ResponsiblePersonId__c`
- **Data Type:** TEXT
- **Description:** The user of the relationship officer assigned to the assessed entity at the time of generation.

### RetirementSavingsAmount

- **Field API Name:** `ssot__RetirementSavingsAmount__c`
- **Data Type:** DOUBLE
- **Description:** The entity's retirement savings amount.

### ShortSummaryText

- **Field API Name:** `ssot__ShortSummaryText__c`
- **Data Type:** TEXT
- **Description:** A brief summary of the milestone.

### StockValueAmount

- **Field API Name:** `ssot__StockValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of the entity's public stock.

### StrengthsAndOpportunitiesDescription

- **Field API Name:** `ssot__StrengthsAndOpportunitiesDescription__c`
- **Data Type:** TEXT
- **Description:** The strengths and opportunities identified in the milestone.

### WeaknessesAndDrawbacksDescription

- **Field API Name:** `ssot__WeaknessesAndDrawbacksDescription__c`
- **Data Type:** TEXT
- **Description:** The weaknesses and drawbacks identified in the milestone.

### WealthAmount

- **Field API Name:** `ssot__WealthAmount__c`
- **Data Type:** DOUBLE
- **Description:** The entity's total amount of wealth for the milestone.
