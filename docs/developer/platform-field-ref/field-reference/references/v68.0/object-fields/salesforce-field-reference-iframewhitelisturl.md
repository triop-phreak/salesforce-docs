---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb4022c6c9d4230cf06147464eee8e0b30c573c4982858a50b91cfb42f0fa93f
title: IframeWhiteListUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-iframewhitelisturl.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-iframewhitelisturl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b47be3a2619d21be56f506bdfb5198075b5d6db7f616c146f86a7fcadfd964cd
products:
  - Salesforce Platform
---

# IframeWhiteListUrl

Represents a list of trusted external domains that you allow to frame your Embedded Service, Surveys, and Visualforce pages. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [IframeWhiteListUrl](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_iframewhitelisturl.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Context`|IFrame Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Trusted Domain for Inline Frames ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Url`|Domain|string| |255| | |

