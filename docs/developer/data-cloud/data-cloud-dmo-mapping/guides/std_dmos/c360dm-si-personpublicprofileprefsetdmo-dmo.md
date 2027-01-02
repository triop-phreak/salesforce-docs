---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daf89920457ce036328fdf877beff2fdd0f3f4d0a5681bc199ba86a7d88b8c90
title: Person Public Profile Preference Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personpublicprofileprefsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personpublicprofileprefsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df0503bc7286024998cc51ac787379984cc84d279a43f8a44f007c45c2953a3
products:
  - Data 360
---
# Person Public Profile Preference Set DMO

## Object Properties

**Object API Name:** `ssot__PersonPublicProfilePrefSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [CanShareEmail](#canshareemail)
- [CanShareLocation](#cansharelocation)
- [CanSharePersonEducation](#cansharepersoneducation)
- [CanSharePersonEmployment](#cansharepersonemployment)
- [CanSharePhone](#cansharephone)
- [CanSharePronouns](#cansharepronouns)
- [CanShareWebsite](#cansharewebsite)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsProfilePublic](#isprofilepublic)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProfileVisibleDateTime](#profilevisibledatetime)
- [UsageType](#usagetype)

### CanShareEmail

- **Field API Name:** `ssot__CanShareEmail__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's email can be shared.

### CanShareLocation

- **Field API Name:** `ssot__CanShareLocation__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's location can be shared.

### CanSharePersonEducation

- **Field API Name:** `ssot__CanSharePersonEducation__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's person education can be shared.

### CanSharePersonEmployment

- **Field API Name:** `ssot__CanSharePersonEmployment__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's person employment can be shared.

### CanSharePhone

- **Field API Name:** `ssot__CanSharePhone__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's phone can be shared.

### CanSharePronouns

- **Field API Name:** `ssot__CanSharePronouns__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's pronouns can be shared.

### CanShareWebsite

- **Field API Name:** `ssot__CanShareWebsite__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile's website can be shared.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with the Person Public Profile Preference Set.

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
- **Description:** Required. A unique, system-generated identifier for this PersonPublicProfilePrefSet record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsProfilePublic

- **Field API Name:** `ssot__IsProfilePublic__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the profile can be shared.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Person Public Profile Preference Set.

### ProfileVisibleDateTime

- **Field API Name:** `ssot__ProfileVisibleDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the profile was last made visible.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The type of site that the sharing settings are applied to. Possible values include Alumni and Student.
