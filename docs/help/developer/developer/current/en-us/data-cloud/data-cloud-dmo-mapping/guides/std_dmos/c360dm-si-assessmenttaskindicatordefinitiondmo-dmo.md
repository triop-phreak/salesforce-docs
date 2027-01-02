---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9772cb95fe1bf981213bb1196ccb147ec06f11bdacc5b6a1ac36aea5f03e3aa
title: Assessment Task Indicator Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmenttaskindicatordefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmenttaskindicatordefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8305d05b345de9249a0acff451431596d4c79053ef51eaa3894c608af8ef5e9
products:
  - Data 360
---
# Assessment Task Indicator Definition DMO

## Object Properties

**Object API Name:** `ssot__AssessmentTaskIndicatorDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssessmentIndicatorDefinitionId](#assessmentindicatordefinitionid)
- [AssessmentTaskDefinitionId](#assessmenttaskdefinitionid)
- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [HasScore](#hasscore)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsMandatory](#ismandatory)
- [IsProductRelevant](#isproductrelevant)
- [KQ_Id](#kq_id)
- [MeasureLevelId](#measurelevelid)
- [Name](#name)
- [SequenceNumber](#sequencenumber)

### AssessmentIndicatorDefinitionId

- **Field API Name:** `ssot__AssessmentIndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The assessment indicator definition that's  associated with the assessment task.

### AssessmentTaskDefinitionId

- **Field API Name:** `ssot__AssessmentTaskDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The assessment task that's  associated with the assessment indicator definition.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which assessment task indicator definition record belongs.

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
- **Description:** Description of the record.

### HasScore

- **Field API Name:** `ssot__HasScore__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the question is score relevant.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentTaskIndicatorDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsMandatory

- **Field API Name:** `ssot__IsMandatory__c`
- **Data Type:** BOOLEAN
- **Description:** Whether respective question or survey that must be answered during the call execution.

### IsProductRelevant

- **Field API Name:** `ssot__IsProductRelevant__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the indicator is applicable for product.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MeasureLevelId

- **Field API Name:** `ssot__MeasureLevelId__c`
- **Data Type:** TEXT
- **Description:** The level for which the indicator is measured. For example, Store, In-Store Location.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment task indicator definition.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Sequence of the assessment task definitions.
