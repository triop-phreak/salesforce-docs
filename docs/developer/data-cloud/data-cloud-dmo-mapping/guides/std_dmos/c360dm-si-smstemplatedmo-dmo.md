---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6cd05e0c914c3377dc039b21ae894a1a4638b86f178668834d6b50f0ccfa400
title: SMS Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-smstemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adeefde7cb0d7786a5aa2c5401afeccd3df8cc38ce87441d28d7a57c07a441be
products:
  - Data 360
---
# SMS Template DMO

A reusable, standard format for text (SMS) messages.

## Object Properties

**Object API Name:** `ssot__SMSTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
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
- [SendClassificationId](#sendclassificationid)
- [SMSTemplateBodyTxt](#smstemplatebodytxt)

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
- **Description:** Required. A unique, system-generated identifier for this SMSTemplate record. Maximum size is 36 characters.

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
- **Description:** Description of an SMS template.

### ParentEngagementAssetId

- **Field API Name:** `ssot__ParentEngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SendClassificationId

- **Field API Name:** `ssot__SendClassificationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SMSTemplateBodyTxt

- **Field API Name:** `ssot__SMSTemplateBodyTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the smstemplate body txt.
