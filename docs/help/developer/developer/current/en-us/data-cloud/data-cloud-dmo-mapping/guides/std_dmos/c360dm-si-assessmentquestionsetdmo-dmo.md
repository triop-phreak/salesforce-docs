---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dca1de32de6a46458a8c7ad9192d1085ce49bf1d8fffa2787b7ccc45cbb695af
title: Assessment Question Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentquestionsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0223083ac54168a03dde524ed80516dfae650e60b1cb68817f4e4f47b17db6
products:
  - Data 360
---
# Assessment Question Set DMO

## Object Properties

**Object API Name:** `ssot__AssessmentQuestionSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [UniqueIdentifier](#uniqueidentifier)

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
- **Description:** Required. A unique, system-generated identifier for this AssessmentQuestionSet record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment question set.

### UniqueIdentifier

- **Field API Name:** `ssot__UniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique Identifier for the Assessment Question Set, If there is namesspace it is a combination of namespace and developer name else only the developer name.
