---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f808588be6f8064521450353241b7172f469f5b4cb6b8db6ff850020d605fafd
title: Buying Committee Role DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcommitteeroledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteeroledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b164f8bacf8ed5809cd48856bd6e3bb6b596a7d7721e5bd4b031faf2f7af566
products:
  - Data 360
---
# Buying Committee Role DMO

Represents a role that can be assigned to a buying committee member, including its weight contribution and display order.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingCommitteeRole_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuyingCommitteeId** has a FOREIGNKEY relationship with the [Buying Committee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteedmo-dmo.md) `Id` field.


## Fields

- [BuyingCommitteeId](#buyingcommitteeid)
- [BuyingCommitteeRoleName](#buyingcommitteerolename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrderNbr](#displayordernbr)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRequired](#isrequired)
- [KQ_BuyingCommitteeId](#kq_buyingcommitteeid)
- [KQ_Id](#kq_id)
- [WeightContributionNbr](#weightcontributionnbr)

### BuyingCommitteeId

- **Field API Name:** `BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee this role belongs to.

### BuyingCommitteeRoleName

- **Field API Name:** `BuyingCommitteeRoleName__c`
- **Data Type:** TEXT
- **Description:** Name of the buying committee role. Example values include Economic Buyer, Champion, Technical Evaluator, CFO, End User, Gatekeeper, Influencer.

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

### DisplayOrderNbr

- **Field API Name:** `DisplayOrderNbr__c`
- **Data Type:** DOUBLE
- **Description:** Order in which this role is displayed.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRequired

- **Field API Name:** `IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this role is required on the buying committee.

### KQ_BuyingCommitteeId

- **Field API Name:** `KQ_BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuyingCommitteeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### WeightContributionNbr

- **Field API Name:** `WeightContributionNbr__c`
- **Data Type:** DOUBLE
- **Description:** Weight this role contributes to the buying committee's overall engagement score, as a whole number from 1 to 100. Example values include 80 (CMO), 50 (Champion), 30 (End User).
