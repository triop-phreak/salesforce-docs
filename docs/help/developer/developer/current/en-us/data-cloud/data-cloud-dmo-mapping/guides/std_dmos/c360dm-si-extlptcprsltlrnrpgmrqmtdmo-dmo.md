---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1773c82ac14b505b31e37307b920f369ce04a6a1641fb533284558d06042bf9e
title: Extl Ptcp Rslt Lrnr Pgm Rqmt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-extlptcprsltlrnrpgmrqmtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-extlptcprsltlrnrpgmrqmtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07ac050e98a75757f1a47f07b134e2649247c9b125456c30b8a50367ad1d9c3b
products:
  - Data 360
---
# Extl Ptcp Rslt Lrnr Pgm Rqmt DMO

Represents a junction between External Learning Participant Result and Learner Program Requirement objects.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ExtlPtcpRsltLrnrPgmRqmt_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ExternalLearningPtcpResultId** has a FOREIGNKEY relationship with the [External Learning Ptcp Result DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-externallearningptcpresultdmo-dmo.md) `Id` field.
- **LearnerProgramRequirementId** has a FOREIGNKEY relationship with the [Learner Program Requirement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprogramrequirementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalLearningPtcpResultId](#externallearningptcpresultid)
- [ExtlPtcpRsltLrnrPgmRqmtName](#extlptcprsltlrnrpgmrqmtname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ExternalLearningPtcpResultId](#kq_externallearningptcpresultid)
- [KQ_Id](#kq_id)
- [KQ_LearnerProgramRequirementId](#kq_learnerprogramrequirementid)
- [LearnerProgramRequirementId](#learnerprogramrequirementid)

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

### ExternalLearningPtcpResultId

- **Field API Name:** `ExternalLearningPtcpResultId__c`
- **Data Type:** TEXT
- **Description:** External Learning Participant Result associated with this junction.

### ExtlPtcpRsltLrnrPgmRqmtName

- **Field API Name:** `ExtlPtcpRsltLrnrPgmRqmtName__c`
- **Data Type:** TEXT
- **Description:** The name of the External Learning Participant Result Learner Program Requirement

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ExternalLearningPtcpResultId

- **Field API Name:** `KQ_ExternalLearningPtcpResultId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExternalLearningPtcpResultId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerProgramRequirementId

- **Field API Name:** `KQ_LearnerProgramRequirementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerProgramRequirementId

### LearnerProgramRequirementId

- **Field API Name:** `LearnerProgramRequirementId__c`
- **Data Type:** TEXT
- **Description:** Learner Program Requirement associated with this junction.
