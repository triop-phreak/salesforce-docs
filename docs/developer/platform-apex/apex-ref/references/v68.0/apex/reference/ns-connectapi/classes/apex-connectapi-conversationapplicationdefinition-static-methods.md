---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d5672842104a6deb16783eb3f61d6ee3e6cd9cd018c09ed277d7f8e77dbf0f1
title: ConversationApplicationDefinition Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-conversationapplicationdefinition-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-conversationapplicationdefinition-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd9c1393fe18c28f55e7c1cd35e6c61df969c1cbf6d8305a3a7d6c75976d9072
products:
  - Salesforce Platform
---

# ConversationApplicationDefinition Class

Access information about a conversation application definition.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ConversationApplicationDefinition Methods

These methods are for `ConversationApplicationDefinition`. All methods are static.

-   **[getConversationApplicationDefinition(integrationName)](#getconversationapplicationdefinitionintegrationname)**  


    Get information about an integration’s conversation application definition and the associated bot.


### `getConversationApplicationDefinition(integrationName)`

Get information about an integration’s conversation application definition and the associated bot.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ConversationApplicationDefinitionDetailRespresentation getConversationApplicationDefinition(String integrationName)`



#### Parameters

- _integrationName_

    - : Type: String

      Name of the conversation application.

#### Return Value

Type: [`ConnectApi.ConversationApplicationDefinitionDetailRespresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-conversation-application-definition-detail-respresenta.md)

#### Usage

To access this method, enable the bot feature, and the user must be an admin or have the Manage Bots or Manage Bots Training Data user permissions.

