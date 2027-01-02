---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63d2f4e44ba7d5d7dd80f0db8a52c81b7dfa62f86a9be6f247c8237f59679c83
title: Assessment Question Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentquestionassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e672071d4011c3156f02fcd7075e069e28e7686a48049ed6217fdc3ca065fa
products:
  - Data 360
---
# Assessment Question Assignment DMO

## Object Properties

**Object API Name:** `ssot__AssessmentQuestionAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentQuestionSetId** has a FOREIGNKEY relationship with the [Assessment Question Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionsetdmo-dmo.md) `Id` field.
- **AssessmentQuestionId** has a FOREIGNKEY relationship with the [Assessment Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestiondmo-dmo.md) `Id` field.


## Fields

- [AssessmentQuestionId](#assessmentquestionid)
- [AssessmentQuestionSetId](#assessmentquestionsetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentQuestionId](#kq_assessmentquestionid)
- [KQ_AssessmentQuestionSetId](#kq_assessmentquestionsetid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AssessmentQuestionId

- **Field API Name:** `ssot__AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** The assessment question associated with the assessment question assignment record.

### AssessmentQuestionSetId

- **Field API Name:** `ssot__AssessmentQuestionSetId__c`
- **Data Type:** TEXT
- **Description:** The assessment question set associated with the assessment question assignment record.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentQuestionAssignment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentQuestionId

- **Field API Name:** `KQ_AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentQuestionId

### KQ_AssessmentQuestionSetId

- **Field API Name:** `KQ_AssessmentQuestionSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentQuestionSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the assessment question assignment record.
