---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 681fb8740e41d0c12a44b8150f0a1eece004ee8be6bbf9d9d203231ffd248cf1
title: Constituent Role DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-constituentroledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-constituentroledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29dfa33e52e11b6467383839b3fadd2f888dcbc63f4275a7ce1896bd0980865f
products:
  - Data 360
---
# Constituent Role DMO

## Object Properties

**Object API Name:** `ssot__ConstituentRole__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InstitutionId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PersonId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ContextRecordId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContextRecordId](#contextrecordid)
- [ContextRecordObject](#contextrecordobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InstitutionId](#institutionid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContextRecordId](#kq_contextrecordid)
- [KQ_Id](#kq_id)
- [KQ_InstitutionId](#kq_institutionid)
- [KQ_PersonId](#kq_personid)
- [Name](#name)
- [PersonId](#personid)
- [RoleType](#roletype)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContextRecordId

- **Field API Name:** `ssot__ContextRecordId__c`
- **Data Type:** TEXT
- **Description:** The record of the context that's associated with the constituent.

### ContextRecordObject

- **Field API Name:** `ssot__ContextRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object of the record of the context that's associated with the constituent.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DescriptionText

- **Field API Name:** `ssot__DescriptionText__c`
- **Data Type:** TEXT
- **Description:** The short description of the constituent's role in the system.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date in which this role was active.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The first date in which this role was active.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ConstituentRole record. Maximum size is 15 characters.

### InstitutionId

- **Field API Name:** `ssot__InstitutionId__c`
- **Data Type:** TEXT
- **Description:** The institution's account related to the constituent role.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContextRecordId

- **Field API Name:** `KQ_ContextRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContextRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InstitutionId

- **Field API Name:** `KQ_InstitutionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InstitutionId

### KQ_PersonId

- **Field API Name:** `KQ_PersonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Constituent Role.

### PersonId

- **Field API Name:** `ssot__PersonId__c`
- **Data Type:** TEXT
- **Description:** The individual associated with the constituent role.

### RoleType

- **Field API Name:** `ssot__RoleType__c`
- **Data Type:** TEXT
- **Description:** The type of constituent role.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the constituent role.
