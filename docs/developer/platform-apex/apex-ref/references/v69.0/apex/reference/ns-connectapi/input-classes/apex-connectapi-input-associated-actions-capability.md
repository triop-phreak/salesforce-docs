---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ab4b34d46fc6e75ce80504d6da134bd64707e823de6961de4c1b64acc7cf816
title: ConnectApi.AssociatedActionsCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-associated-actions-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-associated-actions-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b32bb3bba59654c44a4ab422107a8c1586b476fdcdf175a3a3896f2fb3c8a5d3
products:
  - Salesforce Platform
---

# ConnectApi.AssociatedActionsCapabilityInput

A list of action link groups to associate with a feed element. To associate an action link group with a feed element, the call must be made from the Apex namespace that created the action link definition. In addition, the user making the call must have created the definition or have View All Data permission.

An action link is a button on a feed element. Clicking an action link can take a user to a Web page, initiate a file download, or invoke an API call to Salesforce or to an external server. An action link includes a URL and an HTTP method, and can include a request body and header information, such as an OAuth token for authentication. Use action links to integrate Salesforce and third-party services into the feed so that users can drive productivity and accelerate innovation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionLink​GroupIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>|The action link group IDs to associate with the feed element. Associate one `Primary` and up to 10 total action link groups to a feed item. Action link groups are returned in the order specified in this property.<br/>An action link group ID is returned from a call to [`ConnectApi.ActionLinks.​createActionLinkGroupDefinition​(communityId, actionLinkGroup)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-actionlinks-static-methods.md#createactionlinkgroupdefinitioncommunityid-actionlinkgroup).|Required|33.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

