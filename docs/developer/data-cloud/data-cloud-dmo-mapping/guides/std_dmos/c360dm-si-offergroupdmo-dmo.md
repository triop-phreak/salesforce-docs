---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53be779e0b25e1b8c86c2972af82e0bdc989897c09a3671cf56b63d5e3e32d49
title: Offer Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offergroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offergroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4497153d4bd58e940bb4f2f0faa77f44675457cc3046c4c3f7ee0e2c7030429a
products:
  - Data 360
---
# Offer Group DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OfferGroup_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [OfferGroupName](#offergroupname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-maintained currency code for this record. Required for multi-currency Data Cloud deployments to ensure correct currency handling in reports and calculations.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the external data source that provided this offer group. Used for data lineage and source system tracking across integrated platforms.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The object identifier within the external data source. Maps this offer group back to its source system record for synchronization and audit purposes.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the offer group.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer group.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Internal identifier for the Salesforce organization. Used for multi-org deployments and ensures proper data isolation in shared infrastructure.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the offer group is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OfferGroupName

- **Field API Name:** `OfferGroupName__c`
- **Data Type:** TEXT
- **Description:** The name of the offer group.
