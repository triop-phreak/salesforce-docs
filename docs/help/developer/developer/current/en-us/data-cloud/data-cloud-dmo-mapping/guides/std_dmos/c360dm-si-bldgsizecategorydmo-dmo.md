---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1adc809dc8325beb938d50807934878f6fd6e79e4c3aabd347cf31c0ba887cdd
title: Bldg Size Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bldgsizecategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bldgsizecategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a09416557de6f8adf9a17704970f2fabc8568517b26f49e7a43f900929e9ba5
products:
  - Data 360
---
# Bldg Size Category DMO

Represents the building size filter criteria for the building energy intensity records. The building size filter criteria are stored as a range of floor area sizes from a minimum size to a maximum size, in units of sqft or m². The records can have overlapping minimum-maximum ranges.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BldgSizeCategory_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [BldgSizeCategoryName](#bldgsizecategoryname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MaximumSize](#maximumsize)
- [MaximumSizeInSqftSize](#maximumsizeinsqftsize)
- [MinimumSize](#minimumsize)
- [MinimumSizeInSqftSize](#minimumsizeinsqftsize)
- [SizeUnit](#sizeunit)

### BldgSizeCategoryName

- **Field API Name:** `BldgSizeCategoryName__c`
- **Data Type:** TEXT
- **Description:** The name of the building size category record.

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
- **Description:** The unique identifier of the building size category record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MaximumSize

- **Field API Name:** `MaximumSize__c`
- **Data Type:** DOUBLE
- **Description:** The maximum building size in the range, in the unit specified by the size unit.

### MaximumSizeInSqftSize

- **Field API Name:** `MaximumSizeInSqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The maximum building size in the range, in square feet.

### MinimumSize

- **Field API Name:** `MinimumSize__c`
- **Data Type:** DOUBLE
- **Description:** The minimum building size in the range, in the unit specified by the size unit.

### MinimumSizeInSqftSize

- **Field API Name:** `MinimumSizeInSqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The minimum building size in the range, in square feet.

### SizeUnit

- **Field API Name:** `SizeUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the building size range.
