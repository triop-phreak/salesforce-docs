---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74d5adbcf770296d29a58aef4f5cfc4b2ad11d04a6c7d841b0fc85587ed581a8
title: Program Initiative Enrl DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programinitiativeenrldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programinitiativeenrldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a69b51d12de99c5626b8a5e3135b3530b898703f6d591d5a9aa4e996b01f863f
products:
  - Data 360
---
# Program Initiative Enrl DMO

Represents the enrollment details of a sustainability initiative in a program.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProgramInitiativeEnrl_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramInitiativeId** has a FOREIGNKEY relationship with the [Program Initiative DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programinitiativedmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **VehicleAssetEmssnSrcId** has a FOREIGNKEY relationship with the [Vehicle Asset Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.md) `Id` field.
- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActiveInd](#isactiveind)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_ProgramInitiativeId](#kq_programinitiativeid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [KQ_SupplierId](#kq_supplierid)
- [KQ_VehicleAssetEmssnSrcId](#kq_vehicleassetemssnsrcid)
- [ProgramInitiativeEnrlIdxTxt](#programinitiativeenrlidxtxt)
- [ProgramInitiativeEnrlName](#programinitiativeenrlname)
- [ProgramInitiativeId](#programinitiativeid)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [SupplierId](#supplierid)
- [VehicleAssetEmssnSrcId](#vehicleassetemssnsrcid)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account enrolled in the program initiative.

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

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the enrollment ends.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the program initiative enrollment record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActiveInd

- **Field API Name:** `IsActiveInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the enrollment is active.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramInitiativeId

- **Field API Name:** `KQ_ProgramInitiativeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramInitiativeId

### KQ_Scope3EmssnSrcId

- **Field API Name:** `KQ_Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3EmssnSrcId

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### KQ_VehicleAssetEmssnSrcId

- **Field API Name:** `KQ_VehicleAssetEmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleAssetEmssnSrcId

### ProgramInitiativeEnrlIdxTxt

- **Field API Name:** `ProgramInitiativeEnrlIdxTxt__c`
- **Data Type:** TEXT
- **Description:** A system-generated composite key derived from the enrollee and the program initiative. This key ensures that each active enrollee is enrolled only once in an initiative.

### ProgramInitiativeEnrlName

- **Field API Name:** `ProgramInitiativeEnrlName__c`
- **Data Type:** TEXT
- **Description:** The name of the program initiative enrollment record.

### ProgramInitiativeId

- **Field API Name:** `ProgramInitiativeId__c`
- **Data Type:** TEXT
- **Description:** The program initiative that the enrollee is enrolled in.

### Scope3EmssnSrcId

- **Field API Name:** `Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emissions source enrolled in the program initiative.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the enrollment starts.

### StnryAssetEnvrSrcId

- **Field API Name:** `StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source enrolled in the program initiative.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier enrolled in the program initiative.

### VehicleAssetEmssnSrcId

- **Field API Name:** `VehicleAssetEmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The vehicle asset emissions source enrolled in the program initiative.
