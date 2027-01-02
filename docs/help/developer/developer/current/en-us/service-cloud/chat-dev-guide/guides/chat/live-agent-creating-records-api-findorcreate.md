---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f015fc28256ebac238ced6a2593acca4bd5ef991b67cfbbea4aadf956f003b10
title: findOrCreate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-api-findorcreate.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-findorcreate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 723d2cb310f734d3d0e8ffdf7c87686eccab840bbfb4a4657f281a50ef915e5d
products:
  - Service Cloud
---

# findOrCreate

Use the findOrCreate method to find existing records or create records based on certain criteria.

## Usage

Finds or creates a record of the specified type when a chat is routed by Omni-Channel or when an agent accepts a chat request that is routed by Live Agent routing. For chats routed by Omni-Channel, the findOrCreate code triggers even if the chat visitor cancels the chat before the agent accepts. For chats routed by Live Agent routing, the code triggers only when an agent accepts the chat request.

**note:** The findOrCreate method begins the API call that finds existing records or create records when an agent begins a chat with a customer. Use this method before calling any of the other findOrCreate submethods for finding or creating records with the Deployment API.

Available in API versions 29.0 and later.

## Limitations

For security reasons, this API is disabled by default on new orgs. You can enable this feature from the Chat Settings page in Setup. This page also allows you to create an allowlist for allowed objects.

**note:** If this feature is enabled and no objects are selected in the allowlist, all valid objects are allowed.

Implement the findOrCreate call in an agent session and not a bot session. If findOrCreate matches multiple records, the agent can choose which record to attach but the bot doesn't have a way of doing that.

Other limitations:

-   For find, we don’t allow finding profiles or permission sets.

-   For create, we don’t allow creating profiles or permission sets.


## Syntax

`liveagent.findOrCreate(String EntityName)`

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`EntityName`|String|The type of record to search for or create when an agent accepts a chat with a customer—for example, a contact record.|Available in API versions 29.0 and later.|

-   **[findOrCreate.map](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-map.md)**  


    Use the `findOrCreate.map` method to search for or create records that contain specific customer details.

-   **[findOrCreate.saveToTranscript](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-savetotranscript.md)**  


    Use the findOrCreate.saveToTranscript method to save the record you find or create to the chat transcript associated with the chat.

-   **[findOrCreate.showOnCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-showoncreate.md)**  


    Use the `findOrCreate.showOnCreate` method to automatically open the record you create in a subtab in the Salesforce console.

-   **[findOrCreate.linkToEntity](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-linktoentity.md)**  


    Use the findOrCreate.linkToEntity method to link the record you found or created to another record type.


