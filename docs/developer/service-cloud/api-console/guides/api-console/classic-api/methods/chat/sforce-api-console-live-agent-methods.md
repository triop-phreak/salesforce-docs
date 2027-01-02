---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6bd57155a7be8847d2929f6ea24e1d260b1cba8b7e805f43bdc5bfdfe060706
title: Methods for Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-live-agent-methods.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-live-agent-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a5d8b045770d57a4336512f1ad45d26a53a52ad3d02e3d01c2703e61270339
products:
  - Service Cloud
---

# Methods for Chat

Connect with customers or website visitors in real time through Web-based chat.

**note:** These methods in Salesforce Classic don’t work for chats routed with Omni-Channel. Chats with Omni-Channel routing use the [Methods for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_omnichannel_methods.htm). If you’re using Lightning Experience, use the [Methods for Omni-Channel in Lightning Experience](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_lightning_omniToolkitAPI.htm).

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.

-   **[acceptChat()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-acceptchat.md)**  


    Accepts a chat request. Available in API version 29.0 or later. This method isn't supported with Omni-Channel in API version 37.0 or later.

-   **[cancelFileTransferByAgent()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-cancelfiletransferbyagent.md)**  


    Indicates that a file transfer request has been canceled by an agent. Available in API version 31.0 or later.

-   **[declineChat()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-declinechat.md)**  


    Declines a chat request. Available in API version 29.0 or later. This method isn't supported with Omni-Channel in API version 37.0 or later.

-   **[endChat()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-endchat.md)**  


    Ends a chat in which an agent is currently engaged. Available in API version 29.0 or later.

-   **[getAgentInput()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentinput.md)**  


    Returns the string of text which is currently in the agent’s text input area in the chat log of a chat with a specific chat key. Available in API version 29.0 or later.

-   **[getAgentState()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentstate.md)**  


    Returns the agent's current Chat status, such as Online, Away, or Offline. Available in API version 29.0 or later.

-   **[getChatLog()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getchatlog.md)**  


    Returns the chat log of a chat associated with a specific chat key. Available in API version 29.0 or later.

-   **[getChatRequests()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getchatrequests.md)**  


    Returns the chat keys of the chat requests that have been assigned to an agent. Available in API version 29.0 or later.

-   **[getDetailsByChatKey()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getdetailsbychatkey.md)**  


    Returns the details of the chat associated with a specific chat key. Available in API version 29.0 or later.

-   **[getDetailsByPrimaryTabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getdetailsbyprimarytabid.md)**  


    Returns the details of the chat associated with a specific primary tab ID. Available in API version 29.0 or later.

-   **[getEngagedChats()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getengagedchats.md)**  


    Returns the chat keys of the chats in which the agent is currently engaged. Available in API version 29.0 or later.

-   **[getMaxCapacity()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getmaxcapacity.md)**  


    Returns the maximum chat capacity for the current agent, as specified in the agent's assigned agent configuration. Available in API version 29.0 or later.

-   **[initFileTransfer()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-initfiletransfer.md)**  


    Initiates the process of transferring a file from a customer to an agent. Available in API version 31.0 or later.

-   **[onAgentSend()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onagentsend.md)**  


    Registers a function to call when an agent sends a chat message through the Salesforce console. This method intercepts the message and occurs before it is sent to the chat visitor. Available in API version 29.0 or later.

-   **[onAgentStateChanged()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onagentstatechanged.md)**  


    Registers a function to call when agents change their Chat status, such as from Online to Away. Available in API version 29.0 or later.

-   **[onChatCanceled()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatcanceled.md)**  


    Registers a function to call when a chat visitor cancels a chat request. Available in API version 29.0 or later.

-   **[onChatCriticalWaitState()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatcriticalwaitstate.md)**  


    Registers a function to call when a chat becomes critical to answer or a waiting chat is answered. Available in API version 29.0 or later.

-   **[onChatDeclined()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatdeclined.md)**  


    Registers a function to call when an agent declines a chat request. Available in API version 29.0 or later.

-   **[onChatEnded()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatended.md)**  


    Registers a function to call when an engaged chat ends. Available in API version 29.0 or later.

-   **[onChatRequested()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatrequested.md)**  


    Registers a function to call when an agent receives a chat request. Available in API version 29.0 or later.

-   **[onChatStarted()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatstarted.md)**  


    Registers a function to call when an agent starts a new chat with a customer. Available in API version 29.0 or later.

-   **[onChatTransferredOut()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchattransferredout.md)**  


    Registers a function to call when an engaged chat is transferred out to another agent. Available in API version 29.0 or later.

-   **[onCurrentCapacityChanged()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncurrentcapacitychanged.md)**  


    Registers a function to call when an agent's capacity for accepting chats changes—for example, if an agent accepts a new chat, ends a currently engaged chat, or otherwise changes the number of chats to which they are assigned, or if a chat request is pushed to their chat queue. Available in API version 29.0 or later.

-   **[onCustomEvent()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncustomevent.md)**  


    Registers a function to call when a custom event takes place during a chat. Available in API version 29.0 or later.

-   **[onFileTransferCompleted()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onfiletransfercompleted.md)**  


    Registers a function to call when a file is transferred from a customer to an agent. Available in API version 31.0 or later.

-   **[onNewMessage()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onnewmessage.md)**  


    Registers a function to call when a new message is sent from a customer, agent, or supervisor. Available in API version 29.0 or later.

-   **[onTypingUpdate()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-ontypingupdate.md)**  


    Registers a function to call when the customer’s text in the chat window changes. If Sneak Peek is enabled, this function is called whenever the customer edits the text in the chat window. If Sneak Peek is not enabled, this function is called whenever a customer starts or stops typing in the chat window. Available in API version 29.0 or later.

-   **[sendCustomEvent()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendcustomevent.md)**  


    Sends a custom event to the client-side chat window for a chat with a specific chat key. Available in API version 29.0 or later.

-   **[sendMessage()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendmessage.md)**  


    Sends a new chat message from the agent to a chat with a specific chat key. Available in API version 29.0 or later.

-   **[setAgentInput()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setagentinput.md)**  


    Sets the string of text in the agent’s text input area in the chat log of a chat with a specific chat key.Available in API version 29.0 or later.

-   **[setAgentState()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setagentstate.md)**  


    Sets an agent's Chat status, such as Online, Away, or Offline. Available in API version 29.0 or later.

-   **[Methods for Chat Visitors](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-live-agent-methods-chasitor.md)**  


    There are a few methods available that you can use to customize the visitor experience for Chat in a custom Visualforce chat window. These methods apply to Salesforce Classic only.


