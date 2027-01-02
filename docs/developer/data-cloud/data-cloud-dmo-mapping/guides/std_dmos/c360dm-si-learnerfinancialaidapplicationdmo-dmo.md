---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32f91dd93e3a4b2009d75d73621983851685c8c2693de52c5c69b5814885cfa5
title: Learner Financial Aid Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerfinancialaidapplicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerfinancialaidapplicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bda30efb0632cb44d2da79156f606349ae8ff15e5f18ebb063974b5b8c4dbb8
products:
  - Data 360
---
# Learner Financial Aid Application DMO

The Learner Financial Aid Application DMO represents an application that a learner has submitted for the purpose of financial aid such as a scholarship, loan, or grant application, or the Free Application for Student Aid (FAFSA).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LearnerFinancialAidApplication_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.


## Fields

- [ApplicationId](#applicationid)
- [AwardYear](#awardyear)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CitizenshipStatus](#citizenshipstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalId](#externalid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsVerificationSelected](#isverificationselected)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LearnerFinancialAidApplicationName](#learnerfinancialaidapplicationname)
- [StudentAidIndex](#studentaidindex)
- [Type](#type)
- [VerificationTrackingGroup](#verificationtrackinggroup)
- [VerifiedDate](#verifieddate)

### ApplicationId

- **Field API Name:** `ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The reference ID to the application that's associated with the learner financial aid application.

### AwardYear

- **Field API Name:** `AwardYear__c`
- **Data Type:** TEXT
- **Description:** The award year that's associated with the learner financial aid application.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CitizenshipStatus

- **Field API Name:** `CitizenshipStatus__c`
- **Data Type:** TEXT
- **Description:** The learner's citizenship status.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalId

- **Field API Name:** `ExternalId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the application in an external system.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference ID to the individual learner that's associated with the learner financial aid application.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsVerificationSelected

- **Field API Name:** `IsVerificationSelected__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the learner financial aid application was selected for a mandatory audit.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### LearnerFinancialAidApplicationName

- **Field API Name:** `LearnerFinancialAidApplicationName__c`
- **Data Type:** TEXT
- **Description:** The name of the learner financial aid application.

### StudentAidIndex

- **Field API Name:** `StudentAidIndex__c`
- **Data Type:** DOUBLE
- **Description:** The formula-derived student aid index (SAI) for the learner.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of learner financial aid application.

### VerificationTrackingGroup

- **Field API Name:** `VerificationTrackingGroup__c`
- **Data Type:** TEXT
- **Description:** The code assigned by the Department of Education when a learner's application is selected for a mandatory audit that indicates the focus of the audit.

### VerifiedDate

- **Field API Name:** `VerifiedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the application was verified.
