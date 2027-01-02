---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d022e4e2638f09ca296c5a1f5220655554c178368cc48ad110c9a582a914aa15
title: Violation Type Assessment Indicator DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-violationtypeassessmentinddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationtypeassessmentinddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e40e6d55794a83055b689bea364e12502398d8125e0a429fae346f10c0689803
products:
  - Data 360
---
# Violation Type Assessment Indicator DMO

## Object Properties

**Object API Name:** `ssot__ViolationTypeAssessmentInd__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ViolationTypeId** has a FOREIGNKEY relationship with the [Violation Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationtypedmo-dmo.md) `Id` field.
- **AssessmentIndicatorDefinitionId** has a FOREIGNKEY relationship with the [Assessment Indicator Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatordefinitiondmo-dmo.md) `Id` field.


## Fields

- [AssessmentIndicatorDefinitionId](#assessmentindicatordefinitionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentIndicatorDefinitionId](#kq_assessmentindicatordefinitionid)
- [KQ_Id](#kq_id)
- [KQ_ViolationTypeId](#kq_violationtypeid)
- [Name](#name)
- [ViolationTypeId](#violationtypeid)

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
- **Description:** Required. A unique, system-generated identifier for this ViolationTypeAssessmentInd record. Maximum size is 15 characters.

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

### KQ_ViolationTypeId

- **Field API Name:** `KQ_ViolationTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ViolationTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory code assessment indicator.

### ViolationTypeId

- **Field API Name:** `ssot__ViolationTypeId__c`
- **Data Type:** TEXT
- **Description:** Violation Type that's  associated with the assessment indicator definition.
