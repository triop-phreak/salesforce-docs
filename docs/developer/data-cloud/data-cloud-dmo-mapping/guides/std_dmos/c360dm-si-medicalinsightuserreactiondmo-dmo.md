---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8676c3c8b4556892769ea02cb22e0a59c97fd9af882b132247cdc9548ab40e31
title: Medical Insight User Reaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-medicalinsightuserreactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightuserreactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e033ed6507c0ebf96054a83399bb10b905b30a338ce3a49792b3462960157b2
products:
  - Data 360
---
# Medical Insight User Reaction DMO

Represents the reaction from users to the medical insight, like upvote and downvote, which is used to identify trending insights.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MedicalInsightUserReaction_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MedicalInsightId** has a FOREIGNKEY relationship with the [Medical Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightdmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comment](#comment)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MedicalInsightId](#kq_medicalinsightid)
- [KQ_UserId](#kq_userid)
- [MedicalInsightId](#medicalinsightid)
- [MedInsightUserReactionName](#medinsightuserreactionname)
- [Type](#type)
- [UserId](#userid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comment

- **Field API Name:** `Comment__c`
- **Data Type:** TEXT
- **Description:** Comments about the user reaction for the medical insight.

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
- **Description:** The unique identifier of the medical insight user reaction.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicalInsightId

- **Field API Name:** `KQ_MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicalInsightId

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### MedicalInsightId

- **Field API Name:** `MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** The medical insight associated with the user reaction.

### MedInsightUserReactionName

- **Field API Name:** `MedInsightUserReactionName__c`
- **Data Type:** TEXT
- **Description:** The name of the medical insight user reaction record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of the reaction received for the medical insight.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** The user who reacted to the medical insight.
