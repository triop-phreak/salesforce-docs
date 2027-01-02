---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c12c2f82e49259eff75bb3e9fe842265691707539aef19d8ad8b9c9009273725
title: Doc Clause Set Asmt Qstn DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-docclausesetasmtqstndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-docclausesetasmtqstndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef7b0196e40b127c4ef3c4f4c18375e4a40fe2bd402e909ad2bd1f67d7d55331
products:
  - Data 360
---
# Doc Clause Set Asmt Qstn DMO

Represents a junction between a document clause set and an assessment question.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DocClauseSetAsmtQstn_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DocumentClauseSetId** has a FOREIGNKEY relationship with the [Document Clause Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentclausesetdmo-dmo.md) `Id` field.
- **AssessmentQuestionId** has a FOREIGNKEY relationship with the [Assessment Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestiondmo-dmo.md) `Id` field.


## Fields

- [AssessmentQuestionId](#assessmentquestionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocClauseSetAsmtQstnName](#docclausesetasmtqstnname)
- [DocumentClauseSetId](#documentclausesetid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentQuestionId](#kq_assessmentquestionid)
- [KQ_DocumentClauseSetId](#kq_documentclausesetid)
- [KQ_Id](#kq_id)

### AssessmentQuestionId

- **Field API Name:** `AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** The assessment question associated with the document clause set.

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

### DocClauseSetAsmtQstnName

- **Field API Name:** `DocClauseSetAsmtQstnName__c`
- **Data Type:** TEXT
- **Description:** The name of the document clause set assessment question record.

### DocumentClauseSetId

- **Field API Name:** `DocumentClauseSetId__c`
- **Data Type:** TEXT
- **Description:** The document clause set associated with the assessment question.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the document clause set assessment question record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentQuestionId

- **Field API Name:** `KQ_AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentQuestionId

### KQ_DocumentClauseSetId

- **Field API Name:** `KQ_DocumentClauseSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DocumentClauseSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
