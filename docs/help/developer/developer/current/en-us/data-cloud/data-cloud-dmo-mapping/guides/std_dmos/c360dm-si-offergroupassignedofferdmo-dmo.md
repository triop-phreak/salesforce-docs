---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47d558dc6b6aeac26a9be786045c6cf828aa7d61a565b83af1210bdfab18b6ab
title: Offer Group Assigned Offer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offergroupassignedofferdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offergroupassignedofferdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7217ae5a4d7a06b64fd6b9ecd37ea997adfebf3125d18266eff5d6c15a1658b
products:
  - Data 360
---
# Offer Group Assigned Offer DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OfferGroupAssignedOffer_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OfferGroupId** has a FOREIGNKEY relationship with the [Offer Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offergroupdmo-dmo.md) `Id` field.
- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OfferGroupId](#kq_offergroupid)
- [KQ_OfferId](#kq_offerid)
- [OfferGroupId](#offergroupid)
- [OfferId](#offerid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-maintained currency code for this record. Required for multi-currency Data Cloud deployments to ensure correct currency handling in reports and calculations.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the external data source that provided this offer group assigned offer. Used for data lineage and source system tracking across integrated platforms.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The object identifier within the external data source. Maps this offer group assigned offer back to its source system record for synchronization and audit purposes.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer group assigned offer.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Internal identifier for the Salesforce organization. Used for multi-org deployments and ensures proper data isolation in shared infrastructure.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OfferGroupId

- **Field API Name:** `KQ_OfferGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferGroupId

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### OfferGroupId

- **Field API Name:** `OfferGroupId__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer group.

### OfferId

- **Field API Name:** `OfferId__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer.
