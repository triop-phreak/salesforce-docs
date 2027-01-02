---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb487756383b7d2eaf9e95bb051ab3615125bffe6c0db27cf48b1c15dc41e2de
title: setName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-customizing-visitor-details-api-setname.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-visitor-details-api-setname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5da1b7724f9934dd791ba7f91724599020e6634c3d9c2eebd829d95b80be68cf
products:
  - Service Cloud
---

# setName

Use the `setName` method to set the visitor name displayed in the Chat console or the Salesforce console.

## Usage

Sets the visitor name displayed in the Salesforce console. The name will show in the chat’s primary tab, the agent’s chat log with the chat transcript, and in the Live Agent Supervisor panel. Available in API versions 28.0 and later.

## Syntax

`setName(String name)`

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`name`|String|The visitor name that appears in the Chat console or the Salesforce console.|Available in API versions 28.0 and later.|

