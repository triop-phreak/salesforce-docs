---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3d4612a03fb47e29e9e0809874a41f625e372c7c88309b505ac9f88c9f2d0d4
title: Cc Aggr Promotion Activation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrpromotionactivationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrpromotionactivationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0753ff8d3c4f8b03e42cc00d972635aa25f2df73f381cc6ed63aeb17a929e420
products:
  - Data 360
---
# Cc Aggr Promotion Activation DMO

This DMO provides aggregate promotion activation metrics by site, promotion, campaign, and visitor attributes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrPromotionActivation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Cc Dim Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimpromotiondmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Cc Dim Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcampaigndmo-dmo.md) `Id` field.


## Fields

- [ActivationDate](#activationdate)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceClassCode](#deviceclasscode)
- [InternalOrganizationId](#internalorganizationid)
- [IsRegistered](#isregistered)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_SiteId](#kq_siteid)
- [LocaleCode](#localecode)
- [NumberOfActivations](#numberofactivations)
- [NumberOfVisits](#numberofvisits)
- [PromotionId](#promotionid)
- [SiteId](#siteid)

### ActivationDate

- **Field API Name:** `ActivationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of promotion activation.

### CampaignId

- **Field API Name:** `CampaignId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_campaign.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceClassCode

- **Field API Name:** `DeviceClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device classification.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRegistered

- **Field API Name:** `IsRegistered__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the user was registered.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### LocaleCode

- **Field API Name:** `LocaleCode__c`
- **Data Type:** TEXT
- **Description:** Abbreviated locale code.

### NumberOfActivations

- **Field API Name:** `NumberOfActivations__c`
- **Data Type:** DOUBLE
- **Description:** Total number of promotion activations.

### NumberOfVisits

- **Field API Name:** `NumberOfVisits__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits associated with the promotion activation.

### PromotionId

- **Field API Name:** `PromotionId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_promotion.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.
