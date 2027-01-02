---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f3e0698327f950335f95d3e545c1a7ae830a0b84bc62407287023ad851aa091
title: External Learning Ptcp Result DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-externallearningptcpresultdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-externallearningptcpresultdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 381d2bdeb3550f163ef9dcb62b47157254df33098851a9af7f9d35fac9a95d61
products:
  - Data 360
---
# External Learning Ptcp Result DMO

Represents the outcome of a student's participation in an external learning.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ExternalLearningPtcpResult_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CourseCreditTransferApplnId** has a FOREIGNKEY relationship with the [Course Credit Transfer Appln DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coursecredittransferapplndmo-dmo.md) `Id` field.
- **EvaluatorContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ExternalLearningId** has a FOREIGNKEY relationship with the [External Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-externallearningdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [CourseCreditTransferApplnId](#coursecredittransferapplnid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationUnit](#durationunit)
- [EvaluatorContactId](#evaluatorcontactid)
- [ExternalLearningId](#externallearningid)
- [ExternalLearningPtcpResultName](#externallearningptcpresultname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactId](#kq_contactid)
- [KQ_CourseCreditTransferApplnId](#kq_coursecredittransferapplnid)
- [KQ_EvaluatorContactId](#kq_evaluatorcontactid)
- [KQ_ExternalLearningId](#kq_externallearningid)
- [KQ_Id](#kq_id)
- [LetterGradeText](#lettergradetext)
- [NumericGradeNumber](#numericgradenumber)
- [UnitsEarned](#unitsearned)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact of the student related to the External Learning Participant Result.

### CourseCreditTransferApplnId

- **Field API Name:** `CourseCreditTransferApplnId__c`
- **Data Type:** TEXT
- **Description:** The transfer credit application referred by the result

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DurationUnit

- **Field API Name:** `DurationUnit__c`
- **Data Type:** TEXT
- **Description:** Specifies the duration unit of the External Learning Participant Result.

### EvaluatorContactId

- **Field API Name:** `EvaluatorContactId__c`
- **Data Type:** TEXT
- **Description:** Contact of the Evaluator

### ExternalLearningId

- **Field API Name:** `ExternalLearningId__c`
- **Data Type:** TEXT
- **Description:** The External Learning related to the External Learning Participant Result.

### ExternalLearningPtcpResultName

- **Field API Name:** `ExternalLearningPtcpResultName__c`
- **Data Type:** TEXT
- **Description:** The name of the External Learning Participant Result

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_CourseCreditTransferApplnId

- **Field API Name:** `KQ_CourseCreditTransferApplnId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseCreditTransferApplnId

### KQ_EvaluatorContactId

- **Field API Name:** `KQ_EvaluatorContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EvaluatorContactId

### KQ_ExternalLearningId

- **Field API Name:** `KQ_ExternalLearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExternalLearningId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LetterGradeText

- **Field API Name:** `LetterGradeText__c`
- **Data Type:** TEXT
- **Description:** The letter grade achieved by the student in the external learning.

### NumericGradeNumber

- **Field API Name:** `NumericGradeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric Grade that has been reviewed and approved for the student

### UnitsEarned

- **Field API Name:** `UnitsEarned__c`
- **Data Type:** DOUBLE
- **Description:** The units earned by the student in the external learning.
