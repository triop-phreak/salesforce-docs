---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eb7de7cad355d4e422d1fb1bf6960c2268d4113b84b5433b83ef0f49cd191de
title: Begin a Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/begin-a-session-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/begin-a-session-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e618fc88cea997ffecf39afa578f9a3f01190f31d170cf93810e27294c1689f1
products:
  - Salesforce Platform
---
# Begin a Session

Here you learn how to start a new bot session.

**tip:** To view the endpoints, see the [API Reference](https://developer.salesforce.com/docs/service/einstein-bot-api/references/bot-api-v5?meta=Summary).

## Build a Request

To begin a session, the service client sends a request to the bot with this endpoint. The `<HOST_URL>` is the **Runtime Base URL** field found in the **Add Connection** dialog when you add the connected app to the bot. See [Get Started with Einstein Bots API](https://developer.salesforce.com/docs/service/prerequisites.md).

```
https://<HOST_URL>/v5.0.0/bots/<bot-id>/sessions
```

This example shows you how to initiate a bot session with this endpoint. Here the host URL is `https://runtime-api-na-west.prod.chatbots.sfdc.sh`.

```bash
curl --location --request POST 'https://runtime-api-na-west.prod.chatbots.sfdc.sh/v5.0.0/bots/<YOUR_BOT_ID>/sessions' \
--header 'Content-Type: application/json' \
--header 'X-Org-Id: YOUR_ORG_ID' \
--header 'X-Request-Id: YOUR_REQUEST_ID' \
--header 'Authorization: Bearer YOU_OAUTH_TOKEN' \
--data-raw 'YOUR_REQUEST_BODY.json'
```

The required path parameter is:

- `botId`: Required. The ID of the Einstein Bot that you want to interact with using the Einstein Bots API. You can find this ID in the URL of the [Bot Overview Page](https://help.salesforce.com/s/articleView?id=service.bots_service_new_bot.htm&type=5).

The required request headers are:

- `X-Org-Id`: Required. The 18-character org ID of the Salesforce org associated with the bot. To get the org ID:
  1. [Find your Salesforce Organization ID](https://help.salesforce.com/s/articleView?id=000325251&type=1) (15 characters long).
  2. Then convert it from the 15 to 18 character version. You can find Salesforce org ID converters using any search engine.
- `X-Request-Id`: Required. The unique UUID in string format to help with request tracking. You must create the UUID.

`YOUR_REQUEST_BODY.json` is the request body or payload in JSON format with the chat content.

## Request Body Example with Basic Required Parameters

Here are the minimum request body parameters you require to begin a session.

```json
{
  "forceConfig": {
    "endpoint": "MY_DOMAIN_LOGIN_URL"
  },
  "externalSessionKey": "bd6b4fb6-0023-407f-9cb4-63ff3389674b"
}
```

Here are the required request body parameters.

- `forceConfig`: Required.
  - `endpoint`: Required. The instance URL of your Salesforce org. You can find the value in the **ForceConfig Endpoint** field of the **Add Connection** dialog when you add the connected app to the bot. See [Get Started with Einstein Bots API](https://developer.salesforce.com/docs/service/prerequisites.md).
- `externalSessionKey`: A unique UUID in string format for the conversation. You can use `externalSessionKey` to trace the conversation in your bot’s event logs.

## Request Body Example with Optional Parameters

Here’s a more complex example of a request body that begins a session. This request includes:

- A customer starts a new session by typing “Hello”
- The timezone where the customer is in
- Bot variables initialized with a value
- Extra information included in the response payload
- The type of rich content the bot response supports (available in v5.0 only)

```json
{
  "forceConfig": {
    "endpoint": "YOUR_SALESFORCE_ORG_INSTANCE_URL"
  },
  "externalSessionKey": "bd6b4fb6-0023-407f-9cb4-63ff3389674b",
  "message": {
    "text": "Hello"
  },
  "tz": "America/Los_Angeles",
  "variables": [
    {
      "name": "firstName",
      "type": "text",
      "value": "Test"
    },
    {
      "name": "lastName",
      "type": "text",
      "value": "User"
    },
    {
      "name": "emailId",
      "type": "text",
      "value": "test-user@salesforce.com"
    }
  ],
  "responseOptions": {
    "variables": {
      "include": false,
      "onlyChanged": false
    },
    "intents": true,
    "entities": true,
    "metrics": false
  },
  "richContentCapabilities": {
    "messageTypes": [
      {
        "messageType": "StaticContentMessage",
        "formatTypes": [
          {
            "formatType": "Attachments"
          },
          {
            "formatType": "RichLink"
          }
        ]
      }
    ]
  }
}
```

Here are the optional request body parameters used in this example.

- `message`: An object containing the message from the customer to the bot.
  - `text`: The message from the customer.
- `tz`: Optional. The time zone of where the customer is initiating the chat.
- `variables`: Pass custom and context variables to the bot when initiating a chat session. See [What’s a Variable?](https://help.salesforce.com/s/articleView?id=service.bots_service_whats_a_variable.htm&type=5).
  - `name`: Required. The API name of a variable defined in the bot definition. For example, a bot admin can declare a variable “First Name” with the corresponding API name `firstName` in the Bot Builder page.
  - `type`: Required. The variable type, for example, the type is `text` for API name `firstName`. You can find the available variable types in the reference documentation.
  - `value`: Required. The value of the variable, for example, `Test`.
- `responseOptions`: Configuration values for the response payload.
  - `variables`: Configure what variables are returned in the response.
    - `include`: Required. A boolean that indicates whether the response contains variables.
    - `filter`: An array of string variables names to limit the returned variables. If missing, null, or empty, no filtering is applied.
    - `onlyChanged`: Required. A boolean that indicates whether the response contains only changed variables.
  - `metrics`: A boolean that indicates whether to include metrics in the response.
  - `intents`: A boolean that indicates whether to include all intents that were detected when processing the current request.
  - `entities`: A boolean that indicates whether to include all entities that were detected when processing the current request.
- `richContentCapabilities`: The configuration of rich content types supported by the client. See the [Receive a File From the Bot](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-receive-a-file-v5.md) for an example of how to use this parameter. Available in v5.0 only.
  - `messageTypes`: An array of message types supporting rich content.
    - `messageType`: The message type. Only `StaticContentMessage` is supported. It represents static or non-interactive content, such as links and attachments.
    - `formatTypes`: An array of format types.
      - `formatType`: The message format that is supported by the message type. For example, the `Attachments` format type shows the attachment as a downloadable file (rich content). If your client doesn’t support rich content, use the `Text` format type to show the file as a URL.

## Bot Variables

Here’s an example of passing optional custom and context variables to the bot when initiating a chat session. See [What’s a Variable?](https://help.salesforce.com/s/articleView?id=service.bots_service_whats_a_variable.htm&type=5).

```json
   "variables": [
      {"name":"$Context.IntegrationName","type":"text","value":"Test Integration Name"},
      {"name":"$Context.IntegrationType","type":"text","value":"API"},
      {"name":"firstName","type":"text","value":"Test"},
      {"name":"lastName","type":"text","value":"User"},
      {"name":"emailId","type":"text","value":"test-user@salesforce.com"},
   ]
```

In this example, the variables `firstName`, `lastName`, and `emailId` are custom variables defined by the [pre-chat embedded form](https://developer.salesforce.com/docs/atlas.en-us.bot_cookbook.meta/bot_cookbook/bot_cookbook_greet_customer_lex.htm) of the bot. The client passes these variables with values to the bot.

The `IntegrationName` and `IntegrationType` are context variables of the connection between the connected app and the bot. See [Get Started with Einstein Bots API](https://developer.salesforce.com/docs/service/prerequisites.md). For Einstein Bots API, including the integration name and type are optional but recommended.

## Response Body Example

This example shows the response to a new session request in JSON format. It uses the TextResponseMessage schema in the API reference doc.

```json
{
  "sessionId": "75926752-fa2c-4621-a796-a42fc65fe9ba",
  "botVersion": "0X9RM0000004MXE0A2",
  "messages": [
    {
      "id": "cbdbdc58-1d46-4fc0-9689-465042eaccf4",
      "schedule": {
        "responseDelayMilliseconds": 1200
      },
      "type": "text",
      "text": "Hi, I’m a Sample Template Bot, a digital assistant."
    },
    {
      "id": "e9ff7c75-aec0-4aee-abc9-b42de8e4b20c",
      "schedule": {
        "responseDelayMilliseconds": 1200
      },
      "type": "text",
      "text": "How are you doing today?"
    }
  ],
  "processedSequenceIds": [0],
  "intents": [
    {
      "label": "Password help",
      "confidenceScore": "0.78",
      "intentSource": "EINSTEIN_NLP"
    }
  ],
  "entities": [
    {
      "confidenceScore": "0.40",
      "value": "USD 30.0",
      "type": "MONEY"
    },
    {
      "confidenceScore": "0.10",
      "value": "Salesforce",
      "type": "TEXT"
    }
  ],
  "_links": {
    "self": {
      "href": "https://<HOST-URL>/<version>/bots/:botId/sessions"
    },
    "session": {
      "href": "https://<HOST-URL>/<version>/sessions/:sessionId"
    },
    "messages": {
      "href": "https://<HOST-URL>/<version>/sessions/:sessionId/messages"
    }
  }
}
```

Here are the response body parameters that you see in this example.

- `sessionId`: The unique bot session ID that you must use as a path parameter on all subsequent chat messages in a conversation. This ID is stored for up to 3 days.
- `botVersion`: The version of the bot at the time the request is sent.
- `messages`: The bot’s messages to the customer. The bot can send one or more messages.
- `processedSequenceIds`: The sequence IDs of messages that the bot processed. The requests require a `sequenceId` except for the initial one to start the session.
- `intents`: An array of the intents detected by the bot when processing the request. For a bot, "intent" refers to the goal the customer has in mind when typing in a question or comment. See [Use Intents to Understand Your Customers](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&type=5).
  - `label`: The name or ID of the intent.
  - `confidenceScore`: The probability number that the AI assigns to this intent.
  - `intentSource`: The prediction system that detects the intent. The possible values are:
    - `DIRECT`: Utterance search or an exact match
    - `CORE_NLP`: Third-party Natural Language Processing (NLP)
    - `EINSTEIN_NLP`: Einstein NLP
- `entities`: An array of all entities detected by the bot when processing this request. For a bot, "Entities" refer to the modifiers the customer uses to describe their issue and intent is what they really mean.
  - `confidenceScore`: The probability number that the AI assigns to this entity.
  - `value`: The value of the entity that the customer enters.
  - `type`: The entity type, for example, `MONEY`, `LOCATION`, or `EMAIL`. See the API reference for the full list.
- `_links`: List of Einstein Bots API endpoints for HATEOS compliancy.
  - `self`: The endpoint of this request.
  - `session`: The endpoint to [End a Session](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/end-a-session-v5.md).
  - `messages`: The endpoint to [Continue a Session](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-a-session-v5.md), in other words, to send subsequent messages in an active session.
