---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ed79098d3f61d84cab7b25a205ab846c65bf6f24ae23d0e4fa55d220565b80b
title: Assessment Indicator Defined Value DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentindicatordefinedvaluedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatordefinedvaluedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231b00b9b215eb81765005afba4a183a9290571393cb9d24c49d6574b7c42ddf
products:
  - Data 360
---
# Assessment Indicator Defined Value DMO

## Object Properties

**Object API Name:** `ssot__AssessmentIndicatorDefinedValue__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssessmentIndicatorDefinitionId](#assessmentindicatordefinitionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrder](#displayorder)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ValueText](#valuetext)

### AssessmentIndicatorDefinitionId

- **Field API Name:** `ssot__AssessmentIndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The parent Assessment Indicator Definition for which possible values are defined.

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

### DisplayOrder

- **Field API Name:** `ssot__DisplayOrder__c`
- **Data Type:** DOUBLE
- **Description:** The sequence in which the assessment indicator value is displayed in the UI.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentIndicatorDefinedValue record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ValueText

- **Field API Name:** `ssot__ValueText__c`
- **Data Type:** TEXT
- **Description:** The value for the assessment indicator definition.
