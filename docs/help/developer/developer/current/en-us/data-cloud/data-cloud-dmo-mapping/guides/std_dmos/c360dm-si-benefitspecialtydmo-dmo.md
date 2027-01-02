---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1126046402315a8a7f4f03b50950ad8c9750e1e00aa1db4409e2e86ad9b1c6b5
title: Benefit Specialty DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitspecialtydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitspecialtydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9c28f24ea383e324c833374393d3e95226c805ae088fa4ed584c22acdc86aee
products:
  - Data 360
---
# Benefit Specialty DMO

## Object Properties

**Object API Name:** `ssot__BenefitSpecialty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.
- **CareSpecialtyId** has a FOREIGNKEY relationship with the [Care Specialty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carespecialtydmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [CareSpecialtyId](#carespecialtyid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_CareSpecialtyId](#kq_carespecialtyid)
- [KQ_Id](#kq_id)
- [Name](#name)

### BenefitId

- **Field API Name:** `ssot__BenefitId__c`
- **Data Type:** TEXT
- **Description:** The benefit associated with the benefit specialty record.

### CareSpecialtyId

- **Field API Name:** `ssot__CareSpecialtyId__c`
- **Data Type:** TEXT
- **Description:** The care specialty associated with the benefit specialty record.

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
- **Description:** Required. A unique, system-generated identifier for this BenefitSpecialty record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active or not.

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_CareSpecialtyId

- **Field API Name:** `KQ_CareSpecialtyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareSpecialtyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit specialty.
