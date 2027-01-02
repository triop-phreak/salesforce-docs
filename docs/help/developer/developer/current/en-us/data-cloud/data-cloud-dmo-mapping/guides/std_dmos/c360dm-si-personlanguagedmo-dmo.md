---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7323e8cf2dafb626bc20e38ff3f2f68e6ed63b66ce17a948d2a8dc2c366d4a9b
title: Person Language DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personlanguagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personlanguagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e467d241b3660a7f3182a66d66598522505a6df41ca2fefe6da5211fbc352b1f
products:
  - Data 360
---
# Person Language DMO

## Object Properties

**Object API Name:** `ssot__PersonLanguage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [Language](#language)
- [Name](#name)
- [RankNumber](#ranknumber)
- [SpokenProficiencyLevel](#spokenproficiencylevel)
- [WrittenProficiencyLevel](#writtenproficiencylevel)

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
- **Description:** Required. A unique, system-generated identifier for this PersonLanguage record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to party that can comprehend the language.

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

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** Reference to the language comprehended. For example, English, German.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A system-generated name for the PersonLanguage record.

### RankNumber

- **Field API Name:** `ssot__RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** The preference rank for a particular langauge for a particular person.

### SpokenProficiencyLevel

- **Field API Name:** `ssot__SpokenProficiencyLevel__c`
- **Data Type:** TEXT
- **Description:** How well the individual can speak the language.

### WrittenProficiencyLevel

- **Field API Name:** `ssot__WrittenProficiencyLevel__c`
- **Data Type:** TEXT
- **Description:** How well the individual can write the language.
