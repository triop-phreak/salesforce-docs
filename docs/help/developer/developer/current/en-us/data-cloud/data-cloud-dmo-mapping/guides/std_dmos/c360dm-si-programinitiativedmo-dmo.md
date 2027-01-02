---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5224ada5f7c9cfa7c74a6ea2b0e6a344167ba8892eee05f56716910de0f632a1
title: Program Initiative DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programinitiativedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programinitiativedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 241c957247be991a9e7a8a95b0ab9e62961410cb9074f2119417e23a549ca4c1
products:
  - Data 360
---
# Program Initiative DMO

Represents information about a sustainability initiative in a program.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProgramInitiative_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **EmissionsActivityId** has a FOREIGNKEY relationship with the [Emissions Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsactivitydmo-dmo.md) `Id` field.


## Fields

- [ActualCostAmt](#actualcostamt)
- [BusinessRegionCd](#businessregioncd)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityTxt](#citytxt)
- [CountryCd](#countrycd)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmissionsActivityId](#emissionsactivityid)
- [EndDate](#enddate)
- [EstimatedCostAmt](#estimatedcostamt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActiveInd](#isactiveind)
- [KQ_EmissionsActivityId](#kq_emissionsactivityid)
- [KQ_Id](#kq_id)
- [KQ_ManagerId](#kq_managerid)
- [KQ_ProgramId](#kq_programid)
- [ManagerId](#managerid)
- [ProgramId](#programid)
- [ProgramInitiativeName](#programinitiativename)
- [StartDate](#startdate)
- [Status](#status)
- [Type](#type)

### ActualCostAmt

- **Field API Name:** `ActualCostAmt__c`
- **Data Type:** DOUBLE
- **Description:** The actual cost of the program initiative.

### BusinessRegionCd

- **Field API Name:** `BusinessRegionCd__c`
- **Data Type:** TEXT
- **Description:** The business region where the initiative takes place.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityTxt

- **Field API Name:** `CityTxt__c`
- **Data Type:** TEXT
- **Description:** The city where the initiative takes place.

### CountryCd

- **Field API Name:** `CountryCd__c`
- **Data Type:** TEXT
- **Description:** The country where the initiative takes place.

### CurrencyCode

- **Field API Name:** `CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The currency code for the estimated and actual costs of the program initiative.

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
- **Description:** A description of the program initiative.

### EmissionsActivityId

- **Field API Name:** `EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** The emissions activity that the initiative affects.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the program initiative ends.

### EstimatedCostAmt

- **Field API Name:** `EstimatedCostAmt__c`
- **Data Type:** DOUBLE
- **Description:** The estimated cost of the program initiative.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the program initiative record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActiveInd

- **Field API Name:** `IsActiveInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the program initiative is active.

### KQ_EmissionsActivityId

- **Field API Name:** `KQ_EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmissionsActivityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagerId

- **Field API Name:** `KQ_ManagerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagerId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### ManagerId

- **Field API Name:** `ManagerId__c`
- **Data Type:** TEXT
- **Description:** The user who manages the program initiative.

### ProgramId

- **Field API Name:** `ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program that the initiative belongs to.

### ProgramInitiativeName

- **Field API Name:** `ProgramInitiativeName__c`
- **Data Type:** TEXT
- **Description:** The name of the program initiative record.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the program initiative starts.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the program initiative.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of program initiative.
