---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89bd9cc464a0a419613c61f7d346ba3d1d7dd96e93e36e53c8a0e54bc8f6d457
title: WebLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-weblink.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-weblink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cac2a8b11447a59edff2b4ffc80c818ac346641cc31cb6ff32f4c300cd0efc56
products:
  - Salesforce Platform
---

# WebLink

Represents a custom link to a URL or Scontrol.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_weblink.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DisplayType`|Display Type|picklist| |40| | |
|`EncodingKey`|Link Encoding|picklist| |40| | |
|`HasMenubar`|Show Menu Bar|boolean| | | | |
|`HasScrollbars`|Show Scrollbars|boolean| | | | |
|`HasToolbar`|Show Toolbars|boolean| | | | |
|`Height`|Height (in pixels)|int|9| | | |
|`Id`|Custom Link ID|id| |18| | |
|`IsProtected`|Protected Component|boolean| | | | |
|`IsResizable`|Resizeable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkType`|Content Source|picklist| |40| | |
|`MasterLabel`|Label|string| |240| | |
|`Name`|Name|string| |240| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OpenType`|Behavior|picklist| |40| | |
|`PageOrSobjectType`|Page or sObject Type Name|picklist| |40| | |
|`Position`|Window Position|picklist| |40| | |
|`RequireRowSelection`|Require Row Selection|boolean| | | | |
|`ScontrolId`|Custom S-Control ID|reference| |18| | |
|`ShowsLocation`|Show Address Bar|boolean| | | | |
|`ShowsStatus`|Show Status Bar|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Url`|URL|textarea| |1048576| | |
|`Width`|Width (in pixels)|int|9| | | |

