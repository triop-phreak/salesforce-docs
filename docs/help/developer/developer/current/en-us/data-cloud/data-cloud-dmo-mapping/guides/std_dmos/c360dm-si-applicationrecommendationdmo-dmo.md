---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8417f87e855f1c64eb1e5ce89b38c42f94fcb06aea5a5058f5ffdf9ef54ddac1
title: Application Recommendation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationrecommendationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationrecommendationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e5bdf41ca31821604b75af5d5e585bfffb5f3feb28a496dae44daecb1118e14
products:
  - Data 360
---
# Application Recommendation DMO

## Object Properties

**Object API Name:** `ssot__ApplicationRecommendation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationRecommenderId** has a FOREIGNKEY relationship with the [Application Recommender DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationrecommenderdmo-dmo.md) `Id` field.


## Fields

- [ApplicationRecommenderId](#applicationrecommenderid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationRecommenderId](#kq_applicationrecommenderid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Recommendation](#recommendation)

### ApplicationRecommenderId

- **Field API Name:** `ssot__ApplicationRecommenderId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the recommendation as the recommender.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ApplicationRecommendation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationRecommenderId

- **Field API Name:** `KQ_ApplicationRecommenderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationRecommenderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the application recommendation.

### Recommendation

- **Field API Name:** `ssot__Recommendation__c`
- **Data Type:** TEXT
- **Description:** The content submitted as the recommendation.
