---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db884fe5563fc754b188b74205fde4959d7c20a3d3aa0fb40d648e4d47d161d6
title: Application Task DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationtaskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtaskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8652a2fdb93f77d660ff8f0cb958298d91e5e829a24dba440a8ff18038b17ce0
products:
  - Data 360
---
# Application Task DMO

## Object Properties

**Object API Name:** `ssot__ApplicationTask__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **PreliminaryApplicationRefId** has a FOREIGNKEY relationship with the [Saved Application Reference DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.md) `Id` field.
- **ApplicationReviewId** has a FOREIGNKEY relationship with the [Application Review DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewdmo-dmo.md) `Id` field.
- **ApplicationDecisionId** has a FOREIGNKEY relationship with the [Application Decision DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdecisiondmo-dmo.md) `Id` field.


## Fields

- [ApplicationDecisionId](#applicationdecisionid)
- [ApplicationId](#applicationid)
- [ApplicationReviewId](#applicationreviewid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDate](#duedate)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRequired](#isrequired)
- [IsSubmitted](#issubmitted)
- [KQ_ApplicationDecisionId](#kq_applicationdecisionid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_ApplicationReviewId](#kq_applicationreviewid)
- [KQ_Id](#kq_id)
- [KQ_PreliminaryApplicationRefId](#kq_preliminaryapplicationrefid)
- [Name](#name)
- [PreliminaryApplicationRefId](#preliminaryapplicationrefid)
- [SavedApplicationURL](#savedapplicationurl)
- [SequenceNumber](#sequencenumber)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [Type](#type)

### ApplicationDecisionId

- **Field API Name:** `ssot__ApplicationDecisionId__c`
- **Data Type:** TEXT
- **Description:** The Application Decision associated with the Individual Application Task.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The Individual Application associated with the Individual Application Task.

### ApplicationReviewId

- **Field API Name:** `ssot__ApplicationReviewId__c`
- **Data Type:** TEXT
- **Description:** The Application Review associated with the Individual Application Task.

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

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date by which the Individual Application Task must be completed.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Individual Application Task ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ApplicationTask record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Individual Application Task is required (true) or not (false).

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the individual application task was submitted.

### KQ_ApplicationDecisionId

- **Field API Name:** `KQ_ApplicationDecisionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationDecisionId

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_ApplicationReviewId

- **Field API Name:** `KQ_ApplicationReviewId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationReviewId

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
- **Description:** The name of the Application Task.

### PreliminaryApplicationRefId

- **Field API Name:** `ssot__PreliminaryApplicationRefId__c`
- **Data Type:** TEXT
- **Description:** The Preliminary Application Reference associated with the Individual Application Task.

### SavedApplicationURL

- **Field API Name:** `ssot__SavedApplicationURL__c`
- **Data Type:** TEXT
- **Description:** The URL of a saved application that's associated with the Individual Application Task.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence in which the Individual Application Task must be performed.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Individual Application Task starts.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Individual Application Task.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of Individual Application Task.
