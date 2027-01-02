---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0f596e4aa387bb651d067ed5ef7097afc3076620109847d3ba6a313bff8ea08
title: ActionLinkTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionlinktemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionlinktemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35020c8ea6f748d1622c5c77e7dadc0a784b6b1f6441e1fbcc7df1cdc2921f07
products:
  - Salesforce Platform
---

# ActionLinkTemplate

Action link templates let you reuse action link definitions and package and distribute action links. An action link is a button on a feed element. Clicking an action link can take a user to another Web page, initiate a file download, or invoke an API call to an external server or Salesforce. Use action links to integrate Salesforce and third-party services into the feed. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionLinkTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionlinktemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionLinkGroupTemplateId`|Action Link Group Template ID|reference| |18| | |
|`ActionUrl`|Action URL|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Headers`|HTTP Headers|textarea| |32000| | |
|`Id`|Action Link Template ID|id| |18| | |
|`IsConfirmationRequired`|Confirmation Required|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGroupDefault`|Default Link in Group|boolean| | | | |
|`Label`|Label|string| |255| | |
|`LabelKey`|Label Key|string| |128| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkType`|Action Type|picklist| |255| | |
|`Method`|HTTP Method|picklist| |255| | |
|`Position`|Position|int|9| | | |
|`RequestBody`|HTTP Request Body|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserAlias`|Custom User Alias|string| |128| | |
|`UserVisibility`|User Visibility|picklist| |255| | |

