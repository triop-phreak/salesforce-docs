---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0414f26ebad6d9032185cb0f67c344a227857c1b7227d326d4debd1ad2214b27
title: Actionable List DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionablelistdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionablelistdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58e65fc3f0018b6a6180bd46e918af3d6f72fb3b38909e05682549b04a865203
products:
  - Data 360
---
# Actionable List DMO

## Object Properties

**Object API Name:** `ssot__ActionableList__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssigneeId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ActionableListDefinition](#actionablelistdefinition)
- [AssigneeId](#assigneeid)
- [AssigneeObject](#assigneeobject)
- [AssigneeType](#assigneetype)
- [AssignmentStatus](#assignmentstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDate](#completiondate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssigneeId](#kq_assigneeid)
- [KQ_Id](#kq_id)
- [MemberCount](#membercount)
- [Name](#name)
- [ObjectName](#objectname)
- [Priority](#priority)
- [Status](#status)

### ActionableListDefinition

- **Field API Name:** `ssot__ActionableListDefinition__c`
- **Data Type:** TEXT
- **Description:** The list definition that's associated with the Actionable List.

### AssigneeId

- **Field API Name:** `ssot__AssigneeId__c`
- **Data Type:** TEXT
- **Description:** The person the Actionable List is assigned to.

### AssigneeObject

- **Field API Name:** `ssot__AssigneeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the assignee field record.

### AssigneeType

- **Field API Name:** `ssot__AssigneeType__c`
- **Data Type:** TEXT
- **Description:** The Assignee Type of the Actionable List.

### AssignmentStatus

- **Field API Name:** `ssot__AssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the assignment for the Actionable List.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDate

- **Field API Name:** `ssot__CompletionDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date to complete engagement with the members of the Actionable List.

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
- **Description:** The description of the Actionable List.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the ActionableList record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssigneeId

- **Field API Name:** `KQ_AssigneeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssigneeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MemberCount

- **Field API Name:** `ssot__MemberCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of members for the Actionable List.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Actionable List.

### ObjectName

- **Field API Name:** `ssot__ObjectName__c`
- **Data Type:** TEXT
- **Description:** The object the Actionable List is created for.

### Priority

- **Field API Name:** `ssot__Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the Actionable List.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Actionable List.
