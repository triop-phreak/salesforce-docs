---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfcd3737502051df9bfceee80371858937db5308468810adef29b0eeeac7d1fb
title: Buying Committee Content DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcommitteecontentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteecontentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 588dc533ef42c476c32afd2bd4e0b0a5591980ec1c7c2acfa6ac7b6a1db777e5
products:
  - Data 360
---
# Buying Committee Content DMO

Junction entity associating managed content with a buying committee.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingCommitteeContent_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuyingCommitteeId** has a FOREIGNKEY relationship with the [Buying Committee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteedmo-dmo.md) `Id` field.
- **ManagedContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.


## Fields

- [AddedViaType](#addedviatype)
- [BuyingCommitteeId](#buyingcommitteeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BuyingCommitteeId](#kq_buyingcommitteeid)
- [KQ_Id](#kq_id)
- [KQ_ManagedContentId](#kq_managedcontentid)
- [ManagedContentId](#managedcontentid)

### AddedViaType

- **Field API Name:** `AddedViaType__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the content was added by an agent or manually. Possible values are: Agent, Manual.

### BuyingCommitteeId

- **Field API Name:** `BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee associated with this content.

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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagedContentId

- **Field API Name:** `KQ_ManagedContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedContentId

### ManagedContentId

- **Field API Name:** `ManagedContentId__c`
- **Data Type:** TEXT
- **Description:** Identifies the managed content associated with the buying committee.
