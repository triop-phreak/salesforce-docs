---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aacca81acf62db6d8cffb0c55e80ed10cb448df05ce3a48efb77e43277c48558
title: Regulatory Code Assessment Indicator DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatorycodeassessmentinddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeassessmentinddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4217ca74b21ba8bce95b2e92dc23bf4dfeed65355a1c38fc8b43129ddb00a8e
products:
  - Data 360
---
# Regulatory Code Assessment Indicator DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryCodeAssessmentInd__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentIndicatorDefinitionId** has a FOREIGNKEY relationship with the [Assessment Indicator Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatordefinitiondmo-dmo.md) `Id` field.
- **RegulatoryCodeId** has a FOREIGNKEY relationship with the [Regulatory Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodedmo-dmo.md) `Id` field.


## Fields

- [AssessmentIndicatorDefinitionId](#assessmentindicatordefinitionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentIndicatorDefinitionId](#kq_assessmentindicatordefinitionid)
- [KQ_Id](#kq_id)
- [KQ_RegulatoryCodeId](#kq_regulatorycodeid)
- [Name](#name)
- [RegulatoryCodeId](#regulatorycodeid)

### AssessmentIndicatorDefinitionId

- **Field API Name:** `ssot__AssessmentIndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Assessment indicator definition that's  associated with the regulatory code.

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
- **Description:** Required. A unique, system-generated identifier for this RegulatoryCodeAssessmentInd record. Maximum size is 15 characters.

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

### KQ_RegulatoryCodeId

- **Field API Name:** `KQ_RegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryCodeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory code assessment indicator.

### RegulatoryCodeId

- **Field API Name:** `ssot__RegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Regulatory code that's  associated with the assessment indicator definition.
