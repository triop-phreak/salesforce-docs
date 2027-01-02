---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9566744fd15b45360258a3e6d2bf8c87240b01822d63ed0a4f5db6972dbb5b9
title: Stnry Asset Annual Fact DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stnryassetannualfactdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetannualfactdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a33a14e6e32d4e3d612c621dc1dec65ac13cd52fa8e64f6795993f2d8ada113
products:
  - Data 360
---
# Stnry Asset Annual Fact DMO

Represents the annual information for a stationary asset.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `StnryAssetAnnualFact_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.


## Fields

- [ApplicableYearCd](#applicableyearcd)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmployeeCount](#employeecount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [OccupiedFloorAreaQty](#occupiedfloorareaqty)
- [OccupiedFloorAreaUnit](#occupiedfloorareaunit)
- [RevenueAmt](#revenueamt)
- [StnryAssetAnnualFactName](#stnryassetannualfactname)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [TotalFloorAreaQty](#totalfloorareaqty)
- [TotalFloorAreaUnit](#totalfloorareaunit)
- [TotalUnitsManufacturedQty](#totalunitsmanufacturedqty)

### ApplicableYearCd

- **Field API Name:** `ApplicableYearCd__c`
- **Data Type:** TEXT
- **Description:** The year that the stationary asset annual fact applies to.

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
- **Description:** A description of the stationary asset annual fact.

### EmployeeCount

- **Field API Name:** `EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of employees at the stationary asset.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the stationary asset annual fact record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### OccupiedFloorAreaQty

- **Field API Name:** `OccupiedFloorAreaQty__c`
- **Data Type:** DOUBLE
- **Description:** The building floor area that your organization occupies.

### OccupiedFloorAreaUnit

- **Field API Name:** `OccupiedFloorAreaUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the occupied floor area.

### RevenueAmt

- **Field API Name:** `RevenueAmt__c`
- **Data Type:** DOUBLE
- **Description:** The revenue that the stationary asset generates.

### StnryAssetAnnualFactName

- **Field API Name:** `StnryAssetAnnualFactName__c`
- **Data Type:** TEXT
- **Description:** The name of the stationary asset annual fact record.

### StnryAssetEnvrSrcId

- **Field API Name:** `StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source that the annual fact belongs to.

### TotalFloorAreaQty

- **Field API Name:** `TotalFloorAreaQty__c`
- **Data Type:** DOUBLE
- **Description:** The total building floor area of your organization.

### TotalFloorAreaUnit

- **Field API Name:** `TotalFloorAreaUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the total floor area.

### TotalUnitsManufacturedQty

- **Field API Name:** `TotalUnitsManufacturedQty__c`
- **Data Type:** DOUBLE
- **Description:** The total number of units that the stationary asset manufactures.
