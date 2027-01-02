---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21148bac656f16634fa50c0a34ed3cb138e7409731bca0ba45db49be5c27d87f
title: Contact Point Digital Id DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointdigitaliddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointdigitaliddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5774114bfac2ddb89064c728915f8f8d82b75beadafcf08ae29e503351cb4884
products:
  - Data 360
---
# Contact Point Digital Id DMO

## Object Properties

**Object API Name:** `ssot__ContactPointDigitalId__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalIdType](#digitalidtype)
- [DigitalIdTypeAliasName](#digitalidtypealiasname)
- [DigitalIdValueText](#digitalidvaluetext)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)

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

### DigitalIdType

- **Field API Name:** `ssot__DigitalIdType__c`
- **Data Type:** TEXT
- **Description:** The type of tracking ID, which is defined by the issuer of the ContactPointDigitalId. Deprecated because, due to reference data maintenance plan, it cannot have RI.

### DigitalIdTypeAliasName

- **Field API Name:** `ssot__DigitalIdTypeAliasName__c`
- **Data Type:** TEXT
- **Description:** This field is logically a reference to a non-ID field on the custom object Digital Id Type Name, which stores client-specific names for digital Id. Example: both FB and fb for the Facebook digital Id type.

### DigitalIdValueText

- **Field API Name:** `ssot__DigitalIdValueText__c`
- **Data Type:** TEXT
- **Description:** A tracking ID assigned by platform such as Google or Meta.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPointDigitalId record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A person, who's name and identity may not be determined, for whom the digital Id was assigned.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId
