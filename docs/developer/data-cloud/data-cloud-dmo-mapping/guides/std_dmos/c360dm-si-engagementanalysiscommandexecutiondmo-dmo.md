---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a92ca2ac900d8ac0f47be49610ed08b2fbf52eda980a09aba75679603f4cc412
title: Engagement Analysis Command Execution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysiscommandexecutiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysiscommandexecutiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddfa13a2cebff48abfef7fdd2d3afdded0c09b3635f947c9ab165ed758d23619
products:
  - Data 360
---
# Engagement Analysis Command Execution DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisCommandExecution__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CurrentAttemptNumber](#currentattemptnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ErrorMessageText](#errormessagetext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSuccess](#issuccess)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [MaxRetryAttemptsCount](#maxretryattemptscount)
- [PrevEngmtAnalysisCommandExecId](#prevengmtanalysiscommandexecid)
- [RequestText](#requesttext)
- [ResponseText](#responsetext)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### CurrentAttemptNumber

- **Field API Name:** `ssot__CurrentAttemptNumber__c`
- **Data Type:** DOUBLE
- **Description:** The current number of the attempt.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ErrorMessageText

- **Field API Name:** `ssot__ErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** Error message captured in case of failure.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementAnalysisCommandExecution record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSuccess

- **Field API Name:** `ssot__IsSuccess__c`
- **Data Type:** BOOLEAN
- **Description:** Represents whether the command was successfully processed or not.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MaxRetryAttemptsCount

- **Field API Name:** `ssot__MaxRetryAttemptsCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of attempts the request/command can be tried.

### PrevEngmtAnalysisCommandExecId

- **Field API Name:** `ssot__PrevEngmtAnalysisCommandExecId__c`
- **Data Type:** TEXT
- **Description:** The previous Engagement Analysis Command Execution ID.

### RequestText

- **Field API Name:** `ssot__RequestText__c`
- **Data Type:** TEXT
- **Description:** The serialized payload for the request.

### ResponseText

- **Field API Name:** `ssot__ResponseText__c`
- **Data Type:** TEXT
- **Description:** The serialized payload for the result.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of Engagement Analysis command or request.
