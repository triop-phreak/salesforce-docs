---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de0f122f9dc5e5adbd3852bbe6d5c19bf9f0b139be44d74eda1c44981871b5d
title: Search Resource DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-searchresourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-searchresourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 849803abec503eceaa16a5d67711eea1cd445a8c531a5cfab3662bc177a39d47
products:
  - Data 360
---
# Search Resource DMO

Represents a single, unified search layer that aggregates data from multiple source objects for Semantic Searh operations

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SearchResource_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdditionalDetailText](#additionaldetailtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SearchResourceName](#searchresourcename)
- [SearchResourceUsageType](#searchresourceusagetype)

### AdditionalDetailText

- **Field API Name:** `AdditionalDetailText__c`
- **Data Type:** TEXT
- **Description:** Additional details about the search resource.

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
- **Description:** The description of the search resource.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Search Resource record and this is a primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SearchResourceName

- **Field API Name:** `SearchResourceName__c`
- **Data Type:** TEXT
- **Description:** The name of the search resource.

### SearchResourceUsageType

- **Field API Name:** `SearchResourceUsageType__c`
- **Data Type:** TEXT
- **Description:** Identfies the usage type of the search resource. For example, a business process, feature, or Salesforce product.
