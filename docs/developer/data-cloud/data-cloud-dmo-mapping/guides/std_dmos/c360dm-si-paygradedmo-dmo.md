---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5070fd1742143529f154caf60747d95d9403552ab99cd25c9868c0e8437e205
title: Pay Grade DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paygradedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dec0bcf8ba54548c7b23a64f3a155350ce30fbf022383142fbf8ea1d9dfdbba7
products:
  - Data 360
---
# Pay Grade DMO

## Object Properties

**Object API Name:** `ssot__PayGrade__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeText](#codetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [ExternalReferenceUrl](#externalreferenceurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MaximumSalaryAmount](#maximumsalaryamount)
- [MinimumSalaryAmount](#minimumsalaryamount)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeText

- **Field API Name:** `ssot__CodeText__c`
- **Data Type:** TEXT
- **Description:** The code for the pay grade.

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
- **Description:** The description of the pay grade.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the pay grade is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the pay grade is no longer effective.

### ExternalReferenceUrl

- **Field API Name:** `ssot__ExternalReferenceUrl__c`
- **Data Type:** TEXT
- **Description:** The link to an external source of information about the pay grade.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PayGrade record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MaximumSalaryAmount

- **Field API Name:** `ssot__MaximumSalaryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum salary for the pay grade.

### MinimumSalaryAmount

- **Field API Name:** `ssot__MinimumSalaryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The minimum salary for the pay grade.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the pay grade.
