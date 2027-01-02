---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46bcc54dbf6641c2f08122982dfba1da7f1bdcfc3c01d9f627d9c46fea0e06c1
title: NetworkMemberGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkmembergroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkmembergroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c49d5073b35b73fe390c785ffe410944a95d8cb79596b0605fb5c011c69f8459
products:
  - Salesforce Platform
---

# NetworkMemberGroup

Represents a group of members in an Experience Cloud site. Members can be either users in your internal org or external users assigned portal profiles. An administrator adds members to an Experience Cloud site by adding a profile or a permission set, and any user with the profile or permission set becomes a member of the site. This object is available in API version 26.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkMemberGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkmembergroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignmentStatus`|Assignment Status|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Network Member Group ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

