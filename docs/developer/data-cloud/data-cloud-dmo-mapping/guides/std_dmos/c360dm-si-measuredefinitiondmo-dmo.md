---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 892d320221b7ac8f12280d7a0ded69916ea16b10d0fb8e0a3e512f5185f11ec4
title: Measure Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-measuredefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-measuredefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4d7c1b6fc048f58dbc274d84f371f9b24267358084ef55aad5f749d8e250989
products:
  - Data 360
---
# Measure Definition DMO

Each row represents measure definitions. Interpret, aggregate, and compare metrics across account plans, promotions, promotion offers, and so on for reporting and analytics.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MeasureDefinition_std__dlm`  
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
- [KQ_Id](#kq_id)
- [MeasureCode](#measurecode)
- [MeasureDefinitionName](#measuredefinitionname)
- [MeasureDefinitionType](#measuredefinitiontype)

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
- **Description:** Business-friendly name that describes the measure type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for a measure definition record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MeasureCode

- **Field API Name:** `MeasureCode__c`
- **Data Type:** TEXT
- **Description:** A stable reference key representing a specific measure, used for consistent identification and mapping

### MeasureDefinitionName

- **Field API Name:** `MeasureDefinitionName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### MeasureDefinitionType

- **Field API Name:** `MeasureDefinitionType__c`
- **Data Type:** TEXT
- **Description:** Category used to group and classify measures.
