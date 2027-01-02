---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae109e1b22ec4cbe74453b2ea6cc44c4cb1b5b30bc2103ea4151edd363952073
title: ConnectApi.ActionLinkGroupDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-action-link-group-definition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-action-link-group-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c38cd2eb13fd2c1d8516064908a1e882308cc90e0ab0607fdb30f6e3fa384034
products:
  - Salesforce Platform
---

# ConnectApi.ActionLinkGroupDefinition

The definition of an action link group. Information in the action link group definition can be sensitive to a third party (for example, OAuth bearer token headers). For this reason, only calls made from the Apex namespace that created the action link group definition can read, modify, or delete the definition. In addition, the user making the call must have created the definition or have View All Data permission.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionLinks`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​ActionLinkDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-action-link-definition.md#connectapiactionlinkdefinition)>|A collection of action link definitions that make up the action link group. Within an action link group, action links are displayed in the order listed in the `actionLinks` property of the `ConnectApi.ActionLinkGroupDefinitionInput` class. Within a feed item, action link groups are displayed in the order specified in the `actionLinkGroupIds` property of the `ConnectApi.AssociatedActionsCapabilityInput` class.|33.0|
|`category`|[`ConnectApi.​PlatformAction​GroupCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiplatformactiongroupcategory)|Indicates the priority and location of the action links. Values are:<ul><li>`Primary`—The action link group is displayed in the body of the feed element.</li><li>`Overflow`—The action link group is displayed in the overflow menu of the feed element.</li></ul>|33.0|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|33.0|
|`executions​Allowed`|[`ConnectApi.​ActionLink​ExecutionsAllowed`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactionlinkexecutionsallowed)|Defines the number of times an action link can be executed. Values are:<ul><li>`Once`—An action link can be executed only one time across all users.</li><li>`OncePerUser`—An action link can be executed only one time for each user.</li><li>`Unlimited`—An action link can be executed an unlimited number of times by each user. If the action link’s `actionType` is `Api` or `ApiAsync`, you can’t use this value.</li></ul>|33.0|
|`expirationDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z, that represents the date and time this action group expires and can no longer be executed. If the value is `null`, there isn’t an expiration date.|33.0|
|`id`|String|18-character ID of the action link group definition.|33.0|
|`modifiedDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|33.0|
|`templateId`|String|The ID of the action link group template from which to instantiate this action link group, or `null` if this group isn’t associated with a template.|33.0|
|`url`|String|The URL for this action link group definition.|33.0|

