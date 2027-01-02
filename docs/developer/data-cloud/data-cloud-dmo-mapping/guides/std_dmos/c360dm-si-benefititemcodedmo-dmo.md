---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72196c838b9332155599969f17027ea9313d31bc86f88a021761fa743b91af56
title: Benefit Item Code DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefititemcodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefititemcodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44db75ed231f9fe88cc9effb7246162e6ab9ea753c93ecfbfc9153eb3951f0da
products:
  - Data 360
---
# Benefit Item Code DMO

## Object Properties

**Object API Name:** `ssot__BenefitItemCode__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceItemCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ReferenceItemCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_ReferenceItemCodeId](#kq_referenceitemcodeid)
- [Name](#name)
- [ReferenceItemCodeId](#referenceitemcodeid)
- [ReferenceItemCodeObject](#referenceitemcodeobject)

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
- **Description:** Required. A unique, system-generated identifier for this BenefitItemCode record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the benefit code set bundle is is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceItemCodeId

- **Field API Name:** `KQ_ReferenceItemCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceItemCodeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit code set bundle.

### ReferenceItemCodeId

- **Field API Name:** `ssot__ReferenceItemCodeId__c`
- **Data Type:** TEXT
- **Description:** The code set or code set bundle associated with the benefit item code.

### ReferenceItemCodeObject

- **Field API Name:** `ssot__ReferenceItemCodeObject__c`
- **Data Type:** TEXT
- **Description:** The name of the reference item code object. For example, Codeset, CodesetBundle.
