---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36e92d96044c5e689460faed86240354d94d570f82ed57a9c02bfd6ffd0081fe
title: Employment Offer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employmentofferdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employmentofferdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24afa9aa828f2bf14b153465f1e8fe5591f824bd934b02bddde5fa8ce6946aca
products:
  - Data 360
---
# Employment Offer DMO

## Object Properties

**Object API Name:** `ssot__EmploymentOffer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RecipientId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PayLevelId** has a FOREIGNKEY relationship with the [Pay Grade DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradedmo-dmo.md) `Id` field.
- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **EmployeeId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **ManagerId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **PayLevelId** has a FOREIGNKEY relationship with the [Pay Grade Step DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradestepdmo-dmo.md) `Id` field.
- **PayLevelId** has a FOREIGNKEY relationship with the [Pay Grade Step Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradesteplocationdmo-dmo.md) `Id` field.


## Fields

- [AcceptanceDate](#acceptancedate)
- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmployeeId](#employeeid)
- [EmploymentOfferStatus](#employmentofferstatus)
- [EmploymentOfferType](#employmentoffertype)
- [ExpectedHireDate](#expectedhiredate)
- [ExpectedStartDate](#expectedstartdate)
- [ExpirationDate](#expirationdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_EmployeeId](#kq_employeeid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [KQ_LocationId](#kq_locationid)
- [KQ_ManagerId](#kq_managerid)
- [KQ_PayLevelId](#kq_paylevelid)
- [KQ_RecipientId](#kq_recipientid)
- [LocationId](#locationid)
- [ManagerId](#managerid)
- [Name](#name)
- [OfferCreatedDateTime](#offercreateddatetime)
- [PayLevelId](#paylevelid)
- [PayOfferAmount](#payofferamount)
- [RecipientId](#recipientid)

### AcceptanceDate

- **Field API Name:** `ssot__AcceptanceDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the recipient accepted the employment offer.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The application form associated with the employment offer.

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
- **Description:** The description of the employment offer.

### EmployeeId

- **Field API Name:** `ssot__EmployeeId__c`
- **Data Type:** TEXT
- **Description:** The employee associated with the employment offer.

### EmploymentOfferStatus

- **Field API Name:** `ssot__EmploymentOfferStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the employment offer. For example, Draft, Pending Approval, Rolled Out, Accepted, Rejected.

### EmploymentOfferType

- **Field API Name:** `ssot__EmploymentOfferType__c`
- **Data Type:** TEXT
- **Description:** The type of the employment offer. For example, Tentative, Final.

### ExpectedHireDate

- **Field API Name:** `ssot__ExpectedHireDate__c`
- **Data Type:** DATEONLY
- **Description:** The expected start date of employment.

### ExpectedStartDate

- **Field API Name:** `ssot__ExpectedStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The expected start date of employment.

### ExpirationDate

- **Field API Name:** `ssot__ExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the employment offer expires.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EmploymentOffer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionId

- **Field API Name:** `ssot__JobPositionId__c`
- **Data Type:** TEXT
- **Description:** The job position associated with the employment offer.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_EmployeeId

- **Field API Name:** `KQ_EmployeeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmployeeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ManagerId

- **Field API Name:** `KQ_ManagerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagerId

### KQ_PayLevelId

- **Field API Name:** `KQ_PayLevelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayLevelId

### KQ_RecipientId

- **Field API Name:** `KQ_RecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecipientId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location associated with the employment offer.

### ManagerId

- **Field API Name:** `ssot__ManagerId__c`
- **Data Type:** TEXT
- **Description:** The manager associated with the employment offer.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the employment offer.

### OfferCreatedDateTime

- **Field API Name:** `ssot__OfferCreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the employment offer was created.

### PayLevelId

- **Field API Name:** `ssot__PayLevelId__c`
- **Data Type:** TEXT
- **Description:** The pay level associated with the employment offer.

### PayOfferAmount

- **Field API Name:** `ssot__PayOfferAmount__c`
- **Data Type:** DOUBLE
- **Description:** The currency amount offered to the recipient.

### RecipientId

- **Field API Name:** `ssot__RecipientId__c`
- **Data Type:** TEXT
- **Description:** The candidate who is being offered employment.
