---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0e0b0d56d662c8b4e3c5204dd783db946bf3a43565975c870039cb97477d438
title: Benefit Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitapplicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitapplicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fec4b2de2eb6d44af8bae3e24d310bee1a16f92773de89915da9dc0bbf331d38
products:
  - Data 360
---
# Benefit Application DMO

## Object Properties

**Object API Name:** `ssot__BenefitApplication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Program Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programbenefitdmo-dmo.md) `Id` field.
- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **BusinessTypeId** has a FOREIGNKEY relationship with the [Business Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesstypedmo-dmo.md) `Id` field.
- **LicenseTypeId** has a FOREIGNKEY relationship with the [Regulatory Authorization Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.md) `Id` field.


## Fields

- [ApplicationId](#applicationid)
- [BenefitAssignmentId](#benefitassignmentid)
- [BenefitId](#benefitid)
- [BusinessTypeId](#businesstypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_BenefitAssignmentId](#kq_benefitassignmentid)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_BusinessTypeId](#kq_businesstypeid)
- [KQ_Id](#kq_id)
- [KQ_LicenseTypeId](#kq_licensetypeid)
- [LicenseTypeId](#licensetypeid)

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Application.

### BenefitAssignmentId

- **Field API Name:** `ssot__BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related benefit assignment for which the application is filed.

### BenefitId

- **Field API Name:** `ssot__BenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BusinessTypeId

- **Field API Name:** `BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** Business Activity with which the application is associated.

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
- **Description:** Required. A unique, system-generated identifier for this BenefitApplication record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_BenefitAssignmentId

- **Field API Name:** `KQ_BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentId

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_BusinessTypeId

- **Field API Name:** `KQ_BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LicenseTypeId

- **Field API Name:** `KQ_LicenseTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LicenseTypeId

### LicenseTypeId

- **Field API Name:** `LicenseTypeId__c`
- **Data Type:** TEXT
- **Description:** License/Permit type with which the application is associated with.
