---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd09a35710992ba228eca6f712c2de937ff63dc90404434d10ee0bf1f8d7d6a9
title: Assessment Indicator Value DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentindicatorvaluedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatorvaluedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8904e819e991398a1158626ae0ab33600a044e7e24511f8c4f198a61ad65953e
products:
  - Data 360
---
# Assessment Indicator Value DMO

## Object Properties

**Object API Name:** `ssot__AssessmentIndicatorValue__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentIndicatorDefinedValueId** has a FOREIGNKEY relationship with the [Assessment Indicator Defined Value DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatordefinedvaluedmo-dmo.md) `Id` field.
- **SourceContextId** has a FOREIGNKEY relationship with the [Retail Visit KPI DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-retailvisitkpidmo-dmo.md) `Id` field.
- **SourceContextId** has a FOREIGNKEY relationship with the [Inspection Assessment Indicator DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inspectionassessmentindicatordmo-dmo.md) `Id` field.


## Fields

- [AssessmentIndicatorDefinedValueId](#assessmentindicatordefinedvalueid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentIndicatorDefinedValueId](#kq_assessmentindicatordefinedvalueid)
- [KQ_Id](#kq_id)
- [KQ_SourceContextId](#kq_sourcecontextid)
- [Name](#name)
- [SourceContextId](#sourcecontextid)
- [SourceContextObject](#sourcecontextobject)

### AssessmentIndicatorDefinedValueId

- **Field API Name:** `ssot__AssessmentIndicatorDefinedValueId__c`
- **Data Type:** TEXT
- **Description:** The expected and the actual values (captured by field reps) for the assessment indicator definition.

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
- **Description:** Required. A unique, system-generated identifier for this AssessmentIndicatorValue record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentIndicatorDefinedValueId

- **Field API Name:** `KQ_AssessmentIndicatorDefinedValueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentIndicatorDefinedValueId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceContextId

- **Field API Name:** `KQ_SourceContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceContextId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the assessment indicator value.

### SourceContextId

- **Field API Name:** `ssot__SourceContextId__c`
- **Data Type:** TEXT
- **Description:** Reference to the source context object.

### SourceContextObject

- **Field API Name:** `ssot__SourceContextObject__c`
- **Data Type:** TEXT
- **Description:** Name of the source context object. For example, InspectionAssessmentIndicator, RetailStoreKPI.
