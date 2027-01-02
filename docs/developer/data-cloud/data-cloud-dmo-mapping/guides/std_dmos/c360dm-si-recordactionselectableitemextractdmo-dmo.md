---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21ffa51b64d612c08a0f34f2be6e9a7f246c136864420853b08da2e568a8ea1e
title: Record Action Selectable Item Extract DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recordactionselectableitemextractdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recordactionselectableitemextractdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20cf6e0d448be4bcfc7d47534991348ecf0056f6a656a615de828d10370f58aa
products:
  - Data 360
---
# Record Action Selectable Item Extract DMO

## Object Properties

**Object API Name:** `ssot__RecordActionSelectableItemExtract__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActionId](#actionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeploymentItemName](#deploymentitemname)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RecordActionDeploymentId](#recordactiondeploymentid)
- [RecordActionDeploymentItemType](#recordactiondeploymentitemtype)
- [RecordActionDeploymentType](#recordactiondeploymenttype)
- [RecordActionSelectableItemName](#recordactionselectableitemname)

### ActionId

- **Field API Name:** `ssot__ActionId__c`
- **Data Type:** TEXT
- **Description:** The record id of the kind of Action that a Record Action Selectable Item represents, for example a WebLink, a FlowDefintionView or a QuickActionDefinition.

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

### DeploymentItemName

- **Field API Name:** `ssot__DeploymentItemName__c`
- **Data Type:** TEXT
- **Description:** Short description of a deployment item.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Record Action Selectable Item Extract.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RecordActionSelectableItemExtract record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RecordActionDeploymentId

- **Field API Name:** `ssot__RecordActionDeploymentId__c`
- **Data Type:** TEXT
- **Description:** The ID of a deployment item, but not a relationship to a reference entity storing more details about it.

### RecordActionDeploymentItemType

- **Field API Name:** `ssot__RecordActionDeploymentItemType__c`
- **Data Type:** TEXT
- **Description:** Types of Deployment Items include: QuickAction, Omniscript and Flow.

### RecordActionDeploymentType

- **Field API Name:** `ssot__RecordActionDeploymentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the record action deployment type.

### RecordActionSelectableItemName

- **Field API Name:** `ssot__RecordActionSelectableItemName__c`
- **Data Type:** TEXT
- **Description:** The name or id of a selectabe item related to the deployment item.
