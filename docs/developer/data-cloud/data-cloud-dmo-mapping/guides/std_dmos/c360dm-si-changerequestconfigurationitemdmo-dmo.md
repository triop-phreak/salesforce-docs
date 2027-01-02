---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df9955b9b67f955be917c95180c3b2547fab70e97f9751bb0dbb1c758c2c2cbb
title: Change Request Configuration Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-changerequestconfigurationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-changerequestconfigurationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d15f026e69574ca53d69b9ac28733341c530238ab85e33d7010841be065c9429
products:
  - Data 360
---
# Change Request Configuration Item DMO

The relationship between a change request and a configuration item.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ChangeRequestConfigurationItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ChangeRequest** has a FOREIGNKEY relationship with the [Change Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-changerequestdmo-dmo.md) `Id` field.
- **ConfigurationItem** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeRequest](#changerequest)
- [ConfigurationItem](#configurationitem)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChangeRequest](#kq_changerequest)
- [KQ_ConfigurationItem](#kq_configurationitem)
- [KQ_Id](#kq_id)
- [RelationshipType](#relationshiptype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeRequest

- **Field API Name:** `ChangeRequest__c`
- **Data Type:** TEXT
- **Description:** The change request with which a configuration item is related.

### ConfigurationItem

- **Field API Name:** `ConfigurationItem__c`
- **Data Type:** TEXT
- **Description:** The configuration item that represents the external configuration item record that's related to a change request.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChangeRequest

- **Field API Name:** `KQ_ChangeRequest__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChangeRequest

### KQ_ConfigurationItem

- **Field API Name:** `KQ_ConfigurationItem__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItem

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RelationshipType

- **Field API Name:** `RelationshipType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of relationship between a configuration item and the change request, such as Affected By or Impacted By.
