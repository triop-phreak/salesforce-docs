---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52fc9047f3340ed5d66198b390a338988e7af70e254d7db766c44e8d90e32fe8
title: Required Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-requireddocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-requireddocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c672954fc6d258d124bb433eb0eeb58ade1d61c5423a0d7ff85d9e49e43ae3b
products:
  - Data 360
---
# Required Document DMO

The Required Document DMO represents a document that's required for a given benefit assignment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RequiredDocument_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.


## Fields

- [AwardYear](#awardyear)
- [BenefitAssignmentId](#benefitassignmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comments](#comments)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [IndividualId](#individualid)
- [Instructions](#instructions)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitAssignmentId](#kq_benefitassignmentid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [Reason](#reason)
- [ReceivedDate](#receiveddate)
- [RequiredDocumentName](#requireddocumentname)
- [Status](#status)
- [StatusType](#statustype)

### AwardYear

- **Field API Name:** `AwardYear__c`
- **Data Type:** TEXT
- **Description:** The award year that's associated with the required document.

### BenefitAssignmentId

- **Field API Name:** `BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The reference to the benefit assignment that's associated with the required document.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comments

- **Field API Name:** `Comments__c`
- **Data Type:** TEXT
- **Description:** The processing comments about the required document.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the required document that's used in reports and student portals.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the required document.

### Instructions

- **Field API Name:** `Instructions__c`
- **Data Type:** TEXT
- **Description:** The instructions for the learner to acquire and submit the required document.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitAssignmentId

- **Field API Name:** `KQ_BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### Reason

- **Field API Name:** `Reason__c`
- **Data Type:** TEXT
- **Description:** The reason that the learner must submit the required document.

### ReceivedDate

- **Field API Name:** `ReceivedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the institution logged receipt of the required document.

### RequiredDocumentName

- **Field API Name:** `RequiredDocumentName__c`
- **Data Type:** TEXT
- **Description:** The name of the required document.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the required document.

### StatusType

- **Field API Name:** `StatusType__c`
- **Data Type:** TEXT
- **Description:** A text field that allows customers to choose how the status should be treated in the Financial Aid Application. For example, Outstanding would be surfaced in several areas indicating something needs to be done, whereas Complete is not shown by default. Examples: Outstanding, Received, Complete.
