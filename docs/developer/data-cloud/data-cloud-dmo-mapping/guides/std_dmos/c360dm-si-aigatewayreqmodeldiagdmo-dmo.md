---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df2d38f82dec0286e82f6464f50a2e4cc2fc52b33a113f269c1455af7278fd13
title: Ai Gateway Req Model Diag DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-aigatewayreqmodeldiagdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqmodeldiagdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feb134c6b1d06d024700daf50679f15cceb5f0730d782fe0116ca6727bb31051
products:
  - Data 360
---
# Ai Gateway Req Model Diag DMO

Represents the Diagnostic Data for each AI Model used in a single AI Gateway Request.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AiGatewayReqModelDiag_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [AiGatewayRequestId](#aigatewayrequestid)
- [AiModelName](#aimodelname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndpointName](#endpointname)
- [ErrorText](#errortext)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RegionName](#regionname)
- [ReqLatencyMsNumber](#reqlatencymsnumber)
- [ReqMetadataText](#reqmetadatatext)
- [ReqStatus](#reqstatus)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### AiGatewayRequestId

- **Field API Name:** `AiGatewayRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AiModelName

- **Field API Name:** `AiModelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai model name.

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

### EndpointName

- **Field API Name:** `EndpointName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the endpoint name.

### ErrorText

- **Field API Name:** `ErrorText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the error text.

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

### RegionName

- **Field API Name:** `RegionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the region name.

### ReqLatencyMsNumber

- **Field API Name:** `ReqLatencyMsNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the req latency ms number. Do not include currency symbols or commas.

### ReqMetadataText

- **Field API Name:** `ReqMetadataText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the req metadata text.

### ReqStatus

- **Field API Name:** `ReqStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the req status.
