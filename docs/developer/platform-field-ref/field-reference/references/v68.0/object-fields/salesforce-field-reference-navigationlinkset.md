---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57b7382dbe36aedbe52f5baccec12c908dfbb84260d8617433be5ff7104a76d6
title: NavigationLinkSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-navigationlinkset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-navigationlinkset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f159a7ab166139a6f455c98ab131a25a3ba7d336b8dd7ac207e3b255775dd4f
products:
  - Salesforce Platform
---

# NavigationLinkSet

Represents the navigation menu in an Experience Cloud site. A navigation menu consists of items that users can click to go to other parts of the site. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NavigationLinkSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_navigationlinkset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Navigation Link Set ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`NetworkId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

