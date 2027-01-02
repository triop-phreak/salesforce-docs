---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2f53da50dffc9c652061fca2d8c706d5eb223e17b645b323992a5dbbc1d57ea
title: ApexTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdf8b726d35d4c2dc67796712fdd1d57b6cbe5b123c1705f15bf786ed871ca6d
products:
  - Salesforce Platform
---

# ApexTrigger

Represents an Apex trigger.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTrigger](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextrigger.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|Api Version|double| | |18|1|
|`Body`|Body|textarea| |1000000| | |
|`BodyCrc`|Body CRC|double| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Apex Trigger ID|id| |18| | |
|`IsValid`|Is Valid|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LengthWithoutComments`|Size Without Comments|int|9| | | |
|`Name`|Name|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TableEnumOrId`|Custom Object Definition ID|picklist| |40| | |
|`UsageAfterDelete`|AfterDelete|boolean| | | | |
|`UsageAfterInsert`|AfterInsert|boolean| | | | |
|`UsageAfterUndelete`|AfterUndelete|boolean| | | | |
|`UsageAfterUpdate`|AfterUpdate|boolean| | | | |
|`UsageBeforeDelete`|BeforeDelete|boolean| | | | |
|`UsageBeforeInsert`|BeforeInsert|boolean| | | | |
|`UsageBeforeUpdate`|BeforeUpdate|boolean| | | | |
|`UsageIsBulk`|IsBulk|boolean| | | | |

