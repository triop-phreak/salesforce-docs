---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40b633eda6619da8331833f5724d5a5f6e05960477606cf12c65f9fad58e5cbc
title: Gen Ai Response Generation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-genairesponsegenerationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponsegenerationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4a26dc3980f6461c62f3b479b2b25732f3a4b26198ca61293712b3c3861979
products:
  - Data 360
---
# Gen Ai Response Generation DMO

Generation Text from the Gateway - Individual generation text from an LLM (Large Language Model) for a given Generation request.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GenAiResponseGeneration_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [AiGatewayResponseId](#aigatewayresponseid)
- [BillToCloudIdentifier](#billtocloudidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [GeneratedResponseText](#generatedresponsetext)
- [GenerationParametersText](#generationparameterstext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MaskedGeneratedResponseText](#maskedgeneratedresponsetext)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### AiGatewayResponseId

- **Field API Name:** `AiGatewayResponseId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillToCloudIdentifier

- **Field API Name:** `BillToCloudIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the bill to cloud identifier.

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

### ExternalRecordId

- **Field API Name:** `ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GeneratedResponseText

- **Field API Name:** `GeneratedResponseText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the generated response text.

### GenerationParametersText

- **Field API Name:** `GenerationParametersText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the generation parameters text.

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

### MaskedGeneratedResponseText

- **Field API Name:** `MaskedGeneratedResponseText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the masked generated response text.
