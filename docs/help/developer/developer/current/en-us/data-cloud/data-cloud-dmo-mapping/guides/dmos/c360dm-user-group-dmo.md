---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52653a741dbe02fb4614c3bd4987a1f94779b8fe4eca7ac5a240e1e8887b923a
title: User Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-user-group-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-user-group-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd08dddaf97f0706119edc72a327cf818d8eedd99dfbb0221cfa55c716190d07
products:
  - Data 360
---
# User Group DMO

The User Group DMO represents a grouping of system users with common characteristics to simplify the granting of privileges and access to resources.

## Object API Name

`ssot__UserGroup__dlm`

## Category

Profile

## Primary Subject Area

## Primary Key

User Group Id (`ssot__Id__c`)

## Relationships

| Object     | Field      | Cardinality      | Related Object | Related Field |
| ---------- | ---------- | ---------------- | -------------- | ------------- |
| Agent Work | User Group | Many To One: N:1 | User Group     | User Group ID |
| User       | User Group | Many To One: N:1 | User Group     | User Group ID |
| User Group | User Group | Many To One: N:1 | User Group     | User Group ID |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Alias                 | `ssot__Alias__c`                  | The alias for the user group.                                                                                                                                         | text      |
| Created Date          | `ssot__CreatedDate__c`            | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the user group.                                                                          | text      |
| Is Queue              | `ssot__IsQueue__c`                | An indicator if the user group is a queue.                                                                                                                            | dateTime  |
| Is Regular Group      | `ssot__IsRegularGroup__c`         | An indicator if the user group is a regular group.                                                                                                                    | text      |
| Is Role               | `ssot__IsRole__c`                 | An indicator if the user group is a role.                                                                                                                             | text      |
| Last Modified Date    | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Name                  | `ssot__Name___c`                  | The name of the user group.                                                                                                                                           | text      |
| User Group            | `ssot__UserGroupId__c`            | A reference ID to the user group for the user group.                                                                                                                  | text      |
| User Group ID         | `ssot__Id__c`                     | A unique ID used as the primary key for the user group DMO.                                                                                                           | text      |
