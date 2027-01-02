---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a307cc43e13b4cc5d1655dba1db4a4c8f29bbdbf6c07526e75f93e0dfe635f5b
title: Healthcare Practitioner Facility DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddc09d2710a8d174d4637609d908d57f0e763a21286a596a2a44f15411f50af3
products:
  - Data 360
---
# Healthcare Practitioner Facility DMO

## Object Properties

**Object API Name:** `ssot__HealthcarePractitionerFacility__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PractitionerId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ServiceTerritoryResourceId** has a FOREIGNKEY relationship with the [Service Territory Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceterritoryresourcedmo-dmo.md) `Id` field.
- **PractitionerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AssignmentEndDate](#assignmentenddate)
- [AssignmentStartDate](#assignmentstartdate)
- [AvailabilityExceptions](#availabilityexceptions)
- [AvailabilityStatusName](#availabilitystatusname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailAddress](#emailaddress)
- [GenderRestriction](#genderrestriction)
- [Has24x7Service](#has24x7service)
- [HealthcareFacilityId](#healthcarefacilityid)
- [HealthcareProviderId](#healthcareproviderid)
- [HighestValidAge](#highestvalidage)
- [Id](#id)
- [InitialStartDate](#initialstartdate)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsDirectoryPrint](#isdirectoryprint)
- [IsPrimaryCarePhysician](#isprimarycarephysician)
- [IsPrimaryFacility](#isprimaryfacility)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_Id](#kq_id)
- [KQ_PractitionerId](#kq_practitionerid)
- [KQ_ServiceTerritoryResourceId](#kq_serviceterritoryresourceid)
- [LastReferencedDate](#lastreferenceddate)
- [LowestValidAge](#lowestvalidage)
- [MedicalStatusCategoryName](#medicalstatuscategoryname)
- [MobilePhoneNumber](#mobilephonenumber)
- [OperatingHoursId](#operatinghoursid)
- [PhoneNumber](#phonenumber)
- [PracticeTypeName](#practicetypename)
- [PractitionerId](#practitionerid)
- [PractitionerObject](#practitionerobject)
- [ServiceTerritoryResourceId](#serviceterritoryresourceid)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModified](#sourcesystemmodified)
- [SsaCountyCode](#ssacountycode)
- [TerminationDate](#terminationdate)
- [TerminationReason](#terminationreason)
- [TerminationRequestedById](#terminationrequestedbyid)

### AssignmentEndDate

- **Field API Name:** `ssot__AssignmentEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this practitioner facility is no longer effective.

### AssignmentStartDate

- **Field API Name:** `ssot__AssignmentStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date from when a Practitioner effectively available in a healthcare facility.

### AvailabilityExceptions

- **Field API Name:** `ssot__AvailabilityExceptions__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the availability exceptions.

### AvailabilityStatusName

- **Field API Name:** `ssot__AvailabilityStatusName__c`
- **Data Type:** TEXT
- **Description:** Availability status of a Practitioner at a healthcare facility. For example, Not Available, On Staff.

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

### EmailAddress

- **Field API Name:** `ssot__EmailAddress__c`
- **Data Type:** TEXT
- **Description:** Email of Practitioner at a specific Healthcare Facility.

### GenderRestriction

- **Field API Name:** `ssot__GenderRestriction__c`
- **Data Type:** TEXT
- **Description:** Whether physician sees patients of a specific gender.

### Has24x7Service

- **Field API Name:** `ssot__Has24x7Service__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this facility is available 24X7.

### HealthcareFacilityId

- **Field API Name:** `ssot__HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Healthcare Location.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Healthcare Provider.

### HighestValidAge

- **Field API Name:** `ssot__HighestValidAge__c`
- **Data Type:** DOUBLE
- **Description:** The highest age of patients that the practitioner sees at this facility.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcarePractitionerFacility record. Maximum size is 36 characters.

### InitialStartDate

- **Field API Name:** `ssot__InitialStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date the practitioner started at this facility.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### IsDirectoryPrint

- **Field API Name:** `ssot__IsDirectoryPrint__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this facility is displayed in an online or printed directory.

### IsPrimaryCarePhysician

- **Field API Name:** `ssot__IsPrimaryCarePhysician__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the practitioner provides primary care services at this facility.

### IsPrimaryFacility

- **Field API Name:** `ssot__IsPrimaryFacility__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the facility is the primary facility for the practitioner.

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PractitionerId

- **Field API Name:** `KQ_PractitionerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PractitionerId

### KQ_ServiceTerritoryResourceId

- **Field API Name:** `KQ_ServiceTerritoryResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceTerritoryResourceId

### LastReferencedDate

- **Field API Name:** `ssot__LastReferencedDate__c`
- **Data Type:** DATETIME
- **Description:** The timestamp for when the current user last viewed a record related to this record.

### LowestValidAge

- **Field API Name:** `ssot__LowestValidAge__c`
- **Data Type:** DOUBLE
- **Description:** The lowest age of patients that the practitioner sees at this facility.

### MedicalStatusCategoryName

- **Field API Name:** `ssot__MedicalStatusCategoryName__c`
- **Data Type:** TEXT
- **Description:** Category of Medical Status at a healthcare facility. For example, honorary, temporary.

### MobilePhoneNumber

- **Field API Name:** `ssot__MobilePhoneNumber__c`
- **Data Type:** TEXT
- **Description:** Mobile number of Practitioner at a specific Healthcare Facility.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** The operting hours of the practitioner facility.

### PhoneNumber

- **Field API Name:** `ssot__PhoneNumber__c`
- **Data Type:** TEXT
- **Description:** Phone number of Practitioner at a specific Healthcare Facility.

### PracticeTypeName

- **Field API Name:** `ssot__PracticeTypeName__c`
- **Data Type:** TEXT
- **Description:** Type of practice such as Solo Practice, Group Practice.

### PractitionerId

- **Field API Name:** `ssot__PractitionerId__c`
- **Data Type:** TEXT
- **Description:** The record id of the practitioner associated with this facility.

### PractitionerObject

- **Field API Name:** `ssot__PractitionerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the practitioner record id.

### ServiceTerritoryResourceId

- **Field API Name:** `ssot__ServiceTerritoryResourceId__c`
- **Data Type:** TEXT
- **Description:** The service territory member associated with the record.

### SourceSystem

- **Field API Name:** `ssot__SourceSystem__c`
- **Data Type:** TEXT
- **Description:** System from which this request was sourced.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the system from which the request was sourced.

### SourceSystemModified

- **Field API Name:** `ssot__SourceSystemModified__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of the most recent update from the source system.

### SsaCountyCode

- **Field API Name:** `ssot__SsaCountyCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ssa county code.

### TerminationDate

- **Field API Name:** `ssot__TerminationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date the practitioner stopped working at this facility.

### TerminationReason

- **Field API Name:** `ssot__TerminationReason__c`
- **Data Type:** TEXT
- **Description:** Reason the practitioner facility is no longer current.

### TerminationRequestedById

- **Field API Name:** `ssot__TerminationRequestedById__c`
- **Data Type:** TEXT
- **Description:** The user who has requested the termination of practitioner w.r.t. facility.
