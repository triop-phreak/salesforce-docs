---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af532e4bd192701a11ad0d4967dc3096136fed13f5b438d59fdef8273b35e9eb
title: Gen Ai Response App Generation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-genairesponseappgenerationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponseappgenerationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 430a0de6c3dd0644b3346ac2e77d8af185a3438902ba755d9a0fc7c98bb4ada5
products:
  - Data 360
---
# Gen Ai Response App Generation DMO

Stores app/client specific changes to the original Gateway's generated text.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GenAiResponseAppGeneration_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [AiResponseGenerationId](#airesponsegenerationid)
- [AppGenerationIdentifier](#appgenerationidentifier)
- [AppGenerationResponseText](#appgenerationresponsetext)
- [BillToCloudIdentifier](#billtocloudidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### AiResponseGenerationId

- **Field API Name:** `AiResponseGenerationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AppGenerationIdentifier

- **Field API Name:** `AppGenerationIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the app generation identifier.

### AppGenerationResponseText

- **Field API Name:** `AppGenerationResponseText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the app generation response text.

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
