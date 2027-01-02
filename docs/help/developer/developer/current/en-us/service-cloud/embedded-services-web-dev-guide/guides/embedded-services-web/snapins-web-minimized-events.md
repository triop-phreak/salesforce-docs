---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e0ef9be8282e82adb9250bdbf622c4fb6204baf4096ccd8426c47bc08ca7987
title: Events for the Minimized Chat Window
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-minimized-events.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-minimized-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71585b582895de60ff59ba4e3692623e488f31fec7d930003da240814963e01f
products:
  - Service Cloud
---



# Events for the Minimized Chat Window

Use the following events in `eventHandlerFunction` in your minimized Embedded Service Aura component.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


`eventHandlerFunction` is called with two positional arguments, `eventName` and `eventData`.

Below are the possible values for `eventName` and the corresponding scenario.

**note:** Some events are fired multiple times per scenario. Avoid writing logic that can’t be safely executed multiple times.

|eventName|Scenario|
|---------|--------|
|`chatConferenceState`|Fired in the following scenarios:<ul><li>An agent joins a one-on-one chat, which becomes a chat conference.</li><li>An agent joins a chat conference.</li><li>An agent leaves a chat conference.</li><li>There are two agents in a chat conference. One agent leaves the conference, which becomes a one-on-one chat.</li></ul>|
|`chatEndedState`|Fired when the chat has ended for any reason.|
|`chatState`|Fired in the following scenarios:<ul><li>The visitor's chat request has been accepted and they’re chatting with an agent.</li><li>After starting a chat, the visitor navigates to another page and resumes chatting.</li><li>A chat transfer has completed (see `chatTransferringState`), and the visitor is now chatting with the new agent.</li><li>The visitor had previously lost connection (see `reconnectingState`) and has regained it.</li></ul>|
|`chatTimeoutUpdate`|Fired when the visitor idle timeout has started, and every additional second during which the visitor is still idle.|
|`chatTransferringState`|Fired when the a chat transfer has been initiated.|
|`chatUnreadMessage`|Fired every time the visitor has received a message from the agent, but the visitor hasn't read it yet.|
|`offlineSupportState`|Fired when the offline support form has loaded.|
|`prechatState`|Fired when the pre-chat form has loaded.|
|`postchatState`|Fired when the post chat form has loaded.|
|`queueUpdate`|This event fires only if queue position is enabled for your Embedded Service deployment and your Embedded Service code snippet is version 5.0 or later. It’s fired in the following scenarios:<ul><li>The visitor has requested a chat and is waiting for an agent.</li><li>After requesting a chat, the visitor navigates to another page, but is still waiting for an agent.</li><li>The visitor had previously lost connection (see `reconnectingState`) and has regained it.</li><li>The visitor has advanced in the queue, but is still waiting for an agent to accept the chat request.</li><li>A bot or agent has requested a chat transfer and is waiting for another agent to accept.</li><li>During a chat transfer, the visitor navigates to another page, but is still waiting to be transferred.</li><li>The visitor has advanced in the queue, but is still waiting for an agent to accept the chat transfer.</li></ul>|
|`reconnectingState`|Fired when the visitor has lost connection.|
|`waitingEndedState`|Fired when the visitor's chat request has failed for any reason.|
|`waitingState`|This event fires only if either queue position is disabled for your Embedded Service deployment or your Embedded Service code snippet is version is earlier than 5.0. It’s fired in the following scenarios:<ul><li>The visitor has requested a chat and is waiting for an agent.</li><li>After requesting a chat, the visitor navigates to another page but is still waiting for an agent.</li><li>The visitor had previously lost connection (see `reconnectingState`) and has regained it.</li></ul>|

The `eventData` is an object that contains the default localized label for the event. For some events, it contains additional values. Below are the possible additional values for `eventData`.

|eventName|Property|Type|Description|
|---------|--------|----|-----------|
|`chatConferenceState`|`agentsInChat`|array of strings|A list of the agents in the chat conference.|
|`chatConferenceState`|`agentName`|string|The name of the agent who is joining or leaving the chat conference.|
|`chatConferenceState`|`isAgentJoining`|boolean|A boolean indicating whether an agent is joining (`true`) or leaving (`false`) the chat conference.|
|`chatEndedState`|`reason`|string|A description of why the chat ended. Possible values include:<ul><li>`agentEndedChat`– The agent ended the chat.</li><li>`visitorConnectionError`– The visitor lost connection for too long.</li><li>`visitorEndedChat`– The visitor ended the chat.</li><li>`visitorTimeout`– The visitor was idle too long and the chat timed out.</li></ul>|
|`chatState`|`agentName`|string|The name of the agent.|
|`chatState`|`agentType`|string|The type of agent handling the chat. Possible values are `agent` (support agent) and `chatbot` (Einstein Bots).|
|`chatTimeoutUpdate`|`timeoutSecondsRemaining`|int|The number of seconds remaining until the chat times out due to the visitor being idle for too long.|
|`chatUnreadMessage`|`unreadMessageCount`|int|The number of unread messages.|
|`chatUnreadMessage`|`agentType`|string|The type of agent handling the chat. Possible values are `agent` (support agent) and `chatbot` (Einstein Bots).|
|`queueUpdate`|`queuePosition`|int|The visitor’s current place in line.|
|`waitingEndedState`|`reason`|string|A description of why the visitor’s chat request failed. Possible values include:<ul><li>`agentsUnavailable`– All agents were unavailable, or an agent declined the chat request.</li><li>`connectionError`– The chat request failed for any other reason.</li><li>`visitorBlocked`– The visitor’s IP address has been blocked.</li></ul>|

