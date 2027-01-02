---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52daf837b17e6b6e816939ddcbdbe3ef31f0374fe19d72bd569b5b6221633cc9
title: Collection Plan Milestone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-collectionplanmilestonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplanmilestonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8a7f0d7ccb7d1af9f79b46a679b27f85ccb72e989c0499987f6e222d55861be
products:
  - Data 360
---
# Collection Plan Milestone DMO

Milestones and stages on a collection plan, including milestone and expiration dates, stage, and source-system identifiers, that add context to a repossession.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CollectionPlanMilestone_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CollectionPlanId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollectionPlanId](#collectionplanid)
- [CollectionPlanMilestoneName](#collectionplanmilestonename)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpiredDate](#expireddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MilestoneDate](#milestonedate)
- [MilestoneType](#milestonetype)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [Stage](#stage)
- [StageCommentText](#stagecommenttext)
- [UsageType](#usagetype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollectionPlanId

- **Field API Name:** `CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** The collection plan record that's associated with the milestone.

### CollectionPlanMilestoneName

- **Field API Name:** `CollectionPlanMilestoneName__c`
- **Data Type:** TEXT
- **Description:** The record name for the collection plan milestone.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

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
- **Description:** A description of the collection plan milestone.

### ExpiredDate

- **Field API Name:** `ExpiredDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the milestone expired.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### MilestoneDate

- **Field API Name:** `MilestoneDate__c`
- **Data Type:** DATEONLY
- **Description:** The date associated with the milestone.

### MilestoneType

- **Field API Name:** `MilestoneType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the collection plan milestone.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier for this record in the source system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the source system for this record.

### Stage

- **Field API Name:** `Stage__c`
- **Data Type:** TEXT
- **Description:** Specifies the stage of the collection plan milestone.

### StageCommentText

- **Field API Name:** `StageCommentText__c`
- **Data Type:** TEXT
- **Description:** A comment about the stage of the collection plan milestone.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Specifies the usage type of the collection plan milestone.
