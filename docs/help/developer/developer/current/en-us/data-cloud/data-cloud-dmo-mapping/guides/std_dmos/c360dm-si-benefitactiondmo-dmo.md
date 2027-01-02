---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 877ec987133f7e6ad9696cf4be6b1f43baf03de7bce9c87fd14ebb2170b30a7b
title: Benefit Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 324a225c4186af8d541ff29f9d62bf47b00b36a1722a3899aadf6f3300383f74
products:
  - Data 360
---
# Benefit Action DMO

Actions such as creating a service entitlement that can be triggered automatically when a loyalty program benefit is assigned to a program member.

## Object Properties

**Object API Name:** `ssot__BenefitAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BenefitActionProcessTypeId](#benefitactionprocesstypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsBenefitExpirationAllowed](#isbenefitexpirationallowed)
- [IsBenefitUpdateAllowed](#isbenefitupdateallowed)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)

### BenefitActionProcessTypeId

- **Field API Name:** `ssot__BenefitActionProcessTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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
- **Description:** Description of a Benefit Action.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitAction record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBenefitExpirationAllowed

- **Field API Name:** `ssot__IsBenefitExpirationAllowed__c`
- **Data Type:** TEXT
- **Description:** True if the benefit action process can set benefits to expire for the program.

### IsBenefitUpdateAllowed

- **Field API Name:** `ssot__IsBenefitUpdateAllowed__c`
- **Data Type:** TEXT
- **Description:** True if the benefit action process can update program benefits.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.
