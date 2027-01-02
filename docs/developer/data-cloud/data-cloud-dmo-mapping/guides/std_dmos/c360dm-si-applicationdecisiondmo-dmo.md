---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a3fe2ad4d4db61d93ff909773dff9e2f21281a0f51e098b9a68b191fa7ea8a8
title: Application Decision DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationdecisiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdecisiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ad2f5a7e6661ef4500e9c40fe8c91d9182bf3c5360928dfe1813a18b95d77a0
products:
  - Data 360
---
# Application Decision DMO

## Object Properties

**Object API Name:** `ssot__ApplicationDecision__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PreliminaryApplicationRefId** has a FOREIGNKEY relationship with the [Saved Application Reference DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.md) `Id` field.
- **DecisionAuthorityId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ApplicantDecision](#applicantdecision)
- [ApplicationDecision](#applicationdecision)
- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comment](#comment)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionAuthorityId](#decisionauthorityid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_DecisionAuthorityId](#kq_decisionauthorityid)
- [KQ_Id](#kq_id)
- [KQ_PreliminaryApplicationRefId](#kq_preliminaryapplicationrefid)
- [Name](#name)
- [PreliminaryApplicationRefId](#preliminaryapplicationrefid)
- [Score](#score)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Account that's associated with the Application Decision.

### ApplicantDecision

- **Field API Name:** `ssot__ApplicantDecision__c`
- **Data Type:** TEXT
- **Description:** The decision of the applicant for the admission offer.

### ApplicationDecision

- **Field API Name:** `ssot__ApplicationDecision__c`
- **Data Type:** TEXT
- **Description:** The decision on the application.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The application the decision is announced for.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comment

- **Field API Name:** `ssot__Comment__c`
- **Data Type:** TEXT
- **Description:** Information about the decision that's provided on the application.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the application decision was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecisionAuthorityId

- **Field API Name:** `ssot__DecisionAuthorityId__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who's responsible for the application decision.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the ApplicationDecision record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_DecisionAuthorityId

- **Field API Name:** `KQ_DecisionAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DecisionAuthorityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PreliminaryApplicationRefId

- **Field API Name:** `KQ_PreliminaryApplicationRefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreliminaryApplicationRefId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Application Decision.

### PreliminaryApplicationRefId

- **Field API Name:** `ssot__PreliminaryApplicationRefId__c`
- **Data Type:** TEXT
- **Description:** The preliminary application reference that's associated with the application decision.

### Score

- **Field API Name:** `ssot__Score__c`
- **Data Type:** DOUBLE
- **Description:** A number that represents the total calculated score for all assessments associated with the Application Decision.
