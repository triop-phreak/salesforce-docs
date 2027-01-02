---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47aaa2c3dc1b39db903b23a36fa242450619f34900f00f97ee99222b01228eea
title: UserProvisioningRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userprovisioningrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userprovisioningrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 534cac3a356f541f2c9cfae45192c8a3a9f6b963fc8360b653537133513da212
products:
  - Salesforce Platform
---

# UserProvisioningRequest

Represents an individual provisioning request to create, update, or delete a single user account in a third-party service system (or another Salesforce organization). This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserProvisioningRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userprovisioningrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppName`|App Name|string| |150| | |
|`ApprovalStatus`|Approval Status|picklist| |255| | |
|`ConnectedAppId`|Connected App ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalUserId`|External User Id|string| |150| | |
|`Id`|User Provisioning Request ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ManagerId`|User ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`Operation`|Operation|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|User Provisioning Request ID|reference| |18| | |
|`RetryCount`|Retry Count|int|9| | | |
|`SalesforceUserId`|User ID|reference| |18| | |
|`ScheduleDate`|Scheduled Provisioning Time|datetime| | | | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserProvAccountId`|User Provisioning Account ID|reference| |18| | |
|`UserProvConfigId`|User Provisioning Configuration ID|reference| |18| | |

## UserProvisioningRequestShare

Sharing for UserProvisioningRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

