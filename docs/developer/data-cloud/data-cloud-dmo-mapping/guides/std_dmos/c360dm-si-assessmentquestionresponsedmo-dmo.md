---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea73b7564b0f7ebfa14238835c799dd00382a2b9f6191d7dea6ad54c2379dc90
title: Assessment Question Response DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentquestionresponsedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionresponsedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fe7cb332f3bde475130c44bd29e9ff0739cddf1a76eddb3ce809b2a57bca29e
products:
  - Data 360
---
# Assessment Question Response DMO

## Object Properties

**Object API Name:** `ssot__AssessmentQuestionResponse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentAsmtQuestionVersionId** has a FOREIGNKEY relationship with the [Assessment Question Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionversiondmo-dmo.md) `Id` field.
- **AssessmentQuestionVersionId** has a FOREIGNKEY relationship with the [Assessment Question Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionversiondmo-dmo.md) `Id` field.
- **AssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.


## Fields

- [AssessmentId](#assessmentid)
- [AssessmentQuestionVersionId](#assessmentquestionversionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentId](#kq_assessmentid)
- [KQ_AssessmentQuestionVersionId](#kq_assessmentquestionversionid)
- [KQ_Id](#kq_id)
- [KQ_ParentAsmtQuestionVersionId](#kq_parentasmtquestionversionid)
- [MultiselectResponseValueText](#multiselectresponsevaluetext)
- [Name](#name)
- [ParentAsmtQuestionVersionId](#parentasmtquestionversionid)
- [RespondentTimezoneText](#respondenttimezonetext)
- [ResponseDataTypeText](#responsedatatypetext)
- [ResponseText](#responsetext)
- [ResponseValueBoolean](#responsevalueboolean)
- [ResponseValueCurrency](#responsevaluecurrency)
- [ResponseValueDate](#responsevaluedate)
- [ResponseValueDateTime](#responsevaluedatetime)
- [ResponseValueDecimal](#responsevaluedecimal)
- [ResponseValueInteger](#responsevalueinteger)
- [ResponseValueText](#responsevaluetext)
- [ResponseValueTime](#responsevaluetime)

### AssessmentId

- **Field API Name:** `ssot__AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assessment record.

### AssessmentQuestionVersionId

- **Field API Name:** `ssot__AssessmentQuestionVersionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assessment question version record.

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
- **Description:** Required. A unique, system-generated identifier for this AssessmentQuestionResponse record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentId

- **Field API Name:** `KQ_AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentId

### KQ_AssessmentQuestionVersionId

- **Field API Name:** `KQ_AssessmentQuestionVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentQuestionVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentAsmtQuestionVersionId

- **Field API Name:** `KQ_ParentAsmtQuestionVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentAsmtQuestionVersionId

### MultiselectResponseValueText

- **Field API Name:** `ssot__MultiselectResponseValueText__c`
- **Data Type:** TEXT
- **Description:** The response value when the question's data type is multiselect.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the assessment question response record.

### ParentAsmtQuestionVersionId

- **Field API Name:** `ssot__ParentAsmtQuestionVersionId__c`
- **Data Type:** TEXT
- **Description:** The parent assessment question version associated with the assessment question response.

### RespondentTimezoneText

- **Field API Name:** `ssot__RespondentTimezoneText__c`
- **Data Type:** TEXT
- **Description:** The auto-generated timezone of the respondent submitting the assessment response.

### ResponseDataTypeText

- **Field API Name:** `ssot__ResponseDataTypeText__c`
- **Data Type:** TEXT
- **Description:** The data type of the response value.

### ResponseText

- **Field API Name:** `ssot__ResponseText__c`
- **Data Type:** TEXT
- **Description:** Text based response for the question.

### ResponseValueBoolean

- **Field API Name:** `ssot__ResponseValueBoolean__c`
- **Data Type:** BOOLEAN
- **Description:** The response value when the question's data type is boolean.

### ResponseValueCurrency

- **Field API Name:** `ssot__ResponseValueCurrency__c`
- **Data Type:** DOUBLE
- **Description:** The response value when the question's data type is currency.

### ResponseValueDate

- **Field API Name:** `ssot__ResponseValueDate__c`
- **Data Type:** DATEONLY
- **Description:** The response value when the question's data type is date.

### ResponseValueDateTime

- **Field API Name:** `ssot__ResponseValueDateTime__c`
- **Data Type:** DATETIME
- **Description:** The response value when the question's data type is date time.

### ResponseValueDecimal

- **Field API Name:** `ssot__ResponseValueDecimal__c`
- **Data Type:** DOUBLE
- **Description:** The response value when the question's data type is decimal.

### ResponseValueInteger

- **Field API Name:** `ssot__ResponseValueInteger__c`
- **Data Type:** DOUBLE
- **Description:** The response value when the associated assessment question's data type is Integer.

### ResponseValueText

- **Field API Name:** `ssot__ResponseValueText__c`
- **Data Type:** TEXT
- **Description:** The response value in plain text.

### ResponseValueTime

- **Field API Name:** `ssot__ResponseValueTime__c`
- **Data Type:** DATETIME
- **Description:** The response value when the question's data type is time.
