---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfa25be327d03aef587fbe7760e44f3fb1b2bff6e3fa372f1a1a768938f9d480
title: ApexPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apexpage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apexpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c53523cf00d28203f6e5f54081502e4f71cbe83c133e0074ace4aee67cd4110
products:
  - Salesforce Platform
---

# ApexPage

Represents a single Visualforce page.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexPage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apexpage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|Api Version|double| | |18|1|
|`ControllerKey`|Controller Key|string| |255| | |
|`ControllerType`|Controller Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`Id`|Visualforce Page ID|id| |18| | |
|`IsAvailableInTouch`|Available for Lightning Experience, Experience Builder sites, and the mobile app|boolean| | | | |
|`IsConfirmationTokenRequired`|Require CSRF protection on GET requests|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Markup`|Markup|textarea| |1048576| | |
|`MasterLabel`|Label|string| |80| | |
|`Name`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

