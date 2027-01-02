---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ac50ba7f6e0ff320a00f1ba3fe3dfe99c5dcd552b589c2783ff602b7535d341
title: CallCoachConfigModifyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-callcoachconfigmodifyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-callcoachconfigmodifyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6ffd1fe4130d85c5c4fd368208e667c169cce34241f0a2faa287f0b9087145e
products:
  - Salesforce Platform
---

# CallCoachConfigModifyEvent

Notifies subscribers of a Conversation Insights configuration change. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CallCoachConfigModifyEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeType`|Change Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`OrganizationId`|Organization ID|string| |18| | |
|`ProviderIdChange`|Provider ID Change|string| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |

