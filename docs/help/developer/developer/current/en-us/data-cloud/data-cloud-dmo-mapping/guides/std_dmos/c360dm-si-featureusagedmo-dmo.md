---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cf3c0f891c36c40b4a6b66707552f171d73bfdc37034dd3d0a353e6d8812b38
title: Feature Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-featureusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-featureusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3918f8413f33da9bd8e97a8505a1d15a63445f90f8bfcc1147f931e0eb3df9c8
products:
  - Data 360
---
# Feature Usage DMO

Captures actions triggered by the CSR

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FeatureUsage_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContextTagsList](#contexttagslist)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EventType](#eventtype)
- [FeatureName](#featurename)
- [FeatureTagsList](#featuretagslist)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ProductName](#productname)
- [UsageCreationDateTime](#usagecreationdatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContextTagsList

- **Field API Name:** `ContextTagsList__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the context tags list.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EventType

- **Field API Name:** `EventType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the event type.

### FeatureName

- **Field API Name:** `FeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the feature name.

### FeatureTagsList

- **Field API Name:** `FeatureTagsList__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the feature tags list.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProductName

- **Field API Name:** `ProductName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product name.

### UsageCreationDateTime

- **Field API Name:** `UsageCreationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the usage creation date time.
