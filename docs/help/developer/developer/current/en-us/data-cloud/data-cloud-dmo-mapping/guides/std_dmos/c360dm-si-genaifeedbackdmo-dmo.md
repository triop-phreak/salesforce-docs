---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14b100b99dc87b9b00b4b4965ee52499cba509a7f4116c940be3e06d50ced5e4
title: Gen Ai Feedback DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-genaifeedbackdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6da1c702bd27d183dcf8a9bf3938727c54ceda7fcf7126db229325681412332c
products:
  - Data 360
---
# Gen Ai Feedback DMO

User or App Feedback provided to the Gateway - Feedback provided by the Gateway client for a specific Generation or a part of the Generation.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GenAiFeedback_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [AiApplicationId](#aiapplicationid)
- [AiApplicationName](#aiapplicationname)
- [BillToCloudIdentifier](#billtocloudidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FeedbackActionId](#feedbackactionid)
- [FeedbackSourceId](#feedbacksourceid)
- [FeedbackTypeId](#feedbacktypeid)
- [GenerationGroupIdentifier](#generationgroupidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RelatedAiResponseGenerationId](#relatedairesponsegenerationid)
- [RelatedAiResponseGenerationObject](#relatedairesponsegenerationobject)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### AiApplicationId

- **Field API Name:** `AiApplicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AiApplicationName

- **Field API Name:** `AiApplicationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application name.

### BillToCloudIdentifier

- **Field API Name:** `BillToCloudIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the bill to cloud identifier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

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

### FeedbackActionId

- **Field API Name:** `FeedbackActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeedbackSourceId

- **Field API Name:** `FeedbackSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeedbackTypeId

- **Field API Name:** `FeedbackTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GenerationGroupIdentifier

- **Field API Name:** `GenerationGroupIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the generation group identifier.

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

### RelatedAiResponseGenerationId

- **Field API Name:** `RelatedAiResponseGenerationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedAiResponseGenerationObject

- **Field API Name:** `RelatedAiResponseGenerationObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related ai response generation object.
