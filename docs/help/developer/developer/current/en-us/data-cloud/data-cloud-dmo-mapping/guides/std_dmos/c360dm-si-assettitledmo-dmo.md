---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc651d625367fc756b39b289a4a062e0406ca46c3345a3645ab8d9c1a173e007
title: Asset Title DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assettitledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assettitledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 048af13f01320af6039d3c2d71f528d8b85074b6a55a8d9c13ee25f7b188fb7e
products:
  - Data 360
---
# Asset Title DMO

Represents information that establishes the legal ownership of an asset or a vehicle.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AssetTitle_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **IssuePlaceStateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [AssetTitleType](#assettitletype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IssueFormat](#issueformat)
- [IssuePlaceStateId](#issueplacestateid)
- [KQ_AssetId](#kq_assetid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [KQ_IssuePlaceStateId](#kq_issueplacestateid)
- [KQ_VehicleId](#kq_vehicleid)
- [LienStatus](#lienstatus)
- [TitleNumber](#titlenumber)
- [VehicleId](#vehicleid)
- [VehicleIdentificationNumber](#vehicleidentificationnumber)

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssetTitleType

- **Field API Name:** `AssetTitleType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the asset title type.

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

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective end date in the YYYY-MM-DD format.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### IssueFormat

- **Field API Name:** `IssueFormat__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the issue format.

### IssuePlaceStateId

- **Field API Name:** `IssuePlaceStateId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuePlaceStateId

- **Field API Name:** `KQ_IssuePlaceStateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuePlaceStateId

### KQ_VehicleId

- **Field API Name:** `KQ_VehicleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleId

### LienStatus

- **Field API Name:** `LienStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the lien status.

### TitleNumber

- **Field API Name:** `TitleNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the title number.

### VehicleId

- **Field API Name:** `VehicleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### VehicleIdentificationNumber

- **Field API Name:** `VehicleIdentificationNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the vehicle identification number.
