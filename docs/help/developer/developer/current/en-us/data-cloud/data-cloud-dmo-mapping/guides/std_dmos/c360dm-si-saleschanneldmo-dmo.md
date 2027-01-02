---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3b120ff175d0cf004ed0afa8601140c96e1be7d1c019ff34526eb1672d969a9
title: Sales Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-saleschanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-saleschanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c06d24cf56c6ce23010cb4b8334284fdfa2e87b800696aeaae55f3a47ed9a92
products:
  - Data 360
---
# Sales Channel DMO

## Object Properties

**Object API Name:** `ssot__SalesChannel__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PrimaryBusinessModel](#primarybusinessmodel)
- [SalesChannelNumber](#saleschannelnumber)
- [SalesChannelType](#saleschanneltype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the SalesChannel.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** An ID used in an external system to uniquely identify a Sales Channel.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** The system in which the ExternalRecordId was assigned.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesChannel record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the SalesChannel. Maximum size is 255 characters.

### PrimaryBusinessModel

- **Field API Name:** `ssot__PrimaryBusinessModel__c`
- **Data Type:** TEXT
- **Description:** Type Category of the SalesChannel. Each Type Category corresponds to one or more Types. This field isn’t visible in the UI. Possible values are: - B2B - B2C - Other

### SalesChannelNumber

- **Field API Name:** `ssot__SalesChannelNumber__c`
- **Data Type:** TEXT
- **Description:** External system identifier for the SalesChannel.

### SalesChannelType

- **Field API Name:** `ssot__SalesChannelType__c`
- **Data Type:** TEXT
- **Description:** Required. Type of the SalesChannel. Each Type corresponds to one Type Category. You can customize the Type picklist to represent your business processes, but the Type Category picklist is fixed because some order processing is based on those values. If you customize the Type picklist, include at least one value for each Type Category. Possible values are: - B2B - B2C - Other  Maximum size is 36 characters.
