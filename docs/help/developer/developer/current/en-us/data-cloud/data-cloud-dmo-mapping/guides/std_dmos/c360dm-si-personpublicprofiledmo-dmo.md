---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f306c742dc950d2cc0c11b8851f4189827a3c167288bb3283babb2ba8682e9f
title: Person Public Profile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personpublicprofiledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personpublicprofiledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cddb32f01bf8ca9bfd0fd5ac3bdefd3352609bd1284f11941bcdadbecde5488
products:
  - Data 360
---
# Person Public Profile DMO

## Object Properties

**Object API Name:** `ssot__PersonPublicProfile__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonPublicProfilePrefSetId** has a FOREIGNKEY relationship with the [Person Public Profile Preference Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personpublicprofileprefsetdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AboutMe](#aboutme)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Email](#email)
- [FirstPublishedDateTime](#firstpublisheddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_PersonPublicProfilePrefSetId](#kq_personpublicprofileprefsetid)
- [LocationText](#locationtext)
- [Name](#name)
- [PersonPublicProfilePrefSetId](#personpublicprofileprefsetid)
- [PhoneText](#phonetext)
- [PrimaryCredentialNameText](#primarycredentialnametext)
- [PrimaryCredentialType](#primarycredentialtype)
- [PrimaryCredentialYearText](#primarycredentialyeartext)
- [Pronouns](#pronouns)
- [UsageType](#usagetype)
- [WebsiteURL](#websiteurl)

### AboutMe

- **Field API Name:** `ssot__AboutMe__c`
- **Data Type:** TEXT
- **Description:** The person's about me description.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with the Person Public Profile.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Email

- **Field API Name:** `ssot__Email__c`
- **Data Type:** TEXT
- **Description:** The person's email address.

### FirstPublishedDateTime

- **Field API Name:** `ssot__FirstPublishedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When this profile was first published.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this PersonPublicProfile record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PersonPublicProfilePrefSetId

- **Field API Name:** `KQ_PersonPublicProfilePrefSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonPublicProfilePrefSetId

### LocationText

- **Field API Name:** `ssot__LocationText__c`
- **Data Type:** TEXT
- **Description:** The person's display location.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Person Public Profile.

### PersonPublicProfilePrefSetId

- **Field API Name:** `ssot__PersonPublicProfilePrefSetId__c`
- **Data Type:** TEXT
- **Description:** The preferences set by the user, which determine what information to show on their public profile.

### PhoneText

- **Field API Name:** `ssot__PhoneText__c`
- **Data Type:** TEXT
- **Description:** The person's phone number.

### PrimaryCredentialNameText

- **Field API Name:** `ssot__PrimaryCredentialNameText__c`
- **Data Type:** TEXT
- **Description:** The name of the primary credential record.

### PrimaryCredentialType

- **Field API Name:** `ssot__PrimaryCredentialType__c`
- **Data Type:** TEXT
- **Description:** The type of the primary credential record.

### PrimaryCredentialYearText

- **Field API Name:** `ssot__PrimaryCredentialYearText__c`
- **Data Type:** TEXT
- **Description:** The year of the primary credential record.

### Pronouns

- **Field API Name:** `ssot__Pronouns__c`
- **Data Type:** TEXT
- **Description:** The person's preferred pronouns.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The type of site that the sharing settings are applied to. Possible values include Alumni and Student.

### WebsiteURL

- **Field API Name:** `ssot__WebsiteURL__c`
- **Data Type:** TEXT
- **Description:** A website that's associated with the person.
