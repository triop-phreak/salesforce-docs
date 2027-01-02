---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 770332b7a307d0d674e3c323096ca77a98a517b39fcae81a529c82b5a4a12694
title: Person Name DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personnamedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personnamedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8724460304a23a702e08a464ae840ea62c8293c70766294627baf2ec97afba82
products:
  - Data 360
---
# Person Name DMO

## Object Properties

**Object API Name:** `ssot__PersonName__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [BeginEffectiveDate](#begineffectivedate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndEffectiveDate](#endeffectivedate)
- [FirstName](#firstname)
- [FullName](#fullname)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimary](#isprimary)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LastName](#lastname)
- [MiddleName](#middlename)
- [NameUsageType](#nameusagetype)
- [Prefix](#prefix)
- [SecondLastName](#secondlastname)
- [SuffixName](#suffixname)

### BeginEffectiveDate

- **Field API Name:** `ssot__BeginEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The first date when this name was active for the Individual.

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

### EndEffectiveDate

- **Field API Name:** `ssot__EndEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date when this name was active for the Individual.

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** First name of person. For example, Jane.

### FullName

- **Field API Name:** `ssot__FullName__c`
- **Data Type:** TEXT
- **Description:** The full name of a person. For example, Jane Mary-Ann Doe.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonName record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** the person to whom the name belongs.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimary

- **Field API Name:** `ssot__IsPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the name is the person's primary name.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** Last/family name (in most cultures the last/sure name) of person. For example, Doe.

### MiddleName

- **Field API Name:** `ssot__MiddleName__c`
- **Data Type:** TEXT
- **Description:** Middle name of person. For example, Mary-Ann.

### NameUsageType

- **Field API Name:** `ssot__NameUsageType__c`
- **Data Type:** TEXT
- **Description:** The usage context of the name.

### Prefix

- **Field API Name:** `ssot__Prefix__c`
- **Data Type:** TEXT
- **Description:** The prefix of the person's name.

### SecondLastName

- **Field API Name:** `ssot__SecondLastName__c`
- **Data Type:** TEXT
- **Description:** Second last name. For example, in hispanic may be mothers last name. For example, Roe.

### SuffixName

- **Field API Name:** `ssot__SuffixName__c`
- **Data Type:** TEXT
- **Description:** Suffix of a name. For example, Jr, Sr, III.
