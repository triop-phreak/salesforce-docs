---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8c70085f178f81495e436ebc0604bc2f51763cec5bbd6023bc6b22a7973d973
title: MyDomainDiscoverableLogin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mydomaindiscoverablelogin.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mydomaindiscoverablelogin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f6a04a5c3a8564804db6fdda88d180bc266364a1dd20363ad1b6622b987472a
products:
  - Salesforce Platform
---

# MyDomainDiscoverableLogin

Represents configuration settings when the My Domain login page type is Discovery. Login Discovery provides an identity-first login experience, where the login page contains the identifier field only. Based on the identifier entered, a handler determines how to authenticate the user. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MyDomainDiscoverableLogin](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mydomaindiscoverablelogin.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexHandlerId`|Class ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ExecuteApexHandlerAsId`|User ID|reference| |18| | |
|`Id`|My Domain Discoverable Login ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsernameLabel`|Login Prompt|string| |255| | |

