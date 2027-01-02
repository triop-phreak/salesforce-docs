---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0238c8b697b2453e2d5578fd85902339e91a2045901af4570d0d40d21b075026
title: LiveChatDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatdeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatdeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c43404e8702577256d20717f49fc65fe8edf3cf8bbc84b0af180cd8b4b4c9f9
products:
  - Salesforce Platform
---

# LiveChatDeployment

Represents the general settings for deploying Live Agent on a website. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatDeployment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatdeployment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BrandingId`|Static Resource ID|reference| |18| | |
|`ConnectionTimeoutDuration`|Idle Connection Timeout Duration|int|9| | | |
|`ConnectionWarningDuration`|Idle Connection Warning Duration|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Domains`|Permitted Domains|textarea| |4096| | |
|`HasTranscriptSave`|Allow Visitors to Save Transcripts|boolean| | | | |
|`Id`|Chat Deployment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Chat Deployment Name|string| |80| | |
|`MobileBrandingId`|Static Resource ID|reference| |18| | |
|`OptionsHasPrechatApi`|Allow Access to Prechat API|boolean| | | | |
|`SiteId`|Site ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WindowTitle`|Chat Window Title|string| |80| | |

