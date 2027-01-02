---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de87136f7bf2407f90e4e2959a7cd45be8d175b760f7c1982ad761d3dc98f5ca
title: ConnectApi.ActionLinkGroupDefinitionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-action-link-group-definition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-action-link-group-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5b67094f25c83c43b7e3106c91374f91937054acca35603b7afaa726c24b97a
products:
  - Salesforce Platform
---

# ConnectApi.ActionLinkGroupDefinitionInput

The definition of an action link group. All action links must belong to a group. Action links in a group are mutually exclusive and share some properties. Define standalone actions in their own action group.

Action link definition can be sensitive to a third party (for example, OAuth bearer token headers). For this reason, only calls made from the Apex namespace that created the action link definition can read, modify, or delete the definition. In addition, the user making the call must have created the definition or have View All Data permission.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionLinks`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​ActionLink​DefinitionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-action-link-definition.md#connectapiactionlinkdefinitioninput)>|The action links that make up this group. <br/>Within an action link group, action links are displayed in the order listed in the `actionLinks` property of the `ConnectApi.ActionLinkGroup​DefinitionInput` class. Within a feed item, action link groups are displayed in the order specified in the `actionLinkGroupIds` property of the `ConnectApi.AssociatedActions​CapabilityInput` class.<br/>You can create up to three action links in a `Primary` group and up to four in an `Overflow` group.|Required to instantiate this action link group without a template. <br/>To instantiate from a template, don’t specify a value.|33.0|
|`category`|[`ConnectApi.​PlatformAction​GroupCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiplatformactiongroupcategory)|Indicates the priority and relative locations of action links in an associated feed item. Values are:<ul><li>`Primary`—The action link group is displayed in the body of the feed element.</li><li>`Overflow`—The action link group is displayed in the overflow menu of the feed element.</li></ul>|Required to instantiate this action link group without a template. <br/>To instantiate from a template, don’t specify a value.|33.0|
|`executions​Allowed`|[`ConnectApi.​ActionLink​ExecutionsAllowed`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactionlinkexecutionsallowed)|Defines the number of times an action link can be executed. Values are:<ul><li>`Once`—An action link can be executed only one time across all users.</li><li>`OncePerUser`—An action link can be executed only one time for each user.</li><li>`Unlimited`—An action link can be executed an unlimited number of times by each user. If the action link’s `actionType` is `Api` or `ApiAsync`, you can’t use this value.</li></ul>|Required to instantiate this action link group without a template. <br/>To instantiate from a template, don’t specify a value.|33.0|
|`expirationDate`|`Datetime`|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z, that represents the date and time this action link group is removed from associated feed items and can no longer be executed. The `expirationDate` must be within one year of the creation date.<br/>If the action link group definition includes an OAuth token, it is a good idea to set the expiration date of the action link group to the same value as the expiration date of the OAuth token so that users can’t execute the action link and get an OAuth error.<br/>To set a date when instantiating from a template, see Set the Action Link Group Expiration Time in [Design Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_design.htm&type=5).|Required to instantiate this action link group without a template. <br/>Optional to instantiate from a template.|33.0|
|`templateBindings`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​ActionLink​TemplateBindingInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-action-link-template-binding.md#connectapiactionlinktemplatebindinginput)>|A collection of key-value pairs to fill in binding variable values or a custom user alias from an action link template. To instantiate this action link group from an action link template that uses binding variables, you must provide values for all the variables. See Define Binding Variables in [Design Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_design.htm&type=5).|To instantiate without a template, don’t specify a value.<br/>Required to instantiate this action link group from a template that uses binding variables.|33.0|
|`templateId`|`String`|The ID of the action link group template from which to instantiate this action link group.|To instantiate without a template, don’t specify a value.<br/>Required to instantiate this action link group from a template.|33.0|

**See Also**  


-   [Define an Action Link and Post with a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-define-post-action-link.html)
-   [Define an Action Link in a Template and Post with a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-define-post-action-link-template.html)
-   [createActionLinkGroupDefinition​(communityId, actionLinkGroup)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-actionlinks-static-methods.md#createactionlinkgroupdefinitioncommunityid-actionlinkgroup)

