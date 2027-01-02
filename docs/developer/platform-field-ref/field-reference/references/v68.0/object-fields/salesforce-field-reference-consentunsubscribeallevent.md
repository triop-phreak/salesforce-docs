---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 651887ad8dfbc4707537af13ab078a35b47c11fd52bca5c9e5052bb34575658c
title: ConsentUnsubscribeAllEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-consentunsubscribeallevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-consentunsubscribeallevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35432663bee52d091e008247baccbb1c751455cf7e282a5c5a877a46572015a7
products:
  - Salesforce Platform
---

# ConsentUnsubscribeAllEvent

Notifies subscribers when a user unsubscribes from all communications on a preference form created in Preference Manager. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ConsentUnsubscribeAllEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created on date|datetime| | | | |
|`EventDetails`|Event Details|textarea| |32000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |

