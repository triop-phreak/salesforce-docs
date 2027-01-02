---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a20906c3949724af74011cb533aa7e4e5a7d5a27c8e695a4ffc1894396450fb4
title: Problem Configuration Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-problemconfigurationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemconfigurationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51e9ee61874eb94a75af0ca8e5822f5d2a1c7bc841769ef03559c7ecef7ac0ac
products:
  - Data 360
---
# Problem Configuration Item DMO

The relationship between a problem and a configuration item.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProblemConfigurationItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Problem** has a FOREIGNKEY relationship with the [Problem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemdmo-dmo.md) `Id` field.
- **ConfigurationItem** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConfigurationItem](#configurationitem)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConfigurationItem](#kq_configurationitem)
- [KQ_Id](#kq_id)
- [KQ_Problem](#kq_problem)
- [Problem](#problem)
- [RelationshipType](#relationshiptype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConfigurationItem

- **Field API Name:** `ConfigurationItem__c`
- **Data Type:** TEXT
- **Description:** The configuration item that represents the external configuration item record that's related to a problem.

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

### KQ_ConfigurationItem

- **Field API Name:** `KQ_ConfigurationItem__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItem

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Problem

- **Field API Name:** `KQ_Problem__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Problem

### Problem

- **Field API Name:** `Problem__c`
- **Data Type:** TEXT
- **Description:** The problem with which a configuration item is related.

### RelationshipType

- **Field API Name:** `RelationshipType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of relationship between a configuration item and the problem, such as Affected By or Impacted By.
