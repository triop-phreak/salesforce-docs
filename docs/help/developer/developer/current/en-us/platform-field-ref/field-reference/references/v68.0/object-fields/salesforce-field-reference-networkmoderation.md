---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ae085dfa2c283811210a65b1f123f8524d497b5067f7b4565d1ae1d57493e18
title: NetworkModeration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkmoderation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkmoderation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c2cb29a3684e5d2d756bc2d5798b47c490c96f649a6b0800fe4c1374d15243f
products:
  - Salesforce Platform
---

# NetworkModeration

Represents a flag on an item in a community. This object is available in API version 30.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkModeration](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkmoderation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EntityId`|Entity ID|reference| |18| | |
|`Id`|Community Moderation ID|id| |18| | |
|`ModerationType`|Moderation Type|picklist| |40| | |
|`NetworkId`|Network ID|reference| |18| | |
|`Note`|Notes|textarea| |1000| | |
|`Visibility`|Visibility|picklist| |40| | |

