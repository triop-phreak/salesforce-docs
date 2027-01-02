---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74e1b615cb6bfb4f5be6ad5970115566da52ba2768eb578544d6b947d0ee2dc3
title: Regulatory Authorization Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatoryauthorizationtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcc8023e23c2083045e9894fc952c8b919b9a8c557982babc60f8515623aa45e
products:
  - Data 360
---
# Regulatory Authorization Type DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryAuthorizationType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IssuingDepartmentId** has a FOREIGNKEY relationship with the [Regulatory Authority DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthoritydmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationType](#durationtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuingDepartmentId](#issuingdepartmentid)
- [JurisdictionName](#jurisdictionname)
- [KQ_Id](#kq_id)
- [KQ_IssuingDepartmentId](#kq_issuingdepartmentid)
- [KQ_OwnerId](#kq_ownerid)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ProcessingDurationText](#processingdurationtext)
- [RegulatoryAuthCategory](#regulatoryauthcategory)
- [RegulatoryAuthCode](#regulatoryauthcode)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the license/permit.

### DurationType

- **Field API Name:** `ssot__DurationType__c`
- **Data Type:** TEXT
- **Description:** Type of Duration. Example: Hour, Day, Month.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulatoryAuthorizationType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuingDepartmentId

- **Field API Name:** `ssot__IssuingDepartmentId__c`
- **Data Type:** TEXT
- **Description:** Department that's sues the permit.

### JurisdictionName

- **Field API Name:** `ssot__JurisdictionName__c`
- **Data Type:** TEXT
- **Description:** Jurisdiction to which the authorization has to be applied for.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuingDepartmentId

- **Field API Name:** `KQ_IssuingDepartmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingDepartmentId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory authorization type.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The RegulatoryAuthorizationType's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ProcessingDurationText

- **Field API Name:** `ssot__ProcessingDurationText__c`
- **Data Type:** TEXT
- **Description:** The text content for the processing duration of the regulatory authorization type. Maximum size is 255 characters.

### RegulatoryAuthCategory

- **Field API Name:** `ssot__RegulatoryAuthCategory__c`
- **Data Type:** TEXT
- **Description:** Type of Authorization: License or Permit.

### RegulatoryAuthCode

- **Field API Name:** `ssot__RegulatoryAuthCode__c`
- **Data Type:** TEXT
- **Description:** RegulatoryAuthCode of the license/permit. Ex- License, Permit.
