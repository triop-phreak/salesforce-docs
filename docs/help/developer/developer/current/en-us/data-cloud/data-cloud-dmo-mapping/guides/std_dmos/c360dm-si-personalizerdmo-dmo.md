---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aa482ff774e54fecd1c1fa98eece1fb6e1b14ba3840ea90d5c106d5e0d87b03
title: Personalizer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personalizerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab62da556bd752771d033dcca62e9146b94c6826384c31ee83f65189ba8101c7
products:
  - Data 360
---
# Personalizer DMO

## Object Properties

**Object API Name:** `ssot__Personalizer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CatalogDataGraph](#catalogdatagraph)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentObjectName](#contentobjectname)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Goal](#goal)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [LastRefreshDateTime](#lastrefreshdatetime)
- [LastRefreshStatus](#lastrefreshstatus)
- [LastSuccessfulRefreshDateTime](#lastsuccessfulrefreshdatetime)
- [LastTrainedDateTime](#lasttraineddatetime)
- [Name](#name)
- [PersonalizerTrainingStatus](#personalizertrainingstatus)
- [ProfileDataGraphId](#profiledatagraphid)

### CatalogDataGraph

- **Field API Name:** `ssot__CatalogDataGraph__c`
- **Data Type:** TEXT
- **Description:** The objects being recommended. For example, Goods Product.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentObjectName

- **Field API Name:** `ssot__ContentObjectName__c`
- **Data Type:** TEXT
- **Description:** A reference to a Object  which provides content for this Recommender.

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
- **Description:** Required. Description of the personalizer. Maximum size is 255 characters.

### Goal

- **Field API Name:** `ssot__Goal__c`
- **Data Type:** TEXT
- **Description:** What the Personalizer tries to achieve. Examples include: Recommender Goal, Maximize Revenue, None.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Personalizer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### LastRefreshDateTime

- **Field API Name:** `ssot__LastRefreshDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the refresh process last run.

### LastRefreshStatus

- **Field API Name:** `ssot__LastRefreshStatus__c`
- **Data Type:** TEXT
- **Description:** The state of the last running of the process that performs the refresh.

### LastSuccessfulRefreshDateTime

- **Field API Name:** `ssot__LastSuccessfulRefreshDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the refresh process last run to successful completion.

### LastTrainedDateTime

- **Field API Name:** `ssot__LastTrainedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the model was last run with training data.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The primary name or label for this Personalizer record. Maximum size is 255 characters.

### PersonalizerTrainingStatus

- **Field API Name:** `ssot__PersonalizerTrainingStatus__c`
- **Data Type:** TEXT
- **Description:** Recommender status values include: NONE, PROCESSING, FAILURE, COMPLETE.

### ProfileDataGraphId

- **Field API Name:** `ssot__ProfileDataGraphId__c`
- **Data Type:** TEXT
- **Description:** A DataGraph with a Profile as its primary DMO.
