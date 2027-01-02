---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed89cfef2c11bc8a59c09795e7bdc6a05c070245c1737ea4a9d86354583b2f12
title: Gen Ai Content Quality DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-genaicontentqualitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f0bc0cc4ac3cc7976d95d2b9eb84fed1ed6d7c67e88f35b2d8cdf5ad546e49
products:
  - Data 360
---
# Gen Ai Content Quality DMO

Input and/or Output content Quality - Captures the safety/toxicity score of the input to the LLM (Large Language Model) and the output from the LLM

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GenAiContentQuality_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [BillToCloudIdentifier](#billtocloudidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentTypeId](#contenttypeid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsToxicityDetected](#istoxicitydetected)
- [KQ_Id](#kq_id)
- [SourceReferenceId](#sourcereferenceid)
- [SourceReferenceObject](#sourcereferenceobject)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### BillToCloudIdentifier

- **Field API Name:** `BillToCloudIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the bill to cloud identifier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentTypeId

- **Field API Name:** `ContentTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### IsToxicityDetected

- **Field API Name:** `IsToxicityDetected__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is toxicity detected.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SourceReferenceId

- **Field API Name:** `SourceReferenceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SourceReferenceObject

- **Field API Name:** `SourceReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source reference object.
