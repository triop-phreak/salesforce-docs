---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 928ae20917aab77e8b209aecac45bd34657f4286b76e0638797240294284f221
title: ConnectApi.ActivitySharingInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-activity-sharing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activity-sharing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15036a300706ab285be38f1d3a27371496edb9a71d0fa4b30dfc89e3aafe60cf
products:
  - Salesforce Platform
---

# ConnectApi.ActivitySharingInput

Defines who a captured email or event is shared with.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`groupsTo​ShareWith`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of IDs for the groups that you share the activity with. Valid only if `sharingType` is `MyGroups`.|Optional|39.0|
|`sharingType`|[`ConnectApi.​Activity​SharingType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivitysharingtype)|Type of sharing operation. Values are:<ul><li>`Everyone`—The activity is shared with everyone.</li><li>`MyGroups`—The activity is shared only with a selection of the context user’s groups.</li><li>`OnlyMe`—The activity is private.</li></ul>|Required|39.0|

