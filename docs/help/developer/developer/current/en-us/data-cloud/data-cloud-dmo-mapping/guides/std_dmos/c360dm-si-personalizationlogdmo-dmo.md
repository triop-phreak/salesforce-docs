---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca3d82c7ba33296f4f4fdb3849368d062fa31b9e903c1291bd3758d76a4a4131
title: Personalization Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personalizationlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2f1a5db22565a23cb7c2b5d08fa59a64a3bded17fb934492f30347079f61551
products:
  - Data 360
---
# Personalization Log DMO

## Object Properties

**Object API Name:** `ssot__PersonalizationLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PersonalizerId** has a FOREIGNKEY relationship with the [Personalizer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizerdmo-dmo.md) `Id` field.
- **PersonalizationPointId** has a FOREIGNKEY relationship with the [Personalization Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationpointdmo-dmo.md) `Id` field.
- **PersonalizationDecisionId** has a FOREIGNKEY relationship with the [Personalization Decision DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationdecisiondmo-dmo.md) `Id` field.
- **RootPersonalizationPointId** has a FOREIGNKEY relationship with the [Personalization Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationpointdmo-dmo.md) `Id` field.


## Fields

- [AgmtStgElpsMilliseconds](#agmtstgelpsmilliseconds)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentIndexNumber](#contentindexnumber)
- [ContentItemsQuantity](#contentitemsquantity)
- [ContentLengthBytesNumber](#contentlengthbytesnumber)
- [ContentObjectAPIName](#contentobjectapiname)
- [ContentObjectLabelText](#contentobjectlabeltext)
- [ContentObjectRecordId](#contentobjectrecordid)
- [ContentText](#contenttext)
- [ContextAnchorApiName](#contextanchorapiname)
- [ContextAnchorRecordId](#contextanchorrecordid)
- [ContextOnly](#contextonly)
- [CorrelationId](#correlationid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_PersonalizationDecisionId](#kq_personalizationdecisionid)
- [KQ_PersonalizationPointId](#kq_personalizationpointid)
- [KQ_PersonalizerId](#kq_personalizerid)
- [KQ_RootPersonalizationPointId](#kq_rootpersonalizationpointid)
- [LastModifiedDate](#lastmodifieddate)
- [PerslStgElpsMilliseconds](#perslstgelpsmilliseconds)
- [PersnlRequestChannel](#persnlrequestchannel)
- [PersnlRequestChannelContextDescription](#persnlrequestchannelcontextdescription)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationDecisionId](#personalizationdecisionid)
- [PersonalizationId](#personalizationid)
- [PersonalizationPointBindingId](#personalizationpointbindingid)
- [PersonalizationPointId](#personalizationpointid)
- [PersonalizationRequestId](#personalizationrequestid)
- [PersonalizationStatus](#personalizationstatus)
- [PersonalizationType](#personalizationtype)
- [PersonalizerId](#personalizerid)
- [QualStageElpsMilliseconds](#qualstageelpsmilliseconds)
- [RecipientMessageId](#recipientmessageid)
- [RequestDateTime](#requestdatetime)
- [ResponseTimeMillisecond](#responsetimemillisecond)
- [RootPersonalizationPointId](#rootpersonalizationpointid)
- [StatusCode](#statuscode)
- [TargetObjectAPIName](#targetobjectapiname)
- [TargetObjectLabelText](#targetobjectlabeltext)
- [TargetObjectRecordId](#targetobjectrecordid)

### AgmtStgElpsMilliseconds

- **Field API Name:** `ssot__AgmtStgElpsMilliseconds__c`
- **Data Type:** DOUBLE
- **Description:** How much time in milliseconds the Augmenting Stage took.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentIndexNumber

- **Field API Name:** `ssot__ContentIndexNumber__c`
- **Data Type:** DOUBLE
- **Description:** captures the rank of the recommended personalized content.

### ContentItemsQuantity

- **Field API Name:** `ssot__ContentItemsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of Content items included in the denormalized Personalization Log.

### ContentLengthBytesNumber

- **Field API Name:** `ssot__ContentLengthBytesNumber__c`
- **Data Type:** DOUBLE
- **Description:** The length of the Content field in bytes.

### ContentObjectAPIName

- **Field API Name:** `ssot__ContentObjectAPIName__c`
- **Data Type:** TEXT
- **Description:** The unique system name associated with the system object (DMO) that the user engaged with. For example, ssot_SalesOrder.

### ContentObjectLabelText

- **Field API Name:** `ssot__ContentObjectLabelText__c`
- **Data Type:** TEXT
- **Description:** The name of the system object (, Sales Order) that the user engaged with.

### ContentObjectRecordId

- **Field API Name:** `ssot__ContentObjectRecordId__c`
- **Data Type:** TEXT
- **Description:** The primary key of the system object (DMO) that the user engaged with.

### ContentText

- **Field API Name:** `ssot__ContentText__c`
- **Data Type:** TEXT
- **Description:** The raw contents returned by the Personalization request, which the end user viewed when creating the Engagement.

### ContextAnchorApiName

- **Field API Name:** `ssot__ContextAnchorApiName__c`
- **Data Type:** TEXT
- **Description:** The name of the context anchor api for the personalization log. Maximum size is 255 characters.

### ContextAnchorRecordId

- **Field API Name:** `ssot__ContextAnchorRecordId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related PersonalizationLogs record. Maximum size is 255 characters.

### ContextOnly

- **Field API Name:** `ssot__ContextOnly__c`
- **Data Type:** TEXT
- **Description:** A flag indicating whether or not the user has consented to use of their user profile for personalization. A value of true indicates that their profile and history was not used in the request to personalization.  The default is false.

### CorrelationId

- **Field API Name:** `ssot__CorrelationId__c`
- **Data Type:** TEXT
- **Description:** An audit field, storing the ID of an object with which the personalization is associated. Example: a Flow Definition ID.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key Personalization Content Id must store the same value; that field is 'logically' the Primary Key.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier for the related Individual record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_PersonalizationDecisionId

- **Field API Name:** `KQ_PersonalizationDecisionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationDecisionId

### KQ_PersonalizationPointId

- **Field API Name:** `KQ_PersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationPointId

### KQ_PersonalizerId

- **Field API Name:** `KQ_PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizerId

### KQ_RootPersonalizationPointId

- **Field API Name:** `KQ_RootPersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RootPersonalizationPointId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### PerslStgElpsMilliseconds

- **Field API Name:** `ssot__PerslStgElpsMilliseconds__c`
- **Data Type:** DOUBLE
- **Description:** How much time in milliseconds the Personalizing Stage took.

### PersnlRequestChannel

- **Field API Name:** `ssot__PersnlRequestChannel__c`
- **Data Type:** TEXT
- **Description:** Identifies the system or communication channel that originated a Personalization request. Example values: email, web, Direct Data Cloud.

### PersnlRequestChannelContextDescription

- **Field API Name:** `ssot__PersnlRequestChannelContextDescription__c`
- **Data Type:** TEXT
- **Description:** Identifies the system or communication channel that originated a Personalization request. Example values: email, web, Direct Data Cloud.

### PersonalizationContentId

- **Field API Name:** `ssot__PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Personalization Content Id uniquely identifies the content in an outgoing personalization request.

### PersonalizationDecisionId

- **Field API Name:** `ssot__PersonalizationDecisionId__c`
- **Data Type:** TEXT
- **Description:** The combination of a PersonalizationPoint and a Personalizer which is associated to the user Engagement.

### PersonalizationId

- **Field API Name:** `ssot__PersonalizationId__c`
- **Data Type:** TEXT
- **Description:** Personalization Id uniquely identifies a personalization request for a particular personalization point and individual serviced by the personalization pipeline.

### PersonalizationPointBindingId

- **Field API Name:** `ssot__PersonalizationPointBindingId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related PersonalizationLogs record. Maximum size is 255 characters.

### PersonalizationPointId

- **Field API Name:** `ssot__PersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Often a specific place in the UI the user engaged with. The Personalization Point collects a number of recommenders/personalizers and rules for when to execute them.

### PersonalizationRequestId

- **Field API Name:** `ssot__PersonalizationRequestId__c`
- **Data Type:** TEXT
- **Description:** Identifies a request to the Personalization service which results in one or more Personalization Content Records.

### PersonalizationStatus

- **Field API Name:** `ssot__PersonalizationStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the personalization status.

### PersonalizationType

- **Field API Name:** `ssot__PersonalizationType__c`
- **Data Type:** TEXT
- **Description:** How the personalized information must be interpreted. The Type is usually be 'Recommendation'.

### PersonalizerId

- **Field API Name:** `ssot__PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** The Personalizer ( Recommender) related to the user Engagement.

### QualStageElpsMilliseconds

- **Field API Name:** `ssot__QualStageElpsMilliseconds__c`
- **Data Type:** DOUBLE
- **Description:** How much time in milliseconds the Qualifying Stage took.

### RecipientMessageId

- **Field API Name:** `ssot__RecipientMessageId__c`
- **Data Type:** TEXT
- **Description:** An identifier specific to a particular recipient of an email message, and common for all Engagement Actions related to the recipient's email message (or other Engagement Channel Type).

### RequestDateTime

- **Field API Name:** `ssot__RequestDateTime__c`
- **Data Type:** DATETIME
- **Description:** When a request for Personalization was sent to the service.

### ResponseTimeMillisecond

- **Field API Name:** `ssot__ResponseTimeMillisecond__c`
- **Data Type:** DOUBLE
- **Description:** Response time of the Personalizer in milliseconds. Includes the time of the Augmenting, Qualifying and Personalizing stages + extra overhead time.

### RootPersonalizationPointId

- **Field API Name:** `ssot__RootPersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Often a specific place in the UI the user engaged with. The Personalization Point collects a number of recommenders/personalizers and rules for when to execute them.

### StatusCode

- **Field API Name:** `ssot__StatusCode__c`
- **Data Type:** TEXT
- **Description:** The synchronization status of the object (PP or Recommender). The set of values is defined by HTTP status codes (200, 500, 501).

### TargetObjectAPIName

- **Field API Name:** `ssot__TargetObjectAPIName__c`
- **Data Type:** TEXT
- **Description:** The name of the target object api for the personalization log. Maximum size is 255 characters.

### TargetObjectLabelText

- **Field API Name:** `ssot__TargetObjectLabelText__c`
- **Data Type:** TEXT
- **Description:** The text content for the target object label of the personalization log. Maximum size is 255 characters.

### TargetObjectRecordId

- **Field API Name:** `ssot__TargetObjectRecordId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related PersonalizationLogs record. Maximum size is 255 characters.
