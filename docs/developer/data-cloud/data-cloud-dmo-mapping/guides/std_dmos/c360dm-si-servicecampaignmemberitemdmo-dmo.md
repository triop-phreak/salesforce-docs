---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1644bc05d6c846dbef2a25fe549366c83a2c52c7dcb3c3305f9d2b47bc04a9e9
title: Service Campaign Member Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-servicecampaignmemberitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-servicecampaignmemberitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83719d210b0a2254da57639c1f572ffe02cf94ebebf2826addfb5a97cd95a38e
products:
  - Data 360
---
# Service Campaign Member Item DMO

Represents an attribute and value pair associated with a service campaign member.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ServiceCampaignMemberItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ServiceCampaignMemberId** has a FOREIGNKEY relationship with the [Service Campaign Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-servicecampaignmemberdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [ItemNameText](#itemnametext)
- [ItemValueText](#itemvaluetext)
- [KQ_Id](#kq_id)
- [KQ_ServiceCampaignMemberId](#kq_servicecampaignmemberid)
- [ServiceCampaignMemberId](#servicecampaignmemberid)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemNameText

- **Field API Name:** `ItemNameText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the item name text.

### ItemValueText

- **Field API Name:** `ItemValueText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the item value text.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ServiceCampaignMemberId

- **Field API Name:** `KQ_ServiceCampaignMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceCampaignMemberId

### ServiceCampaignMemberId

- **Field API Name:** `ServiceCampaignMemberId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
