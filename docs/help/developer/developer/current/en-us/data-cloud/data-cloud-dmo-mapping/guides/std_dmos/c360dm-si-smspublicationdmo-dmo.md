---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0db4c3cf37afc89c022ed8cf77fd2c34832e9a8e53ece99238d3e56cac56ba5
title: SMS Publication DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-smspublicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f99ade24e492de0e34b3526ce79d19abfe0c09d7366e3bba2ffbed01cc11f467
products:
  - Data 360
---
# SMS Publication DMO

A process which sends out a set of SMS messages to multiple recipients.

## Object Properties

**Object API Name:** `ssot__SMSPublication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **EnagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **EnagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **EnagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ParentEngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationSecondsQty](#durationsecondsqty)
- [EnagementAssetContentId](#enagementassetcontentid)
- [EnagementAssetId](#enagementassetid)
- [EnagementPublicationTypeId](#enagementpublicationtypeid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EngagementPublicationNbr](#engagementpublicationnbr)
- [EngagementPublicationStatusId](#engagementpublicationstatusid)
- [EngagementTopicGroupId](#engagementtopicgroupid)
- [ErrorMessageTxt](#errormessagetxt)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FailedRecordCt](#failedrecordct)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EnagementAssetId](#kq_enagementassetid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_Id](#kq_id)
- [KQ_ParentEngagementPublicationId](#kq_parentengagementpublicationid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [ParentEngagementPublicationId](#parentengagementpublicationid)
- [PublicationAttemptsNbr](#publicationattemptsnbr)
- [PublicationStatusDt](#publicationstatusdt)
- [SendClassificationId](#sendclassificationid)
- [SuccessfulRecordCt](#successfulrecordct)
- [TotalPublicationItemsCt](#totalpublicationitemsct)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### DurationSecondsQty

- **Field API Name:** `ssot__DurationSecondsQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the duration seconds qty. Do not include currency symbols or commas.

### EnagementAssetContentId

- **Field API Name:** `ssot__EnagementAssetContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnagementAssetId

- **Field API Name:** `ssot__EnagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnagementPublicationTypeId

- **Field API Name:** `ssot__EnagementPublicationTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementPublicationNbr

- **Field API Name:** `ssot__EngagementPublicationNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement publication nbr.

### EngagementPublicationStatusId

- **Field API Name:** `ssot__EngagementPublicationStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementTopicGroupId

- **Field API Name:** `ssot__EngagementTopicGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ErrorMessageTxt

- **Field API Name:** `ssot__ErrorMessageTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the error message txt.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FailedRecordCt

- **Field API Name:** `ssot__FailedRecordCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the failed record ct. Do not include currency symbols or commas.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EnagementAssetId

- **Field API Name:** `KQ_EnagementAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnagementAssetId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentEngagementPublicationId

- **Field API Name:** `KQ_ParentEngagementPublicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEngagementPublicationId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### ParentEngagementPublicationId

- **Field API Name:** `ssot__ParentEngagementPublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PublicationAttemptsNbr

- **Field API Name:** `ssot__PublicationAttemptsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the publication attempts nbr. Do not include currency symbols or commas.

### PublicationStatusDt

- **Field API Name:** `ssot__PublicationStatusDt__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the publication status dt.

### SendClassificationId

- **Field API Name:** `ssot__SendClassificationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SuccessfulRecordCt

- **Field API Name:** `ssot__SuccessfulRecordCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the successful record ct. Do not include currency symbols or commas.

### TotalPublicationItemsCt

- **Field API Name:** `ssot__TotalPublicationItemsCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total publication items ct. Do not include currency symbols or commas.
