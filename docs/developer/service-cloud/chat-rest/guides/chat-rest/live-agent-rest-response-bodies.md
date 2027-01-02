---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37ae0a29c78bb571c97087eb8c507621681c8226d2445e4f6fba92b48e30b140
title: Response Bodies for Chat REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-response-bodies.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-response-bodies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ef0ed0b8ffc7e0537b6fdc3e26165030d6536215620106ecd98dcfb5f002403
products:
  - Service Cloud
---



# Response Bodies for Chat REST API

A request to a Chat REST API resource returns a response code. The successful execution of a resource request can also return a response body in JSON format.

**note:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).


## `Availability`

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`results`|Array of [`Result`](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#result) objects|A list of Salesforce IDs that correspond to agents and chat buttons and their respective availability to receive new chat requests.|29.0|

Response body


```nolang
{
"results":{
            "type":"array",
            "description":"List of valid patterns of IDs and their availability.",
            "items":{
               "name":"result",
               "type":"object",
               "properties":{
                   "id":{
                       "type":"string",
                       "description":"ID of the entity.",
                       "required":true,
                       "version":29.0
                   },
                   "isAvailable":{
                       "type":"boolean",
                       "description":"Whether or not the entity is available for chat.",
                       "version":29.0
                   }
               }
            },
            "required":true,
            "version":29.0
        }
}
```

## `ChasitorSessionData`

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`queuePosition`|integer|The position of the chat visitor in the chat queue.|29.0|
|`geoLocation`|GeoLocation object|The chat visitor's location, based on the IP address from which the request originated.|29.0|
|`url`|String|The URL that the chat visitor is visiting.|29.0|
|`oref`|String|The original URL that the chat request came from.|29.0|
|`postChatUrl`|String|The URL to which to redirect the chat visitor after the chat has ended.|29.0|
|`sneakPeekEnabled`|Boolean|Whether Sneak Peek is enabled for the agent who accepts the chat.|29.0|
|`chatMessages`|Array of `TranscriptEntry` objects|The chat message structure that's synchronized across the agent.js and chasitor.js files.|29.0|

Response body


```nolang
{
        queuePosition: 1,
        geoLocation: {
                countryCode: "US",
                countryName: "United States of America",
                region: "CA",
                city: "San Francisco",
                organization: Salesforce,
                latitude: 37.793880,
                longitude: -122.395114
        },
        url: "http://yoursite",
        oref: "http://www.google.com?q=yoursite",
        postChatUrl: "http://yoursite/postchat",
        sneakPeekEnabled: true,
        chatMessages: [
                {
                        type: "Agent",
                        name: "Andy L.",
                        content: "Hello, how can I help you?",
                        timestamp: 1376596367548,
                        sequence: 1
                },
                {
                        type: "Chasitor",
                        name: "Jon A.",
                        content: "I have a question for you.",
                        timestamp: 1376596349132
                        sequence: 2
                }
        ]
}
```

## `ChasitorIdleTimeoutWarningEvent`

Response properties

|||||
|-|-|-|-|
|Property Name|Type|Description|Available Versions|
|`idleTimeoutWarningEvent`|String|Informs the server when a warning is triggered or cleared. Possible values: `triggered` and `cleared`.|35.0|

## `ChatEndReason`

Response properties

|||||
|-|-|-|-|
|Property Name|Type|Description|Available Versions|
|`reason`|String|The reason that the chat ended.|29.0|
|`attachedRecords`|String|Returns a list of record IDs mapped to the chat's transcript object with the corresponding transcript field names containing those mappings. This mapping data is useful for enhancing your post chat implementation.<br/> Available if post-chat is enabled on the chat button. If the client uses `attachedRecords` post chat and a chasitor ends the chat without the client receiving the ChatEnded response, call Messages again after calling ChatEnd.|29.0|

## `ChatEstablished`

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`name`|String|The name of the agent who is engaged in the chat.|29.0|
|`userId`|String|The user ID of the agent who is engaged in the chat.|29.0|
|`sneakPeekEnabled`|Boolean|Whether Sneak Peek is enabled for the agent who accepts the chat.|29.0|
|`chasitorIdletimeout`|`ChasitorIdleTimeoutSettings`|Gives the settings for chat visitor idle time-out.|35.0|

Response body


```nolang
{
        name: "Andy L.",
        userId: "f1dda237-57f8-4816-b8e8-59775f1e44c8",
        sneakPeekEnabled: true
}
```

## `ChatMessage`

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`name`|String|The name of the agent who is engaged in the chat.|29.0|
|`text`|String|The text of the chat message that the agent sent to the chat visitor.|29.0|

Response body


```nolang
{
        name: "Andy L."
        text: "Hello, how can I help you?"
}
```

## ChatRequestFail

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`reason`|String|The reason why the chat request failed—for example, no agents were available to chat or an internal error occurred.|29.0|
|`postChatUrl`|String|The URL of the post-chat page to which to redirect the chat visitor after the chat has ended.|29.0|

Response body


```nolang
{
        reason: "Unavailable",
        postChatUrl: "http://yoursite/postChat"
}
```

## ChatRequestSuccess

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`queuePosition`|integer|The position of the chat visitor in the chat queue.|29.0|
|`estimatedWaitTime`|number|The estimated wait time for the button in seconds. If the server cannot retrieve the wait time, this property returns -1.|47.0|
|`geoLocation`|`GeoLocation` object|The chat visitor's location, based on the IP address from which the request originated.|29.0|
|`url`|String|The URL that the chat visitor is visiting.|29.0|
|`oref`|String|The original URL that the chat request came from.|29.0|
|`postChatUrl`|String|The URL to which to redirect the chat visitor after the chat has ended.|29.0|
|`customDetails`|Array of `CustomDetail` objects|The custom details of the deployment from which the chat request was initiated.|29.0|
|`visitorId`|String|The ID of the chat visitor.|29.0|

Response body


```nolang
"{
        queuePosition: 1,
        estimatedWaitTime: 120,
        geoLocation: {
                countryCode:"US",
                countryName: "United States of America",
                region: "CA",
                city: "San Francisco",
                organization: Salesforce,
                latitude: 37.793880,
                longitude: -122.395114
        },
        url: "http://yoursite",
        oref: "http://www.google.com?q=yoursite",
        postChatUrl: "http://yoursite/postchat",
        customDetails: [
                {
                        label: "E-mail Address",
                        value: "jon@example.com",
                        transcriptFields: [
                                 "c__EmailAddress"
                         ],
                        displayToAgent: true
                }

        ],
        visitorId: "acd47048-bd80-476e-aa33-741bd5cb05d3"
}"
```

## ChatTransferred

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`name`|String|The name of the agent to whom the chat was transferred.|29.0|
|`userId`|String|The ID of the chat visitor.|29.0|
|`sneakPeekEnabled`|Boolean|Whether Sneak Peek is enabled for the agent to whom the chat was transferred.|29.0|
|`chasitorIdletimeout`|`ChasitorIdleTimeoutSettings`|Gives the settings for chat visitor idle time-out.|35.0|

Response body


```nolang
{
        name: "Ryan S.",
        userId: "edacfa56-b203-43d5-9e1b-678278b61263",
        sneakPeekEnabled: false
}
```

## CustomEvent

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`type`|String|The type of custom event that occurred, used for adding the event listener on the chat visitor's side.|29.0|
|`data`|String|Data that's relevant to the event that was sent to the chat visitor.|29.0|

Response body


```nolang
{
        type: "CreditCardEntered",
        data: "5105105105105100"
}
```

## Messages

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`messages`|Array of `Message` objects|The messages that were sent over the course of a chat.|29.0|
|`offset`|integer|An internal number to be used with a ReconnectSession request that tracks which messages your client has received.|29.0|
|`sequence`|integer|The sequence of the message as it was received over the course of a chat.|29.0|

Response body


```nolang
{
        messages: [
                {
                        type: "ChatEstablished",
                        message: {
                                name: "Andy L.",
                                userId: "f1dda237-57f8-4816-b8e8-59775f1e44c8",
                                sneakPeekEnabled: true
                        }
                }
        ],
        sequence: 1,
        offset: 1234567890
}
```

## NewVisitorBreadcrumb

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`location`|String|The URL of the web page that the chat visitor is viewing.|29.0|

Response body


```nolang
{
        location: "http://yoursite/page2"
}
```

## QueueUpdate

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`position`|integer|The updated position of the chat visitor in the chat queue.|29.0|
|`estimatedWaitTime`|number|The estimated wait time for the button in seconds. If the server cannot retrieve the wait time, this property returns -1.|47.0|

Response body


```nolang
{
        position: 3,
        estimatedWaitTime: 120
}
```

## ReconnectSession

Response properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`resetSequence`|Boolean|If true, the sequence for the next request should be reset.|37.0|
|`affinityToken`|String|The affinity token for the session that's passed in the header for all future requests.|37.0|

Response body


```nolang
{
        resetSequence: true,
        affinityToken: "73061fa0"
}
```

## SensitiveDataRules

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`sensitiveDataRules`|`SensitiveDataRule` object|List of sensitive data rules and their details.|29.0|

Response body


```nolang
{
    "sensitiveDataRules": [
        {
            "name": "Replace-Bad-Word",
            "pattern": "bad",
            "id": "0GORM00000001dM",
            "replacement": "bad word",
            "actionType": "Replace"
        },
        {
            "name": "Filter-Out-Digits",
            "pattern": "[0-9]+",
            "id": "0GORM00000001dW",
            "replacement": "<DIGIT>",
            "actionType": "Replace"
        }
    ]
}
```

## SessionId

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`id`|String|The session ID for the new session.|29.0|
|`key`|String|The session key for the new session.|29.0|
|`affinityToken`|String|The affinity token for the session that's passed in the header for all future requests.|29.0|
|`clientPollTimeout`|integer|The number of seconds before you must make a Messages request before your Messages long polling loop times out and is terminated.|29.0|

Response body


```nolang
{
        id: "241590f5-2e59-44b5-af89-9cae83bb6947",
        key:
        "f6c1d699-84c7-473f-b194-abf4bf7cccf8!b65b13c7-f597-4dd2-aa3a-cbe01e69f19c",
        affinityToken: "73061fa0"
        clientPollTimeout: "30"
}
```

## Settings

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`pingrate`|number|The rate at which the visitor must ping the server to maintain the Chat visitor session.|29.0|
|`contentServerUrl`|String|The URL of the content server.|29.0|
|`buttons`|Array of [`button`](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-data-types.md#button) objects|A list of chat buttons, along with their settings information, that were specified when you made the Settings request.|29.0|

Response body


```nolang
{
        "pingRate":{
            "type":"number",
            "description":"The rate at which the visitor should ping the server to maintain presence",
            "required":true,
            "version":29.0
        },
        "contentServerUrl":{
            "type":"string",
            "description":"The content server URL",
            "required":true,
            "version":29.0
        },
        "buttons":{
            "type":"array",
            "description":"The list of buttons",
            "items":{
               "name":"button",
               "type":"object",
               "properties":{
                   "id":{
                       "type":"string",
                       "description":"The id of the button",
                       "required":true,
                       "version":29.0
                   },
                   "type":{
                       "type":"string",
                       "description":"The type of the button",
                       "required":true,
                       "version":29.0,
                       "enum":["Standard","Invite","ToAgent"]
                   },
                   "endpointUrl":{
                       "type":"string",
                       "description":"The custom chat window url of the button",
                       "required":false,
                       "version":29.0
                   },
                   "prechatUrl":{
                       "type":"string",
                       "description":"The prechat url of the button",
                       "required":false,
                       "version":29.0
                   },
                   "language":{
                       "type":"string",
                       "description":"The language setting of the button",
                       "required":false,
                       "version":29.0
                   },
                   "isAvailable":{
                       "type":"boolean",
                       "description":"Whether or not the button is available for chat",
                       "version":29.0
                   },
                   /* Invite related settings */
                   "inviteImageUrl":{
                       "type":"string",
                       "description":"The image of the button",
                       "required":false,
                       "version":29.0
                   },
                   "inviteImageWidth":{
                       "type":"number",
                       "description":"The width of the button image",
                       "required":false,
                       "version":29.0
                   },
                   "inviteImageHeight":{
                       "type":"number",
                       "description":"The height of the button image",
                       "required":false,
                       "version":29.0
                   },
                   "inviteRenderer":{
                       "type":"string",
                       "description":"The animation option of the invite",
                       "required":false,
                       "version":29.0,
                       "enum":["Slide","Fade","Appear","Custom"]
                   },
                   "inviteStartPosition":{
                       "type":"string",
                       "description":"The start position of the animation",
                       "required":false,
                       "version":29.0,
                       "enum":["TopLeft","TopLeftTop","Top","TopRightTop","TopRight",
                               "TopRightRight","Right","BottomRightRight","BottomRight",
                               "BottomRightBottom","Bottom","BottomLeftBottom","BottomLeft",
                               "BottomLeftLeft","Left","TopLeftLeft"]
                   },
                   "inviteEndPosition":{
                       "type":"string",
                       "description":"The end position of the animation",
                       "required":false,
                       "version":29.0,
                       "enum":["TopLeft","Top","TopRight","Left","Center","Right","BottomLeft","Bottom","BottomRight"]
                   },
                   "hasInviteAfterAccept":{
                       "type":"boolean",
                       "description":"Whether or not invite will trigger after accepting",
                       "required":false,
                       "version":29.0
                   },
                   "hasInviteAfterReject":{
                       "type":"boolean",
                       "description":"Whether or not invite will trigger after rejecting",
                       "required":false,
                       "version":29.0
                   },
                   "inviteRejectTime":{
                       "type":"number",
                       "description":"The auto reject setting of the invite",
                       "required":false,
                       "version":29.0
                   },
                   "inviteRules":{
                       "type":"object",
                       "description":"The rules of the invite",
                       "required":false,
                       "version":29.0
                   }
                   /* Invite related settings */
               }
            },
            "required":true,
            "version":29.0
        }
    }
```

## `SwitchServer`

This response is returned for requests to Visitor resources if the Live Agent instance URL is not correct for the Organization ID provided.

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`newUrl`|String|The new Chat API endpoint for your org if your org is moved. It can be moved due to a planned org migration or during a Site Switch to a different instance.|29.0|

Response body


```nolang

{
      "messages": [
            "type": "SwitchServer"
            "message": {
                  "newUrl": "https://LIVE_AGENT_POOL.salesforceliveagent.com/chat"
            }
      ]
}
```

Where `LIVE_AGENT_POOL` is a variable.

## VisitorId

Response Properties

|Property Name|Type|Description|Available Versions|
|-------------|----|-----------|------------------|
|`sessionId`|String|The session ID for the new session.|29.0|

Response body


```nolang
"sessionId":{
            "type":"string",
            "description":"The session id of the visitor",
            "required":true,
            "version":29.0
        }
```

**See Also**  


-   [Status Codes and Error Responses](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-error-codes.md)

