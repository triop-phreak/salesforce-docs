---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdc972e0a8a48c69e34da1974be843bf714b03d55afc16c1dc9c85a58740568f
title: ManagedContentChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-managedcontentchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-managedcontentchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29db05b40ceb165f7a37bb0466baae41d011a76443e32ba67b2dfe2bb5ca3834
products:
  - Salesforce Platform
---

# ManagedContentChannel

Represents the details of a CMS channel. CMS channels correspond to managed content publishing endpoints. They deliver published content from your Salesforce CMS workspaces to an audience. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ManagedContentChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_managedcontentchannel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CacheControlMaxAge`|Cache Control Max Age|long|18| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Domain`|Domain ID|picklist| |255| | |
|`DomainHostName`|Host name of the Domain|string| |765| | |
|`Id`|Managed Content Channel ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MediaCacheControlMaxAge`|Media Cache Control Max Age|long|18| | | |
|`Name`|Managed Content Channel Name|string| |255| | |
|`OptionsIsCacheControlPublic`|CacheControl header for this Channel should be set to Public|boolean| | | | |
|`OptionsIsDomainLocked`|The Domain field is editable or read only for this Channel|boolean| | | | |
|`OptionsIsSearchable`|Content Is Searchable in this Channel|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Managed Content Channel Type|picklist| |255| | |

