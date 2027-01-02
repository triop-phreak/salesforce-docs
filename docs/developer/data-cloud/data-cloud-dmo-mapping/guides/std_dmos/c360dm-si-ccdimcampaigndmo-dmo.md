---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75cc25a832852acacc0a54048bb850a566312356bb842a7128ada09eda650b25
title: Cc Dim Campaign DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimcampaigndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcampaigndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed438c0da2e02666e79bdeeeef7fe5445726f1e637bf4f0701421794dd0015d5
products:
  - Data 360
---
# Cc Dim Campaign DMO

This DMO describes various marketing campaigns.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimCampaign_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsContinuous](#iscontinuous)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [NaturalCampaignId](#naturalcampaignid)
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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of the campaign.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a campaign.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsContinuous

- **Field API Name:** `IsContinuous__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the campaign is continuous.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the campaign record was last updated.

### NaturalCampaignId

- **Field API Name:** `NaturalCampaignId__c`
- **Data Type:** TEXT
- **Description:** Natural key of the campaign, representing the id of the campaign in the source system.

### ValidFrom

- **Field API Name:** `ValidFrom__c`
- **Data Type:** DATETIME
- **Description:** Start date and time when the campaign is valid.

### ValidTo

- **Field API Name:** `ValidTo__c`
- **Data Type:** DATETIME
- **Description:** End date and time when the campaign is valid.
