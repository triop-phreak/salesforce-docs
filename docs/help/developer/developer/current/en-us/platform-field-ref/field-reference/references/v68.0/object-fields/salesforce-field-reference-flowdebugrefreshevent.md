---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbb86352026d6f8d1a824e8d1e20ea15678d6314b91e8e80a6397db0460e91c3
title: FlowDebugRefreshEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowdebugrefreshevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowdebugrefreshevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef7873b8ed3b13bdf6be3b8fbda43044fe09aa350dc1f2dfc5108252aa55ce6e
products:
  - Salesforce Platform
---

# FlowDebugRefreshEvent

Notifies subscribers when a flow debug run pauses or completes and its debug output panel in Flow Builder can be refreshed. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FlowDebugRefreshEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`FlowVersion`|Flow Version ID|string| |18| | |
|`InterviewGuid`|Interview Guid|string| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |

