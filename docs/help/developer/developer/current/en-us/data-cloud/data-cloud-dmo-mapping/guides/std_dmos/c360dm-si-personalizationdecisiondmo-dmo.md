---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fac90a6bc0d148102201923188a99d191545575815230d5d505ebbec627d827
title: Personalization Decision DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personalizationdecisiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationdecisiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 213efeef6f0cbb54ef2a4e28f5fb5191b69bbea75be40bd8f7abe047a15bad9b
products:
  - Data 360
---
# Personalization Decision DMO

## Object Properties

**Object API Name:** `ssot__PersonalizationDecision__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizerId** has a FOREIGNKEY relationship with the [Personalizer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizerdmo-dmo.md) `Id` field.
- **PersonalizationPointId** has a FOREIGNKEY relationship with the [Personalization Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationpointdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_Id](#kq_id)
- [KQ_PersonalizationPointId](#kq_personalizationpointid)
- [KQ_PersonalizerId](#kq_personalizerid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PersonalizationDecisionLifecycleStatus](#personalizationdecisionlifecyclestatus)
- [PersonalizationDecisionPriority](#personalizationdecisionpriority)
- [PersonalizationPointId](#personalizationpointid)
- [PersonalizerId](#personalizerid)

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** A campaign is an outbound marketing project that you want to plan, manage, and track. It can be a direct mail program, seminar, print advertisement, email, or other type of marketing initiative.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Personalization Decision.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The API name of a Personalization Decision.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonalizationDecision record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PersonalizationPointId

- **Field API Name:** `KQ_PersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationPointId

### KQ_PersonalizerId

- **Field API Name:** `KQ_PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizerId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Personalization Decision.

### PersonalizationDecisionLifecycleStatus

- **Field API Name:** `ssot__PersonalizationDecisionLifecycleStatus__c`
- **Data Type:** TEXT
- **Description:** Lifecycle status : Draft, LIVE.

### PersonalizationDecisionPriority

- **Field API Name:** `ssot__PersonalizationDecisionPriority__c`
- **Data Type:** TEXT
- **Description:** The Personalization Decision having the  highest priority value is used on the Personalization Point. The lowest priority decision is 1, 2 is higher,

### PersonalizationPointId

- **Field API Name:** `ssot__PersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Represented parent personalization point record.

### PersonalizerId

- **Field API Name:** `ssot__PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Functionality that determines what service, if any, and configuration are needed to generate the personalization response that's  returned and used in  the Personalization Point.
