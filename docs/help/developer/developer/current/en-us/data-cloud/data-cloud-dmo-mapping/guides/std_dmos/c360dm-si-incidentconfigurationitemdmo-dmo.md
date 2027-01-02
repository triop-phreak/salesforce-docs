---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 701352cd44bd3c36b3dfae6944379c346db13512a165b84c273b9daa04e6261d
title: Incident Configuration Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-incidentconfigurationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentconfigurationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ac76085fa9e34cb4893aa888dddbafa2b47854fec32f22c0cade7085267138e
products:
  - Data 360
---
# Incident Configuration Item DMO

The relationship between an incident and a configuration item.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `IncidentConfigurationItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Incident** has a FOREIGNKEY relationship with the [Incident DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentdmo-dmo.md) `Id` field.
- **ConfigurationItem** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConfigurationItem](#configurationitem)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [Incident](#incident)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConfigurationItem](#kq_configurationitem)
- [KQ_Id](#kq_id)
- [KQ_Incident](#kq_incident)
- [RelationshipType](#relationshiptype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConfigurationItem

- **Field API Name:** `ConfigurationItem__c`
- **Data Type:** TEXT
- **Description:** The configuration item that represents the external configuration item record that's related to an incident.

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

### Incident

- **Field API Name:** `Incident__c`
- **Data Type:** TEXT
- **Description:** The incident with which a configuration item is related.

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

### KQ_Incident

- **Field API Name:** `KQ_Incident__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Incident

### RelationshipType

- **Field API Name:** `RelationshipType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of relationship between a configuration item and the incident, such as Affected By or Impacted By.
