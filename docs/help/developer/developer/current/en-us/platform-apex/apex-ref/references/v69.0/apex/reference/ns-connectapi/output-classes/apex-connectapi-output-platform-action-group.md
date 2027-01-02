---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8289e31e730ebfd57569d827cfd1919b60be007b54bc77fc6297268fc6be7bb9
title: ConnectApi.PlatformActionGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-platform-action-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-platform-action-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc0ad6d866bed29088bc5c50f8753cd644bfe20dae3911887b1b88c4a12ae72c
products:
  - Salesforce Platform
---

# ConnectApi.PlatformActionGroup

A platform action group instance with state appropriate for the context user.

Action link groups are one type of platform action group and are therefore represented as `ConnectApi.PlatformActionGroup` output classes.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`category`|[`ConnectApi.​PlatformAction​GroupCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiplatformactiongroupcategory)|Indicates the priority and relative locations of platform actions. Values are:<ul><li>`Primary`—The action link group is displayed in the body of the feed element.</li><li>`Overflow`—The action link group is displayed in the overflow menu of the feed element.</li></ul>|33.0|
|`id`|String|The 18-character ID or an opaque string ID of the platform action group.<br/>If the `ConnectApi.PlatformAction` `type` is `QuickAction` and the `subtype` is `Create`, this value is `null`.|33.0|
|`modifiedDate`|Datetime|ISO 8601 date string, for example, 2014-02-25T18:24:31.000Z.|33.0|
|`platform​Actions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​PlatformAction`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-platform-action.md#connectapiplatformaction)>|The platform action instances for this group.<br/>Within an action link group, action links are displayed in the order listed in the `actionLinks` property of the `ConnectApi.ActionLinkGroup​DefinitionInput` class. Within a feed item, action link groups are displayed in the order specified in the `actionLinkGroupIds` property of the `ConnectApi.AssociatedActions​CapabilityInput` class.|33.0|
|`url`|String|The URL for this platform action group.<br/>If the `ConnectApi.PlatformAction` `type` is `QuickAction` and the `subtype` is `Create`, this value is `null`.|33.0|

**See Also**  


-   [ConnectApi.AbstractRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-abstract-recommendation.md)
-   [ConnectApi.AssociatedActionsCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-associated-actions-capability.md)

