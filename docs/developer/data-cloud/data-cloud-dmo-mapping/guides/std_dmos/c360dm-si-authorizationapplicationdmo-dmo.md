---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85f20822a3c0fb7525a97a2464a5151f8b22f5434ff5409c95f730c998e544b7
title: Authorization Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationapplicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationapplicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51f7e49899e0a36806dd07e81eca4e4d7cd78e437bd29ca8f8960721847d1421
products:
  - Data 360
---
# Authorization Application DMO

## Object Properties

**Object API Name:** `ssot__AuthorizationApplication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **RegulatoryAuthorityId** has a FOREIGNKEY relationship with the [Regulatory Authority DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthoritydmo-dmo.md) `Id` field.
- **BusinessTypeId** has a FOREIGNKEY relationship with the [Business Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesstypedmo-dmo.md) `Id` field.
- **SiteAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **RegulatoryAuthTypeId** has a FOREIGNKEY relationship with the [Regulatory Authorization Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.md) `Id` field.
- **PartyBusinessLicenseId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.


## Fields

- [AdditionalLocationDescription](#additionallocationdescription)
- [ApplicationId](#applicationid)
- [BusinessTypeId](#businesstypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_BusinessTypeId](#kq_businesstypeid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_PartyBusinessLicenseId](#kq_partybusinesslicenseid)
- [KQ_RegulatoryAuthorityId](#kq_regulatoryauthorityid)
- [KQ_RegulatoryAuthTypeId](#kq_regulatoryauthtypeid)
- [KQ_SiteAddressId](#kq_siteaddressid)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [PartyBusinessLicenseId](#partybusinesslicenseid)
- [RegulatoryAuthorityId](#regulatoryauthorityid)
- [RegulatoryAuthTypeId](#regulatoryauthtypeid)
- [SiteAddressId](#siteaddressid)
- [SubmissionType](#submissiontype)

### AdditionalLocationDescription

- **Field API Name:** `ssot__AdditionalLocationDescription__c`
- **Data Type:** TEXT
- **Description:** Additional Location Description.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Application.

### BusinessTypeId

- **Field API Name:** `ssot__BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Business Type of the application.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this AuthorizationApplication record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_BusinessTypeId

- **Field API Name:** `KQ_BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_PartyBusinessLicenseId

- **Field API Name:** `KQ_PartyBusinessLicenseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyBusinessLicenseId

### KQ_RegulatoryAuthorityId

- **Field API Name:** `KQ_RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthorityId

### KQ_RegulatoryAuthTypeId

- **Field API Name:** `KQ_RegulatoryAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthTypeId

### KQ_SiteAddressId

- **Field API Name:** `KQ_SiteAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteAddressId

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The AuthorizationApplication's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### PartyBusinessLicenseId

- **Field API Name:** `PartyBusinessLicenseId__c`
- **Data Type:** TEXT
- **Description:** Reference to the business license associated with the application.

### RegulatoryAuthorityId

- **Field API Name:** `ssot__RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Reference to the regulatory authority associated with the application.

### RegulatoryAuthTypeId

- **Field API Name:** `RegulatoryAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** License/Permit type with which the application is associated with.

### SiteAddressId

- **Field API Name:** `ssot__SiteAddressId__c`
- **Data Type:** TEXT
- **Description:** Reference to the address of the business location.

### SubmissionType

- **Field API Name:** `SubmissionType__c`
- **Data Type:** TEXT
- **Description:** Type of application - New or Renewal.
