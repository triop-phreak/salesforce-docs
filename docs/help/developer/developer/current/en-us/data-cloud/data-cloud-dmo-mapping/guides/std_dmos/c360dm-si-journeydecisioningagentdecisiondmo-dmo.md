---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f0e1150f0342a7630ac62cb5790bcd8b14bdbaa82899abb2a4bbbc25ef36517
title: Journey Decisioning Agent Decision DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-journeydecisioningagentdecisiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-journeydecisioningagentdecisiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1b2ff8faed412ea44c000bd6cbb64571e9a3ce3e6602438a4c51254865fd09d
products:
  - Data 360
---
# Journey Decisioning Agent Decision DMO

Captures decisions made by Journey Decisioning Agent

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `JourneyDecisioningAgentDecision_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** DecisionId  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AgentDecisionText](#agentdecisiontext)
- [AgentName](#agentname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionId](#decisionid)
- [DecisionTimestamp](#decisiontimestamp)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DecisionId](#kq_decisionid)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [UsecaseText](#usecasetext)

### AgentDecisionText

- **Field API Name:** `AgentDecisionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the agent decision text.

### AgentName

- **Field API Name:** `AgentName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the agent name.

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

### DecisionId

- **Field API Name:** `DecisionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecisionTimestamp

- **Field API Name:** `DecisionTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the decision timestamp.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DecisionId

- **Field API Name:** `KQ_DecisionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DecisionId

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### UsecaseText

- **Field API Name:** `UsecaseText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the usecase text.
