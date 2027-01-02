---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16db614c67574fa0c6da55ae18f7607940223f8eea915b0d5a54a89136765930
title: Assessment Question DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentquestiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98321953bd4700c7a2f1ab67ff9a2dded4a38bfef3c09be65eb1c693679c4929
products:
  - Data 360
---
# Assessment Question DMO

## Object Properties

**Object API Name:** `ssot__AssessmentQuestion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ActiveAssessmentQuestionVersionId** has a FOREIGNKEY relationship with the [Assessment Question Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionversiondmo-dmo.md) `Id` field.
- **RelatedQuestionId** has a FOREIGNKEY relationship with the [Assessment Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestiondmo-dmo.md) `Id` field.


## Fields

- [ActiveAssessmentQuestionVersionId](#activeassessmentquestionversionid)
- [AssessmentQuestionCategory](#assessmentquestioncategory)
- [AssessmentQuestionDataType](#assessmentquestiondatatype)
- [AssessmentQuestionSetId](#assessmentquestionsetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActiveAssessmentQuestionVersionId](#kq_activeassessmentquestionversionid)
- [KQ_Id](#kq_id)
- [KQ_RelatedQuestionId](#kq_relatedquestionid)
- [QuestionText](#questiontext)
- [RelatedQuestionId](#relatedquestionid)
- [UniqueIdentifier](#uniqueidentifier)

### ActiveAssessmentQuestionVersionId

- **Field API Name:** `ssot__ActiveAssessmentQuestionVersionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the active assessment question version record associated with the assessment question.

### AssessmentQuestionCategory

- **Field API Name:** `ssot__AssessmentQuestionCategory__c`
- **Data Type:** TEXT
- **Description:** The question category. For example, Demographic, Financial.

### AssessmentQuestionDataType

- **Field API Name:** `ssot__AssessmentQuestionDataType__c`
- **Data Type:** TEXT
- **Description:** The data type of the assessment question. Boolean, Currency, Date.

### AssessmentQuestionSetId

- **Field API Name:** `ssot__AssessmentQuestionSetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related assessment question set.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description for the Question.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentQuestion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActiveAssessmentQuestionVersionId

- **Field API Name:** `KQ_ActiveAssessmentQuestionVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActiveAssessmentQuestionVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedQuestionId

- **Field API Name:** `KQ_RelatedQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedQuestionId

### QuestionText

- **Field API Name:** `ssot__QuestionText__c`
- **Data Type:** TEXT
- **Description:** The text content for the question of the assessment question. Maximum size is 255 characters.

### RelatedQuestionId

- **Field API Name:** `ssot__RelatedQuestionId__c`
- **Data Type:** TEXT
- **Description:** Reference to a related question. Used to define a question hierarchy.

### UniqueIdentifier

- **Field API Name:** `ssot__UniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique Identifier for the Assessment Question Set, If there is namesspace it is a combination of namespace and developer name else only the developer name.
