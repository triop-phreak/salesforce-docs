---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f23ebf9522665d93983ac6f6732b7d443766b85deb67cabf1038f69dcd54362
title: Digital Content Space Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-digitalcontentspacechanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentspacechanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d4f557318bc3e89f579d3f835844b049af4becdacd67449cf08418bf8ebc4b1
products:
  - Data 360
---
# Digital Content Space Channel DMO

The Digital Content Space Channel DMO represents the link between a digital content space to one or more digital content channels for delivering published content. In Salesforce CMS, this DMO represents the relationship between a CMS workspace and the CMS channels connected to it.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DigitalContentSpaceChannel_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DigitalContentChannelId** has a FOREIGNKEY relationship with the [Digital Content Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentchanneldmo-dmo.md) `Id` field.
- **DigitalContentSpaceId** has a FOREIGNKEY relationship with the [Digital Content Space DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentspacedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentChannelId](#digitalcontentchannelid)
- [DigitalContentSpaceId](#digitalcontentspaceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DigitalContentChannelId](#kq_digitalcontentchannelid)
- [KQ_DigitalContentSpaceId](#kq_digitalcontentspaceid)
- [KQ_Id](#kq_id)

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

### DigitalContentChannelId

- **Field API Name:** `DigitalContentChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentSpaceId

- **Field API Name:** `DigitalContentSpaceId__c`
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

### KQ_DigitalContentChannelId

- **Field API Name:** `KQ_DigitalContentChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentChannelId

### KQ_DigitalContentSpaceId

- **Field API Name:** `KQ_DigitalContentSpaceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentSpaceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
