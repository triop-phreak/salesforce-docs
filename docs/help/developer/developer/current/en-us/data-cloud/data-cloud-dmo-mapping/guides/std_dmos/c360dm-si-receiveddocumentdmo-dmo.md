---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0756b153056250881831015c5ed9ddae05da1c4b1339e099c5ec5f361a9d797f
title: Received Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-receiveddocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-receiveddocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc11e43d3d048551f5f796cf88c6ea413617d64bf98f42f8bef2f06750954a04
products:
  - Data 360
---
# Received Document DMO

## Object Properties

**Object API Name:** `ssot__ReceivedDocument__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DirectionFlowType](#directionflowtype)
- [DocumentNumber](#documentnumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAutoOcrDisabled](#isautoocrdisabled)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OcrStatus](#ocrstatus)
- [OriginSourceTypeText](#originsourcetypetext)
- [Priority](#priority)
- [Status](#status)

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
- **Description:** Description of this record.

### DirectionFlowType

- **Field API Name:** `ssot__DirectionFlowType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the direction flow type.

### DocumentNumber

- **Field API Name:** `ssot__DocumentNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the document number.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### IsAutoOcrDisabled

- **Field API Name:** `ssot__IsAutoOcrDisabled__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is auto ocr disabled (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OcrStatus

- **Field API Name:** `ssot__OcrStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ocr status.

### OriginSourceTypeText

- **Field API Name:** `ssot__OriginSourceTypeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the origin source type text.

### Priority

- **Field API Name:** `ssot__Priority__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the priority.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.
