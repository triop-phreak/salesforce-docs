---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11cbe9e78438ee286135f498a035c7a055c2dee0150c2b46720aa92610a36311
title: UserProvisioningLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userprovisioninglog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userprovisioninglog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbd89a6a0a744f167a6d86cf74e6affe8c99ea47651119ca4d32ed5f8f4520e8
products:
  - Salesforce Platform
---

# UserProvisioningLog

Represents messages generated during the process of provisioning users for third-party applications. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserProvisioningLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userprovisioninglog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Details`|Details|textarea| |4000| | |
|`ExternalUserId`|External User Id|string| |150| | |
|`ExternalUsername`|External Username|string| |150| | |
|`Id`|User Provisioning Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|string| |150| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`UserProvisioningRequestId`|User Provisioning Request ID|reference| |18| | |

