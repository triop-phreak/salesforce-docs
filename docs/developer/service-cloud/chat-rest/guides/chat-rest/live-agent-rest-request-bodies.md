---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 511fe2b964f81e426dac7caa25d076b599eeacac6f2a7804f9b1550eb79986b2
title: Request Bodies for Chat REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-request-bodies.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-request-bodies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f6648c1ec25c76bba4a89c4711046106462b6c8bb9a83d63364bd38531e277f
products:
  - Service Cloud
---



# Request Bodies for Chat REST API

To perform a POST or GET request, pass query parameters or create a request body that's formatted in JSON. Request bodies can contain one or more other request bodies that are nested inside. Each request body can contain unique request properties.

**note:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).


## Breadcrumb

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`location`|String|The URL of the web page that the chat visitor is viewing.|29.0|

Request body


```nolang
"location":{
            "type":"string",
            "description":"The current location or URL of the visitor",
            "required":true,
            "version":29.0
        }
```

## ChasitorInit

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`organizationId`|String|The chat visitor's Salesforce organization ID.|29.0|
|`deploymentId`|String|The ID of the deployment from which the chat originated.|29.0|
|`buttonId`|String|The ID of the button from which the chat originated.|29.0|
|`agentId`|String|The ID of the agent of a direct-to-agent chat request. For normal chat requests, leave this field empty.|29.0|
|`doFallback`|Boolean|Specifies the fallback mode if `agentId` is present. If the value is `false`, it attempts to route the chat session back to that specific agent. If the value is `true`, it attempts to route the chat session back to the specific agent first but, if the agent is unavailable, it attempts to route to the button next.|29.0|
|`sessionId`|String|The chat visitor's Chat session ID.|29.0|
|`userAgent`|String|The chat visitor's browser user agent.|29.0|
|`language`|String|The chat visitor's spoken language.|29.0|
|`screenResolution`|String|The resolution of the chat visitor's computer screen.|29.0|
|`visitorName`|String|The chat visitor's custom name.|29.0|
|`prechatDetails`|Array of [`CustomDetail`](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#customdetail) objects|The pre-chat information that was provided by the chat visitor.|29.0|
|`prechatEntities`|Array of [`Entity`](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#entity) objects|The records created, searched for, or both depending on what [EntityFieldsMaps](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#entityfieldsmaps) has enabled.|29.0|
|`buttonOverrides`|Array of Strings|The button override is an ordered list of routing targets and overrides the buttonId, agentId, and doFallback modes. The possible options are:<br/><ul><li>`buttonId`—Normal routing</li><li>`agentId`—Direct-to-agent routing with no fallback</li><li>`agentId_buttonId`—Direct-to-agent routing with fallback to the button</li></ul> <br/>You can list one or more of these options, where the order specifies the routing target order. The second or third target is attempted only if the previous one fails.|29.0|
|`receiveQueueUpdates`|Boolean|Indicates whether the chat visitor receives queue position updates (`true`) or not (`false`).|29.0|
|`isPost`|Boolean|Indicates whether the chat request was made properly through a POST request (`true`) or not (`false`).|29.0|

Request body


```nolang
{
        organizationId: "00DD0000000JVXs",
        deploymentId: "572D000000000J6",
        buttonId: "573D000000000OC",
        agentId: "005B0000000F3b2",
        doFallback: true,
        sessionId: "5503f854-0203-4324-8ed5-f793a367426f",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_6_8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/28.0.1500.95 Safari/537.36",
        language: "en-US",
        screenResolution: "2560x1440",
        visitorName: "Jon A.",
        prechatDetails: [
                {
                        label: "E-mail Address",
                        value: "jon@example.com",
                        entityFieldMaps: [
                           {
                                entityName: "Contact",
                                fieldName: "Email",
                                isFastFillable: false,
                                isAutoQueryable: true,
                                isExactMatchable: true
                           }
                        ],
                        transcriptFields: [
                                "c__EmailAddress"
                        ],
                        displayToAgent: true
                }
        ],
        prechatEntities: [],
        buttonOverrides: [
                "573D000000000OD"
        ],
        receiveQueueUpdates: true,
        isPost: true
}
```

## ChasitorResyncState

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`organizationId`|String|The chat visitor's Salesforce organization ID.|29.0|

Request body


```nolang
{
        organizationId: "00DD0000000JVXs"
}
```

## ChasitorSneakPeek

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`position`|integer|The position of the Sneak Peek update in the chat.|29.0|
|`text`|String|The text that the chat visitor is typing in the text input area of the chat window.|29.0|

Request body


```nolang
{
        position: 3,
        text: "Hi there."
}
```

## ChatMessage

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`text`|String|The text of the chat visitor's message to the agent.|29.0|

Request body


```nolang
{
        text: "I have a question about my account."
}
```

## CustomEvent

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`type`|String|The type of custom event that occurred, used for adding the event listener on the agent's side.|29.0|
|`data`|String|Data that's relevant to the event that was sent to the agent.|29.0|

Request body


```nolang
{
        type: "PromptForCreditCard",
        data: "Visa"
}
```

## MultiNoun

Request properties

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`nouns`|Array of NounWrapper objects|An array of noun objects and their properties that are batched in the `MultiNoun` request.|29.0|

Request body


```nolang
{
        nouns: [
                {
                        prefix: "Chasitor",
                        noun: "ChatMessage",
                        object: {
                                text: "Goodbye"
                        }
                },
                {
                        prefix: "Chasitor",
                        noun: "ChatEnd",
                        object: {}
                }
        ]
}
```

## SensitiveDataRuleTriggered for Agents

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`rules`|Array of [Rule](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#rule) objects|A list of sensitive data rules applied to the chat session.|29.0|
|`chatId`|String|The ID of the chat session.| |

Request body


```nolang
{
    "rules": [
        {
            "name": "Replace-Bad-Word"
        },
        {
            "name": "Filter-Out-Digits"
        }
    ],
    "chatId": "1a240b1a-f60e-456d-9f77-41cbfa7b9159"
}
```

## SensitiveDataRuleTriggered for Chasitors

Request properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`rules`|Array of [Rule](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#rule) objects|A list of sensitive data rules applied to the chat session.|29.0|

Request body


```nolang
{
    "rules": [
        {
            "id": "0GORM00000001dM",
            "name": "Replace-Bad-Word"
        },
        {
            "id": "0GORM00000001dW",
            "name": "Filter-Out-Digits"
        }
    ]
}
```

