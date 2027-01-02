---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06660b5ae63bc2c45367f418a105b433d4199877b9bcc9ef52e30eaa74c62d4
title: Assessment Question Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentquestionversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522ef80336cb25bd44a2c5c03a999c4309da72050a0f9c650f390b9f921524bb
products:
  - Data 360
---
# Assessment Question Version DMO

## Object Properties

**Object API Name:** `ssot__AssessmentQuestionVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentQuestionId** has a FOREIGNKEY relationship with the [Assessment Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestiondmo-dmo.md) `Id` field.


## Fields

- [ActivationDateTime](#activationdatetime)
- [AdditionalInformationText](#additionalinformationtext)
- [AssessmentQuestionId](#assessmentquestionid)
- [AssessmentQuestionVersionStatus](#assessmentquestionversionstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeactivationDateTime](#deactivationdatetime)
- [Description](#description)
- [HelpText](#helptext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsOptionSourceResponseValue](#isoptionsourceresponsevalue)
- [IsPublished](#ispublished)
- [KQ_AssessmentQuestionId](#kq_assessmentquestionid)
- [KQ_Id](#kq_id)
- [QuestionText](#questiontext)
- [ResponseValuesText](#responsevaluestext)
- [VersionNumber](#versionnumber)

### ActivationDateTime

- **Field API Name:** `ssot__ActivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the assessment question version is activated for assessment.

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** The additional details, such as the disclosure, for the assessment question version.

### AssessmentQuestionId

- **Field API Name:** `ssot__AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assessment question record.

### AssessmentQuestionVersionStatus

- **Field API Name:** `ssot__AssessmentQuestionVersionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the version: Draft/Active/Obsolete, also needs text review.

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

### DeactivationDateTime

- **Field API Name:** `ssot__DeactivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the assessment question version is deactivated.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Contains the question label.

### HelpText

- **Field API Name:** `ssot__HelpText__c`
- **Data Type:** TEXT
- **Description:** The text that's added as an infobubble in the UI element related to the assessment question.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentQuestionVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Defines if the current version is active.

### IsOptionSourceResponseValue

- **Field API Name:** `ssot__IsOptionSourceResponseValue__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the response value of an assessment question is from the option source that's configured as the custom or SObject in the OmniStudio designer.

### IsPublished

- **Field API Name:** `ssot__IsPublished__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the assessment question version was published.

### KQ_AssessmentQuestionId

- **Field API Name:** `KQ_AssessmentQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentQuestionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### QuestionText

- **Field API Name:** `ssot__QuestionText__c`
- **Data Type:** TEXT
- **Description:** The text content for the question of the assessment question version. Maximum size is 255 characters.

### ResponseValuesText

- **Field API Name:** `ssot__ResponseValuesText__c`
- **Data Type:** TEXT
- **Description:** Holds the values to be defined in the picklist/multiselect picklist/radio buttons).

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Contains the question version.
