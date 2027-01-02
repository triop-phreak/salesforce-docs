---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 882492c9c177b1f697c1a141a6269cad55c5f3ee79891d71ccd33c1846506c32
title: Fleet DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fleetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fleetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cf92686121f387750c6f90df1e1b827789b4087241a3abee391e3545dabb7d0
products:
  - Data 360
---
# Fleet DMO

Represents a group of assets or vehicles used in commercial or transport operations.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Fleet_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CurrentOwnerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [ActiveAssetCount](#activeassetcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentOwnerAccountId](#currentowneraccountid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [FleetName](#fleetname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CurrentOwnerAccountId](#kq_currentowneraccountid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [LocationId](#locationid)
- [ParentFleetId](#parentfleetid)
- [Status](#status)
- [Type](#type)

### ActiveAssetCount

- **Field API Name:** `ActiveAssetCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of active assets for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentOwnerAccountId

- **Field API Name:** `CurrentOwnerAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective end date in the YYYY-MM-DD format.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### FleetName

- **Field API Name:** `FleetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the fleet name.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CurrentOwnerAccountId

- **Field API Name:** `KQ_CurrentOwnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CurrentOwnerAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ParentFleetId

- **Field API Name:** `ParentFleetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of this record.
