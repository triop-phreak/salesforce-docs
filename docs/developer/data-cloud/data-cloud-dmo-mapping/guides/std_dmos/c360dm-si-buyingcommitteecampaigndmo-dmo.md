---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6969885fba1282fe606c0494af1bb93b39c947680717f3913f519428762374b0
title: Buying Committee Campaign DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcommitteecampaigndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteecampaigndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e60a239c48ca7e90a07974b32146a1b79f3e366fcf437025f63e2396ea36ad35
products:
  - Data 360
---
# Buying Committee Campaign DMO

Junction entity associating a campaign with a buying committee.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingCommitteeCampaign_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuyingCommitteeId** has a FOREIGNKEY relationship with the [Buying Committee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteedmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AddedViaType](#addedviatype)
- [BuyingCommitteeId](#buyingcommitteeid)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BuyingCommitteeId](#kq_buyingcommitteeid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_Id](#kq_id)

### AddedViaType

- **Field API Name:** `AddedViaType__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the campaign was added by an agent or manually. Possible values are: Agent, Manual.

### BuyingCommitteeId

- **Field API Name:** `BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee associated with this campaign.

### CampaignId

- **Field API Name:** `CampaignId__c`
- **Data Type:** TEXT
- **Description:** Identifies the campaign associated with the buying committee.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BuyingCommitteeId

- **Field API Name:** `KQ_BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuyingCommitteeId

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
