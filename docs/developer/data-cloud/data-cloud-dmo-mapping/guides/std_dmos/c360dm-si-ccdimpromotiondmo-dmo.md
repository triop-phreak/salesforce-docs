---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2821968ab9fd54ae5e12aae5ce97621111a19982655b1a7697598ced92ccf2c2
title: Cc Dim Promotion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimpromotiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimpromotiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4560e0c28d675459625ffe80e1acba964ee6a94f448a3d03de02d8bbb141517
products:
  - Data 360
---
# Cc Dim Promotion DMO

This DMO describes various promotions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimPromotion_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayName](#displayname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsContinuous](#iscontinuous)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [NaturalPromotionId](#naturalpromotionid)
- [PromotionClass](#promotionclass)
- [ValidFrom](#validfrom)
- [ValidTo](#validto)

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

### DisplayName

- **Field API Name:** `DisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the promotion.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a promotion.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsContinuous

- **Field API Name:** `IsContinuous__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the promotion is continuous.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the promotion record was last updated.

### NaturalPromotionId

- **Field API Name:** `NaturalPromotionId__c`
- **Data Type:** TEXT
- **Description:** Natural key of the promotion, representing the id of the promotion in the source system.

### PromotionClass

- **Field API Name:** `PromotionClass__c`
- **Data Type:** TEXT
- **Description:** Type or class of the promotion (for example, shipping, order, product).

### ValidFrom

- **Field API Name:** `ValidFrom__c`
- **Data Type:** DATETIME
- **Description:** Start date and time when the promotion is valid.

### ValidTo

- **Field API Name:** `ValidTo__c`
- **Data Type:** DATETIME
- **Description:** End date and time when the promotion is valid.
