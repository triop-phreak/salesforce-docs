---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c663af6e4ec4d50ac22b412398bf0ced5565cfe909eee713e8e84aa30839f4b
title: Asset Milestone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetmilestonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetmilestonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f5dc6c716c784fb05335a38b8ea7fea358ef953a0f6fb2875608e2b3d18ba7a
products:
  - Data 360
---
# Asset Milestone DMO

## Object Properties

**Object API Name:** `ssot__AssetMilestone__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpiredDate](#expireddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsExpired](#isexpired)
- [IsTentative](#istentative)
- [KQ_Id](#kq_id)
- [LocationId](#locationid)
- [MilestoneDate](#milestonedate)
- [MilestoneType](#milestonetype)
- [Name](#name)
- [Stage](#stage)
- [StageCommentText](#stagecommenttext)
- [UsageType](#usagetype)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The parent asset record that's associated with the milestone.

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
- **Description:** The description of the milestone.

### ExpiredDate

- **Field API Name:** `ssot__ExpiredDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expired date.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetMilestone record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExpired

- **Field API Name:** `ssot__IsExpired__c`
- **Data Type:** TEXT
- **Description:** Whether the milestone has expired (true) or not (false).

### IsTentative

- **Field API Name:** `ssot__IsTentative__c`
- **Data Type:** TEXT
- **Description:** Whether the milestone is tentative (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location associated with a milestone.

### MilestoneDate

- **Field API Name:** `ssot__MilestoneDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the milestone date.

### MilestoneType

- **Field API Name:** `ssot__MilestoneType__c`
- **Data Type:** TEXT
- **Description:** The type of milestone.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the asset milestone record.

### Stage

- **Field API Name:** `ssot__Stage__c`
- **Data Type:** TEXT
- **Description:** The stage of the milestone.

### StageCommentText

- **Field API Name:** `ssot__StageCommentText__c`
- **Data Type:** TEXT
- **Description:** The description about the stage of the milestone.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the usage type.
