---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf79c30fd2c36a734cb05b6305165cdc2ecd57ac722f6bd29dce27ba125ae50a
title: Application Task Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationtaskitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtaskitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e22606657bb63f8991a7203532c5ef0f5e4cae986da969091ea312dc36d24d41
products:
  - Data 360
---
# Application Task Item DMO

Represents a junction between an Application Item and an Application Task

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ApplicationTaskItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualApplicationTaskId** has a FOREIGNKEY relationship with the [Application Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtaskdmo-dmo.md) `Id` field.


## Fields

- [ApplicationItem](#applicationitem)
- [ApplicationItemType](#applicationitemtype)
- [ApplicationTaskItemName](#applicationtaskitemname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualApplicationTaskId](#individualapplicationtaskid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualApplicationTaskId](#kq_individualapplicationtaskid)
- [SequenceNumber](#sequencenumber)

### ApplicationItem

- **Field API Name:** `ApplicationItem__c`
- **Data Type:** TEXT
- **Description:** The Application Item associated with the Application Task Item.

### ApplicationItemType

- **Field API Name:** `ApplicationItemType__c`
- **Data Type:** TEXT
- **Description:** The type of Application Item associated with the Application Task Item.

### ApplicationTaskItemName

- **Field API Name:** `ApplicationTaskItemName__c`
- **Data Type:** TEXT
- **Description:** The name of the Application Task Item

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### IndividualApplicationTaskId

- **Field API Name:** `IndividualApplicationTaskId__c`
- **Data Type:** TEXT
- **Description:** The Application Task associated with the Application Task Item.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualApplicationTaskId

- **Field API Name:** `KQ_IndividualApplicationTaskId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualApplicationTaskId

### SequenceNumber

- **Field API Name:** `SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence number of the Application Task Item.
