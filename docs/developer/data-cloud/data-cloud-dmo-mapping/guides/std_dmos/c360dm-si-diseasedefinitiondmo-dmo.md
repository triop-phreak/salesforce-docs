---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4861b5daa88bae4bf483e63be982458d9d2e4d91d8c38666ac95bd2727830b23
title: Disease Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diseasedefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseasedefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3335604124d8a2e7bccdc9019a24f1b3c88afbf329b98dfcd221a31343bc534a
products:
  - Data 360
---
# Disease Definition DMO

## Object Properties

**Object API Name:** `ssot__DiseaseDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActivationDate](#activationdate)
- [AuthorityReportingLevel](#authorityreportinglevel)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalDescription](#clinicaldescription)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpirationDate](#expirationdate)
- [HealthConditionDefinitionId](#healthconditiondefinitionid)
- [IcdCodeId](#icdcodeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsHighRisk](#ishighrisk)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Status](#status)
- [SummaryText](#summarytext)
- [Type](#type)

### ActivationDate

- **Field API Name:** `ssot__ActivationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the disease definition becomes active.

### AuthorityReportingLevel

- **Field API Name:** `ssot__AuthorityReportingLevel__c`
- **Data Type:** TEXT
- **Description:** The scope for reporting the disease, such as at the state, national, or global level.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalDescription

- **Field API Name:** `ssot__ClinicalDescription__c`
- **Data Type:** TEXT
- **Description:** A clinical description of the disease definition that details the initial symptoms or physical and clinical findings.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** Additional details related to the disease definition.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpirationDate

- **Field API Name:** `ssot__ExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** The expiration date of disease definition.

### HealthConditionDefinitionId

- **Field API Name:** `ssot__HealthConditionDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The parent problem definition associated with the disease definiton.

### IcdCodeId

- **Field API Name:** `ssot__IcdCodeId__c`
- **Data Type:** TEXT
- **Description:** The International Classification of Diseases (ICD) code set bundle associated with the disease definition.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiseaseDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsHighRisk

- **Field API Name:** `ssot__IsHighRisk__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the disease is high risk (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the disease.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the disease definition, such as draft or active.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** The summary of the disease definition.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of disease definition, such as respiratory, STI, or foodborne.
