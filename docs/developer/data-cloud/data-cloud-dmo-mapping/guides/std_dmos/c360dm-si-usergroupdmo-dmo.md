---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b548d99de051b49cbdfd309c37bef2271a111e0ce4788721c3989dc610cf908
title: User Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-usergroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 475499a89911840d450bef26c2281c5d4b69e52f72d276abbe24021b9af402f1
products:
  - Data 360
---
# User Group DMO

## Object Properties

**Object API Name:** `ssot__UserGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UserGroupId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [Alias](#alias)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [hasRoutingConfiguration](#hasroutingconfiguration)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isQueue](#isqueue)
- [IsRegularGroup](#isregulargroup)
- [IsRole](#isrole)
- [KQ_Id](#kq_id)
- [KQ_UserGroupId](#kq_usergroupid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [UserGroupId](#usergroupid)

### Alias

- **Field API Name:** `ssot__Alias__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the group. Corresponds to Label on the user interface.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### hasRoutingConfiguration

- **Field API Name:** `ssot__hasRoutingConfiguration__c`
- **Data Type:** TEXT
- **Description:** True if the queue-type User Group can be configured to become real-time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this UserGroup record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isQueue

- **Field API Name:** `ssot__isQueue__c`
- **Data Type:** TEXT
- **Description:** True if the User Group defines a queue, which is a sequenced collection of entities that are added at one end and removed at the other.

### IsRegularGroup

- **Field API Name:** `ssot__IsRegularGroup__c`
- **Data Type:** TEXT
- **Description:** True if the user group is any type other than Queue or Role.

### IsRole

- **Field API Name:** `ssot__IsRole__c`
- **Data Type:** TEXT
- **Description:** True if the User Group defines a Role such as HR Employee Experience or HR Employee Experience. Due to design change role information won't be used in the User group but it is available in the Role DMO.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UserGroupId

- **Field API Name:** `KQ_UserGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserGroupId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. This name is unique by group type and corresponds to Group Name in the user interface. Note: When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record. Only your Salesforce org’s internal users can access this field. Maximum size is 255 characters.

### UserGroupId

- **Field API Name:** `ssot__UserGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
