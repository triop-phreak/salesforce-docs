---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 756cbc55eb331bdf5bc4bde523dd108d1d95797f240407b5de704d578e1b063e
title: Enterprise User Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-enterpriseuseractivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-enterpriseuseractivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce3fb74779eb297183cd49bd5b9a6b0f270b58c52bfd4dbc6f114de21d3d0b6b
products:
  - Data 360
---
# Enterprise User Activity DMO

Describes how enterprise users interact with business assets.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EnterpriseUserActivity_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnterpriseUserId** has a FOREIGNKEY relationship with the [Enterprise User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuserdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentId](#contentid)
- [ContentType](#contenttype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceId](#deviceid)
- [EnterpriseUserId](#enterpriseuserid)
- [Id](#id)
- [InteractionType](#interactiontype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EnterpriseUserId](#kq_enterpriseuserid)
- [KQ_Id](#kq_id)
- [SourcePlatform](#sourceplatform)
- [Timestamp](#timestamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** cdp_sys_record_currency

### ContentId

- **Field API Name:** `ContentId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the asset to which an activity record relates. This identifier will be polymorphically related to one or more other tables.

### ContentType

- **Field API Name:** `ContentType__c`
- **Data Type:** TEXT
- **Description:** Discriminator indicating the type of the Content represented by the Content ID field.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** Data Source

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** Data Source Object

### DeviceId

- **Field API Name:** `DeviceId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the device from which the interaction occurred.

### EnterpriseUserId

- **Field API Name:** `EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** Foreign Key to Enterprise User. Represents the primary employee to which an activity record relates.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### InteractionType

- **Field API Name:** `InteractionType__c`
- **Data Type:** TEXT
- **Description:** Textual identifier of the interaction the record represents.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Internal Organization

### KQ_EnterpriseUserId

- **Field API Name:** `KQ_EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnterpriseUserId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SourcePlatform

- **Field API Name:** `SourcePlatform__c`
- **Data Type:** TEXT
- **Description:** A textual value meant to identify all activity information related to a given source platform, such as SLACK, GDrive, LEX, etc.

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** Time when the activity was observed.
