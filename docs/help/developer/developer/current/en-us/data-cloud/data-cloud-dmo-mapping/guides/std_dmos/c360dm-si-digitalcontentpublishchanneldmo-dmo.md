---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23070cf57e40cc8e0b71b0dea4dfdec7c37c827664c7d6e01e063970ee21035d
title: Digital Content Publish Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-digitalcontentpublishchanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentpublishchanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbcf259e8a55cb245f31eb045d7bfe1697ca68f2ef8770fe035fc992bffa6950
products:
  - Data 360
---
# Digital Content Publish Channel DMO

The Digital Content Publish Channel DMO represents digital content or electronic media that's published to a CMS channel such as a site or messaging channel. It also includes the status of the content in the CMS channel such as live, preview, or restricted.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DigitalContentPublishChannel_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DigitalContentChannelId** has a FOREIGNKEY relationship with the [Digital Content Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentchanneldmo-dmo.md) `Id` field.
- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **ElectronicMediaId** has a FOREIGNKEY relationship with the [Electronic Media DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electronicmediadmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentChannelId](#digitalcontentchannelid)
- [DigitalContentId](#digitalcontentid)
- [DigitalContentName](#digitalcontentname)
- [DigitalContentOnlineStatus](#digitalcontentonlinestatus)
- [ElectronicMediaId](#electronicmediaid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DigitalContentChannelId](#kq_digitalcontentchannelid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_ElectronicMediaId](#kq_electronicmediaid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [PublishDateTime](#publishdatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### DigitalContentChannelId

- **Field API Name:** `DigitalContentChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentId

- **Field API Name:** `DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentName

- **Field API Name:** `DigitalContentName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the digital content name.

### DigitalContentOnlineStatus

- **Field API Name:** `DigitalContentOnlineStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the digital content online status.

### ElectronicMediaId

- **Field API Name:** `ElectronicMediaId__c`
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

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DigitalContentChannelId

- **Field API Name:** `KQ_DigitalContentChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentChannelId

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_ElectronicMediaId

- **Field API Name:** `KQ_ElectronicMediaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectronicMediaId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### PublishDateTime

- **Field API Name:** `PublishDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the publish date time.
