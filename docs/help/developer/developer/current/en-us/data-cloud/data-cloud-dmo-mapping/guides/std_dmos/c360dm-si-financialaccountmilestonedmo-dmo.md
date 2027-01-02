---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25bbda7c586ef0991fe6ffa8e8adfa80e934af407ab39cf6ab0fef3e028461e2
title: Financial Account Milestone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccountmilestonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountmilestonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94abde1915c1d5cb46216b80e851a0106fe59d5f97f2d78d3db39ec6db481bd6
products:
  - Data 360
---
# Financial Account Milestone DMO

Represents significant events/milestones in the lifecycle of a Financial Account. E.g., a financial account being delinquent/charged off/closed etc.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FinancialAccountMilestone_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpiredDate](#expireddate)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [LocationId](#locationid)
- [MilestoneDate](#milestonedate)
- [MilestoneType](#milestonetype)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [Stage](#stage)
- [StageCommentText](#stagecommenttext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Description of this record.

### ExpiredDate

- **Field API Name:** `ExpiredDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the expired date in the YYYY-MM-DD format.

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MilestoneDate

- **Field API Name:** `MilestoneDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the milestone date in the YYYY-MM-DD format.

### MilestoneType

- **Field API Name:** `MilestoneType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the milestone type.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source system identifier.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source system name.

### Stage

- **Field API Name:** `Stage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the stage.

### StageCommentText

- **Field API Name:** `StageCommentText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the stage comment text.
