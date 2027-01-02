---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc156e0ca6b3c68d29dbd6ccee64bb384487e1f91c7cb055215c45a4ec37098e
title: Asmt Qstn Materiality Tpc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-asmtqstnmaterialitytpcdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-asmtqstnmaterialitytpcdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ca370ccbfcfb7fb584b0adb656e9796608a6d8cdf61d0777df9846b9b704ef
products:
  - Data 360
---
# Asmt Qstn Materiality Tpc DMO

Represents a junction between a materiality topic and an assessment question.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AsmtQstnMaterialityTpc_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MaterialityTopicId** has a FOREIGNKEY relationship with the [Materiality Topic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdmo-dmo.md) `Id` field.
- **AssessmentQuestionId** has a FOREIGNKEY relationship with the [Assessment Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestiondmo-dmo.md) `Id` field.


## Fields

- [AsmtQstnMaterialityTpcName](#asmtqstnmaterialitytpcname)
- [AssessmentQuestionId](#assessmentquestionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentQuestionId](#kq_assessmentquestionid)
- [KQ_Id](#kq_id)
- [KQ_MaterialityTopicId](#kq_materialitytopicid)
- [MaterialityTopicId](#materialitytopicid)

### AsmtQstnMaterialityTpcName

- **Field API Name:** `AsmtQstnMaterialityTpcName__c`
- **Data Type:** TEXT
- **Description:** The name of the assessment question materiality topic record.

### AssessmentQuestionId

- **Field API Name:** `AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** The assessment question associated with the materiality topic.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the assessment question materiality topic record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentQuestionId

- **Field API Name:** `KQ_AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentQuestionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MaterialityTopicId

- **Field API Name:** `KQ_MaterialityTopicId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MaterialityTopicId

### MaterialityTopicId

- **Field API Name:** `MaterialityTopicId__c`
- **Data Type:** TEXT
- **Description:** The materiality topic associated with the assessment question.
