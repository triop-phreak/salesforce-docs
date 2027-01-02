---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ceb5e9a4abd4cba12c9b307c74e9ac836c193c24ba701ed32c400397dc5c3ab
title: Scontrol
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-scontrol.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-scontrol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09c3cb2eeb8e8da765b30b4b418bc6eb598e0e9ffdeea4d805bb872071e51337
products:
  - Salesforce Platform
---

# Scontrol

A custom s-control, which is custom content that is hosted by the system but executed by the client application.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Scontrol](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_scontrol.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Binary`|Binary|base64| | | | |
|`BodyLength`|Binary Length|int|8| | | |
|`ContentSource`|Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|S-Control Name|string| |80| | |
|`EncodingKey`|Encoding|picklist| |40| | |
|`Filename`|Filename|string| |255| | |
|`HtmlWrapper`|HTML Body|textarea| |1048576| | |
|`Id`|Custom S-Control ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SupportsCaching`|Prebuild In Page|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

