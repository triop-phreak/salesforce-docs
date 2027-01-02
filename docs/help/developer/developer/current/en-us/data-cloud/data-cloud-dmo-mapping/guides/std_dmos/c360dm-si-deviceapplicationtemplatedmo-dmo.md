---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf2776adb9990b36f6f56dbbab3940a91d5fa9205e4fda96851758e1e0a3701d
title: Device Application Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-deviceapplicationtemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fcbe1593ad1cd6aeaad4f5e3df748d08997c9e35ebfeaad81692f73f969948d
products:
  - Data 360
---
# Device Application Template DMO

A reusable, standard format for messages for applications on devices.

## Object Properties

**Object API Name:** `ssot__DeviceApplicationTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceApplicationTemplateBodyTxt](#deviceapplicationtemplatebodytxt)
- [EngagementAssetNbr](#engagementassetnbr)
- [EngagementAssetTypeId](#engagementassettypeid)
- [EngagementMessageTypeId](#engagementmessagetypeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentEngagementAssetId](#kq_parentengagementassetid)
- [LastModifiedDate](#lastmodifieddate)
- [MessageFormatTypeId](#messageformattypeid)
- [Name](#name)
- [ParentEngagementAssetId](#parentengagementassetid)
- [SendMethodTypeId](#sendmethodtypeid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceApplicationTemplateBodyTxt

- **Field API Name:** `ssot__DeviceApplicationTemplateBodyTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device application template body txt.

### EngagementAssetNbr

- **Field API Name:** `ssot__EngagementAssetNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement asset nbr.

### EngagementAssetTypeId

- **Field API Name:** `ssot__EngagementAssetTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementMessageTypeId

- **Field API Name:** `ssot__EngagementMessageTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DeviceApplicationTemplate record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentEngagementAssetId

- **Field API Name:** `KQ_ParentEngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEngagementAssetId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### MessageFormatTypeId

- **Field API Name:** `ssot__MessageFormatTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of a device application template.

### ParentEngagementAssetId

- **Field API Name:** `ssot__ParentEngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SendMethodTypeId

- **Field API Name:** `ssot__SendMethodTypeId__c`
- **Data Type:** TEXT
- **Description:** The system or technical means by which the push notification message was sent to the end user who engaged with the message. Values: API, Salesforce, automation, interaction, MSCRM.
