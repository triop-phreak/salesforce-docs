---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 633fe2cd06b31cfbb5c68f3d7631528c3bd2f1c40a270a35a0269a6f4804116c
title: Application Recommender DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationrecommenderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationrecommenderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7adb555729a0d2300444baaf50e0b5b9e6873ad91ddeb59954ae2ff285370226
products:
  - Data 360
---
# Application Recommender DMO

## Object Properties

**Object API Name:** `ssot__ApplicationRecommender__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **RecommenderId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_Id](#kq_id)
- [KQ_RecommenderId](#kq_recommenderid)
- [Name](#name)
- [RecommendationStatus](#recommendationstatus)
- [RecommenderId](#recommenderid)
- [SubmittedDate](#submitteddate)

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The individual application that's associated with the recommender.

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
- **Description:** Required. A unique, system-generated identifier for this ApplicationRecommender record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecommenderId

- **Field API Name:** `KQ_RecommenderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecommenderId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Application Recommender.

### RecommendationStatus

- **Field API Name:** `ssot__RecommendationStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies status of the recommendation.

### RecommenderId

- **Field API Name:** `ssot__RecommenderId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the application as a recommender.

### SubmittedDate

- **Field API Name:** `ssot__SubmittedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the recommendation was submitted.
