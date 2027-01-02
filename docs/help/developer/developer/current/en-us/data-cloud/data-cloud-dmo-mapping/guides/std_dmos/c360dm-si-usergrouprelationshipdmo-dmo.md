---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7c0bb04f0aafca2dfa0ee25e60ed672eb930f36aafb652acbaddc9af2f11603
title: User Group Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-usergrouprelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergrouprelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6befd675cef54be155c7a19baa8a2b99afb967595a7f92ccbc048a4e7b12c90a
products:
  - Data 360
---
# User Group Relationship DMO

## Object Properties

**Object API Name:** `ssot__UserGroupRelationship__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedUserGroupId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **UserGroupId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **RelatedUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelatedUserGroupId](#kq_relatedusergroupid)
- [KQ_RelatedUserId](#kq_relateduserid)
- [KQ_UserGroupId](#kq_usergroupid)
- [Name](#name)
- [RelatedUserGroupId](#relatedusergroupid)
- [RelatedUserId](#relateduserid)
- [UserGroupId](#usergroupid)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the User Group Relationship.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this UserGroupRelationship record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedUserGroupId

- **Field API Name:** `KQ_RelatedUserGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedUserGroupId

### KQ_RelatedUserId

- **Field API Name:** `KQ_RelatedUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedUserId

### KQ_UserGroupId

- **Field API Name:** `KQ_UserGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserGroupId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the User Group Relationship.

### RelatedUserGroupId

- **Field API Name:** `ssot__RelatedUserGroupId__c`
- **Data Type:** TEXT
- **Description:** A set of system users with common characteristics. User Groups are often created to simplify the granting of system privileges and granting of access to resources. Queues and Roles are examples of User Groups.

### RelatedUserId

- **Field API Name:** `ssot__RelatedUserId__c`
- **Data Type:** TEXT
- **Description:** An account (a person or a machine) that can log in to use the deployed software system.

### UserGroupId

- **Field API Name:** `ssot__UserGroupId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the Group. This is a relationship field. Maximum size is 15 characters.
