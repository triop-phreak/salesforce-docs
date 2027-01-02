---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bf54c299ffa1cc6d38363fdf5ce29282b8c093cff1b0efd354c7c215c139559
title: Academic Interest DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academicinterestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicinterestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a34ef64ce612c29d1e1be9e5e620c274710c03e39cc42bbc8c208e31fdf5b17
products:
  - Data 360
---
# Academic Interest DMO

Represents an academic interest of a person.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AcademicInterest_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ContactRequestId** has a FOREIGNKEY relationship with the [Contact Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactrequestdmo-dmo.md) `Id` field.
- **EducationalInfoRequestId** has a FOREIGNKEY relationship with the [Educational Info Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educationalinforequestdmo-dmo.md) `Id` field.
- **IndividualApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **LeadId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [AcademicInterestName](#academicinterestname)
- [AcademicTermId](#academictermid)
- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [ContactRequestId](#contactrequestid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EducationalInfoRequestId](#educationalinforequestid)
- [Id](#id)
- [IndividualApplicationId](#individualapplicationid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactId](#kq_contactid)
- [KQ_ContactRequestId](#kq_contactrequestid)
- [KQ_EducationalInfoRequestId](#kq_educationalinforequestid)
- [KQ_Id](#kq_id)
- [KQ_IndividualApplicationId](#kq_individualapplicationid)
- [KQ_LeadId](#kq_leadid)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [KQ_OpportunityId](#kq_opportunityid)
- [LeadId](#leadid)
- [LearningProgramId](#learningprogramid)
- [OpportunityId](#opportunityid)
- [ReceivedDate](#receiveddate)
- [Source](#source)
- [Status](#status)
- [SubscriptionText](#subscriptiontext)

### AcademicInterestName

- **Field API Name:** `AcademicInterestName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the academic interest.

### AcademicTermId

- **Field API Name:** `AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term associated with the Academic Interest.

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the Academic Interest.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with the Academic Interest.

### ContactRequestId

- **Field API Name:** `ContactRequestId__c`
- **Data Type:** TEXT
- **Description:** The Contact Request associated with the Academic Interest.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EducationalInfoRequestId

- **Field API Name:** `EducationalInfoRequestId__c`
- **Data Type:** TEXT
- **Description:** The Educational Info Request associated with the Academic Interest.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### IndividualApplicationId

- **Field API Name:** `IndividualApplicationId__c`
- **Data Type:** TEXT
- **Description:** The Individual Application associated with the Academic Interest.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_ContactRequestId

- **Field API Name:** `KQ_ContactRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactRequestId

### KQ_EducationalInfoRequestId

- **Field API Name:** `KQ_EducationalInfoRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EducationalInfoRequestId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualApplicationId

- **Field API Name:** `KQ_IndividualApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualApplicationId

### KQ_LeadId

- **Field API Name:** `KQ_LeadId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadId

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### LeadId

- **Field API Name:** `LeadId__c`
- **Data Type:** TEXT
- **Description:** The lead for the person who expressed the Academic Interest.

### LearningProgramId

- **Field API Name:** `LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program associated with the Academic Interest.

### OpportunityId

- **Field API Name:** `OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The Opportunity associated with the Academic Interest.

### ReceivedDate

- **Field API Name:** `ReceivedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the interest from the person was received.

### Source

- **Field API Name:** `Source__c`
- **Data Type:** TEXT
- **Description:** Specifies the Academic Interest Source

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the Academic Interest Status

### SubscriptionText

- **Field API Name:** `SubscriptionText__c`
- **Data Type:** TEXT
- **Description:** The subscription that the person is requesting.
