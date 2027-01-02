---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89ee56d17f5c5a3d362618f2fd160fc56d6bfdc352d3c7e612cc7df72ac3a4c7
title: OauthTokenExchHandlerApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-oauthtokenexchhandlerapp.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-oauthtokenexchhandlerapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbfaacb45fceb44ca3f13a7b280657a9a3e33d691b7e6babfc1ba9b497f000e9
products:
  - Salesforce Platform
---

# OauthTokenExchHandlerApp

Represents the enablement settings for a specific Salesforce connected app or external client app that’s enabled for the token exchange handler. A handler can be enabled for multiple apps. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OauthTokenExchHandlerApp](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_oauthtokenexchhandlerapp.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexExecutionUserId`|User ID|reference| |18| | |
|`ConnectedApplicationId`|Connected App ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalClientApplicationId`|External Client Application ID|reference| |18| | |
|`Id`|Oauth Token Exchange Handler App ID|id| |18| | |
|`IsDefault`|Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OauthTokenExchangeHandlerId`|Oauth Token Exchange Handler ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

