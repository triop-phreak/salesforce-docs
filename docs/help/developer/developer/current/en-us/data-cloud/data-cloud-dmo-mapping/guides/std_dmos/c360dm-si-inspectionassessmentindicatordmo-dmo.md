---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcc236205976ad0699f997211957267aa13ff9680bb2be39ce3aaf77181affa7
title: Inspection Assessment Indicator DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inspectionassessmentindicatordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inspectionassessmentindicatordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbf1d811435aa3723ac1fbaeff693a858caf8a71b20c1caf980456c6fc92ae87
products:
  - Data 360
---
# Inspection Assessment Indicator DMO

## Object Properties

**Object API Name:** `ssot__InspectionAssessmentIndicator__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentIndicatorDefinitionId** has a FOREIGNKEY relationship with the [Assessment Indicator Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatordefinitiondmo-dmo.md) `Id` field.


## Fields

- [AssessmentIndicatorDefinitionId](#assessmentindicatordefinitionid)
- [AssessmentIndicatorResult](#assessmentindicatorresult)
- [AssessmentTaskId](#assessmenttaskid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrderNumber](#displayordernumber)
- [FieldResponseDateTime](#fieldresponsedatetime)
- [FieldResponseDecimalNumber](#fieldresponsedecimalnumber)
- [FieldResponseIntegerNumber](#fieldresponseintegernumber)
- [FieldResponsePercentage](#fieldresponsepercentage)
- [FieldResponseText](#fieldresponsetext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentIndicatorDefinitionId](#kq_assessmentindicatordefinitionid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AssessmentIndicatorDefinitionId

- **Field API Name:** `ssot__AssessmentIndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Id of the assessment indicator definition.

### AssessmentIndicatorResult

- **Field API Name:** `ssot__AssessmentIndicatorResult__c`
- **Data Type:** TEXT
- **Description:** Compliance result of the assessment indicator. For example, Pass, Fail.

### AssessmentTaskId

- **Field API Name:** `ssot__AssessmentTaskId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent assessment task.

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

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Sequence in which the inspection visit must be displayed.

### FieldResponseDateTime

- **Field API Name:** `ssot__FieldResponseDateTime__c`
- **Data Type:** DATETIME
- **Description:** DateTime response of the assessment indicator.

### FieldResponseDecimalNumber

- **Field API Name:** `ssot__FieldResponseDecimalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Decimal response of the assessment indicator.

### FieldResponseIntegerNumber

- **Field API Name:** `ssot__FieldResponseIntegerNumber__c`
- **Data Type:** DOUBLE
- **Description:** Number response of the assessment indicator.

### FieldResponsePercentage

- **Field API Name:** `ssot__FieldResponsePercentage__c`
- **Data Type:** DOUBLE
- **Description:** Percentage response of the assessment indicator.

### FieldResponseText

- **Field API Name:** `ssot__FieldResponseText__c`
- **Data Type:** TEXT
- **Description:** Text response of the assessment indicator.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InspectionAssessmentIndicator record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentIndicatorDefinitionId

- **Field API Name:** `KQ_AssessmentIndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentIndicatorDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the inspection assessment indicator.
