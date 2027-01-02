---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68e364fe01ecda8ca39825b874d88244cc6b11bc84bb2d21c7d50e35ae617d12
title: Suggested Assessment Reason DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-suggestedassessmentreasondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-suggestedassessmentreasondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64315d9e4059049ee9fdbe61d4ef8b7b7838d07a9cd324e51059d22cbb0b9367
products:
  - Data 360
---
# Suggested Assessment Reason DMO

## Object Properties

**Object API Name:** `ssot__SuggestedAssessmentReason__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PrimaryAsmtQuestionResponseId** has a FOREIGNKEY relationship with the [Assessment Question Response DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionresponsedmo-dmo.md) `Id` field.
- **SuggestedAssessmentDefId** has a FOREIGNKEY relationship with the [Suggested Assessment Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-suggestedassessmentdefinitiondmo-dmo.md) `Id` field.
- **PrimaryAssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PrimaryAsmtQuestionResponseId](#kq_primaryasmtquestionresponseid)
- [KQ_PrimaryAssessmentId](#kq_primaryassessmentid)
- [KQ_SuggestedAssessmentDefId](#kq_suggestedassessmentdefid)
- [Name](#name)
- [PrimaryAsmtQuestionResponseId](#primaryasmtquestionresponseid)
- [PrimaryAssessmentId](#primaryassessmentid)
- [SuggestedAssessmentDefId](#suggestedassessmentdefid)
- [SuggestionSourceType](#suggestionsourcetype)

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
- **Description:** Required. A unique, system-generated identifier for this SuggestedAssessmentReason record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PrimaryAsmtQuestionResponseId

- **Field API Name:** `KQ_PrimaryAsmtQuestionResponseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryAsmtQuestionResponseId

### KQ_PrimaryAssessmentId

- **Field API Name:** `KQ_PrimaryAssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryAssessmentId

### KQ_SuggestedAssessmentDefId

- **Field API Name:** `KQ_SuggestedAssessmentDefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SuggestedAssessmentDefId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the suggested assessment reason.

### PrimaryAsmtQuestionResponseId

- **Field API Name:** `ssot__PrimaryAsmtQuestionResponseId__c`
- **Data Type:** TEXT
- **Description:** Reference to the response value in the primary assessment that triggered the suggested assessment.

### PrimaryAssessmentId

- **Field API Name:** `ssot__PrimaryAssessmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the primary asssessment from which a suggested assessment was triggered.

### SuggestedAssessmentDefId

- **Field API Name:** `ssot__SuggestedAssessmentDefId__c`
- **Data Type:** TEXT
- **Description:** Reference to the suggested assessment associated with the suggested assessment reason.

### SuggestionSourceType

- **Field API Name:** `ssot__SuggestionSourceType__c`
- **Data Type:** TEXT
- **Description:** The source of the logic by which an assessment was suggested.
