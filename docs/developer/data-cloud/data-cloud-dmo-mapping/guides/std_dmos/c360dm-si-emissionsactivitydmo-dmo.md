---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c86e3e1cbe6f468fce954d7ff720bd30b1c4ac593c0e67a6dcb692ebf42bdcb2
title: Emissions Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emissionsactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 954223eb96ba0a9f4d28cbce72505b40b05aaf79ec1420e0751627c5ea24c073
products:
  - Data 360
---
# Emissions Activity DMO

Represents a company’s emission generating activities and the greenhouse gas categories that are used to aggregate emissions for these activities.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmissionsActivity_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataSourceType](#datasourcetype)
- [EmissionsActivityName](#emissionsactivityname)
- [EmissionsScopeCategory](#emissionsscopecategory)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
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

### DataSourceType

- **Field API Name:** `DataSourceType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data source type.

### EmissionsActivityName

- **Field API Name:** `EmissionsActivityName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emissions activity name.

### EmissionsScopeCategory

- **Field API Name:** `EmissionsScopeCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emissions scope category.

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
