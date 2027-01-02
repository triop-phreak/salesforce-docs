---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8db0ca2f4742d0aa26c7e53c7f0e62b3c0ee9e1361d557e67af65a4e78f72b40
title: Configuration Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-configurationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e41805d402ab58db33645129bedc744598ce40b4f434ddf7b2dc5df3209b2a4
products:
  - Data 360
---
# Configuration Item DMO

Represents any component that needs to be managed in order to deliver an IT service. This can include a wide range of items such as Hardware, Software, Services, Facilities etc

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ConfigurationItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConfigurationItemTypeId** has a FOREIGNKEY relationship with the [Cnfg Item Type Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemtypedefinitiondmo-dmo.md) `Id` field.


## Fields

- [AdditionalAttributeDataText](#additionalattributedatatext)
- [AgentName](#agentname)
- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletenessStatus](#completenessstatus)
- [ComplianceStatus](#compliancestatus)
- [ConfigurationItemName](#configurationitemname)
- [ConfigurationItemTypeId](#configurationitemtypeid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeduplicationStatus](#deduplicationstatus)
- [FirstDiscoveredSourceName](#firstdiscoveredsourcename)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsArchived](#isarchived)
- [IsAvailable](#isavailable)
- [IsCreatedFromIpConnection](#iscreatedfromipconnection)
- [IsCreatedFromUnclassifiedProcess](#iscreatedfromunclassifiedprocess)
- [IsEditable](#iseditable)
- [IsNew](#isnew)
- [KQ_ConfigurationItemTypeId](#kq_configurationitemtypeid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastMovedDateTime](#lastmoveddatetime)
- [LastStatusCheckedDateTime](#laststatuscheckeddatetime)
- [LocationId](#locationid)
- [MachineIpAddress](#machineipaddress)
- [OrphanStatus](#orphanstatus)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [StalenessStatus](#stalenessstatus)

### AdditionalAttributeDataText

- **Field API Name:** `AdditionalAttributeDataText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the additional attribute data text.

### AgentName

- **Field API Name:** `AgentName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the agent name.

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletenessStatus

- **Field API Name:** `CompletenessStatus__c`
- **Data Type:** TEXT
- **Description:** Completeness evaluation status of the configuration item.

### ComplianceStatus

- **Field API Name:** `ComplianceStatus__c`
- **Data Type:** TEXT
- **Description:** Compliance evaluation status of the configuration item. One of: NOT_EVALUATED, COMPLIANT, NON_COMPLIANT.

### ConfigurationItemName

- **Field API Name:** `ConfigurationItemName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the configuration item name.

### ConfigurationItemTypeId

- **Field API Name:** `ConfigurationItemTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeduplicationStatus

- **Field API Name:** `DeduplicationStatus__c`
- **Data Type:** TEXT
- **Description:** Deduplication status of the configuration item. One of: NOT_EVALUATED, UNIQUE, DUPLICATE.

### FirstDiscoveredSourceName

- **Field API Name:** `FirstDiscoveredSourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the first discovered source name.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsArchived

- **Field API Name:** `IsArchived__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is archived (true) or not (false).

### IsAvailable

- **Field API Name:** `IsAvailable__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is available (true) or not (false).

### IsCreatedFromIpConnection

- **Field API Name:** `IsCreatedFromIpConnection__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is created from ip connection (true) or not (false).

### IsCreatedFromUnclassifiedProcess

- **Field API Name:** `IsCreatedFromUnclassifiedProcess__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is created from unclassified process (true) or not (false).

### IsEditable

- **Field API Name:** `IsEditable__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is editable (true) or not (false).

### IsNew

- **Field API Name:** `IsNew__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is new (true) or not (false).

### KQ_ConfigurationItemTypeId

- **Field API Name:** `KQ_ConfigurationItemTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItemTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LastMovedDateTime

- **Field API Name:** `LastMovedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last moved date time.

### LastStatusCheckedDateTime

- **Field API Name:** `LastStatusCheckedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last status checked date time.

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MachineIpAddress

- **Field API Name:** `MachineIpAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the machine ip address.

### OrphanStatus

- **Field API Name:** `OrphanStatus__c`
- **Data Type:** TEXT
- **Description:** Orphan evaluation status of the configuration item.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### StalenessStatus

- **Field API Name:** `StalenessStatus__c`
- **Data Type:** TEXT
- **Description:** Staleness evaluation status of the configuration item.
