---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea8c843d164a4d390f2f44effc21362e59410a6d114b49772c21ca818de26afa
title: Gen Ai Content Quality Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-genaicontentqualitycategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitycategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 136294243c999f47635cac9f8fa1f169cab450b915fb43dcc834ae7806112632
products:
  - Data 360
---
# Gen Ai Content Quality Category DMO

Represents the details of content quality category for gateway request or response

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GenAiContentQualityCategory_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiContentQualityId](#aicontentqualityid)
- [BillToCloudIdentifier](#billtocloudidentifier)
- [CategoryTypeId](#categorytypeid)
- [CategoryValueNumber](#categoryvaluenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetectionTypeId](#detectiontypeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)

### AiContentQualityId

- **Field API Name:** `AiContentQualityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillToCloudIdentifier

- **Field API Name:** `BillToCloudIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the bill to cloud identifier.

### CategoryTypeId

- **Field API Name:** `CategoryTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CategoryValueNumber

- **Field API Name:** `CategoryValueNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the category value number.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetectionTypeId

- **Field API Name:** `DetectionTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ExternalSourceId__c`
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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
