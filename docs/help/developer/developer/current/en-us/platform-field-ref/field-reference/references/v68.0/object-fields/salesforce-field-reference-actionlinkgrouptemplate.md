---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 738258a91053ba4436ba9524f2bb3ada5536431e9aab68caeede3284da8b6de0
title: ActionLinkGroupTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionlinkgrouptemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionlinkgrouptemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b653bd942eccf3b61b89e4d49962b9c1a3a981b9d61e9ca9f6ed6a5b7da5d4e3
products:
  - Salesforce Platform
---

# ActionLinkGroupTemplate

Action link templates let you reuse action link definitions and package and distribute action links. An action link is a button on a feed element. Clicking on an action link can take a user to another Web page, initiate a file download, or invoke an API call to an external server or Salesforce. Use action links to integrate Salesforce and third-party services into the feed. Every action link belongs to an action link group and action links within the group are mutually exclusive. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionLinkGroupTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionlinkgrouptemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Category`|Category|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`ExecutionsAllowed`|Executions Allowed|picklist| |255| | |
|`HoursUntilExpiration`|Hours until Expiration|int|9| | | |
|`Id`|Action Link Group Template ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPublished`|Published|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

