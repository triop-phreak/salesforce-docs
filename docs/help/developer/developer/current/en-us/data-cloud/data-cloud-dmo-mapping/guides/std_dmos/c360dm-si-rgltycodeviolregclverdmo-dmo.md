---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6008f261abb2763af0c0c06cbac9b86fb4c698e4488bb4bbd74a3f413ba612c4
title: Regulatory Code Viol Reg Clause Ver DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rgltycodeviolregclverdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rgltycodeviolregclverdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e22321265ef4ad6457e8cf9ec9464dbb79c59b4f4a62d712e492ffc661ae676a
products:
  - Data 360
---
# Regulatory Code Viol Reg Clause Ver DMO

## Object Properties

**Object API Name:** `ssot__RgltyCodeViolRegClVer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulatoryCodeViolation** has a FOREIGNKEY relationship with the [Regulatory Code Violation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeviolationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RegulatoryCodeViolation](#kq_regulatorycodeviolation)
- [Name](#name)
- [RegulationClauseVersion](#regulationclauseversion)
- [RegulatoryCodeViolation](#regulatorycodeviolation)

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
- **Description:** Required. A unique, system-generated identifier for this RgltyCodeViolRegClVer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulatoryCodeViolation

- **Field API Name:** `KQ_RegulatoryCodeViolation__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryCodeViolation

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Regulatory Code Violation Regulation Clause Version.

### RegulationClauseVersion

- **Field API Name:** `ssot__RegulationClauseVersion__c`
- **Data Type:** TEXT
- **Description:** The Regulation Clause Version associated with the record.

### RegulatoryCodeViolation

- **Field API Name:** `ssot__RegulatoryCodeViolation__c`
- **Data Type:** TEXT
- **Description:** The Regulatory Code Violation associated with the record.
