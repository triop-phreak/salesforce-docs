---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b216cb774ec32e0b92fd529fcaf01eace04ebaade45240c71e0fe1d4b4649a0c
title: Launch Chat in Enhanced Web Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-web/guides/launch-chat.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-web/guide/launch-chat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9f66aa06e70869d85a99dcb578644ca387d790084980a91aafdbbd64a11e7e7
products:
  - Digital Engagement
---
# Launch Chat in Enhanced Web Chat

Call Launch Chat API to programmatically launch the web chat client, which loads all the necessary dependencies and bootstraps. The API is a JavaScript API for the Enhanced Web Chat client. You can replace the default chat button with a custom chat button or your own web experience that calls the Launch Chat API to launch the chat client.

When Launch Chat API launches the chat client, the client opens as a maximized window in its initial state. For example, the client opens as a pre-chat dialog if prechat is configured in setup or a chat state otherwise. The initial state depends on how you configured the messaging deployment. If you minimized the window and called the API again, the API again maximizes the messaging conversation window.

To call this API, add an event listener for the `onEmbeddedMessagingButtonCreated` event and use the `utilAPI.launchChat()` method. Here’s an example code for an Enhanced Web Chat client. To find out how to get to the Code Snippet page that contains the code to initialize the Enhanced Web Chat client, see [Introduction](https://developer.salesforce.com/docs/service/messaging-web/guide/introduction.md).

```javascript
// Get this code from the Code Snippet page of an Embedded Messaging deployment.
// Without this code, the Enhanced Web Chat client doesn’t load.
<script type='text/javascript'>
    function initEmbeddedMessaging() {
        ...
    };
</script>
<script type='text/javascript' src='../bootstrap.min.js' onload='initEmbeddedMessaging()'></script>

// Create a custom button or invitation to launch the web chat client.
<button id="launchChatButton" onclick="launchChat()">Click to contact support</button>

// Call Launch Chat API.
<script>
    function launchChat() {
        embeddedservice_bootstrap.utilAPI.launchChat()
            .then(() => {
                // Success handler used to perform actions
                // when the chat client launches successfully.
                // For example, create a method that disables the launch chat button.
                disableLaunchChatButton();
            }).catch(() => {
                // Error handler used to perform actions
                // if the chat client fails to launch.
                // For example, create a method that hides the launch chat button.
                hideLaunchChatButton();
            }).finally(() => {
                // Finally handler used to perform any clean-up actions
                // regardless of whether the chat client launches successfully or not.
                // For example, create a method that logs the user’s attempt to chat.
                logEndUserAttemptToChat();
            });
    }
</script>
```

Use the event handlers in the `utilAPI.launchChat()` method to perform actions after the chat launches.

- `then` event handler—If the client launches successfully, you can use this handler to, for example, hide the chat invitation or custom button.
- `catch` event handler—If there’s an error launching the client, you can use this handler to, for example, display an error message.
- `finally` event handler—The method runs this handler after the client launches successfully or not. Use this handler to run any clean-up actions.

## Start a New Conversation After the Previous Conversation Ends

In Enhanced Web Chat v2 deployments, you can pass an optional `shouldStartNewConversation` parameter to `launchChat`. Set this parameter to `true` to start a new conversation when the current conversation has ended. If the current conversation is still open, `launchChat` ignores the parameter.

```javascript
embeddedservice_bootstrap.utilAPI.launchChat({ shouldStartNewConversation: true });
```

## Start a New Conversation in Voice Mode

In Enhanced Web Chat v2 deployments, you can pass an optional `conversationModes` parameter to `launchChat` to start a new conversation directly in voice mode instead of the default messaging (text) mode. `conversationModes` accepts an array containing a single value, either `Voice` or `Messaging` (values aren't case-sensitive). If you omit this parameter, or if the array contains more than one value, `launchChat` defaults to `Messaging`.

```javascript
embeddedservice_bootstrap.utilAPI.launchChat({ conversationModes: ["Voice"] });
```

The effect of `conversationModes` depends on the state of the current conversation.

- Before starting a conversation, `launchChat` starts a new conversation in the specified mode.
- During an active conversation, `launchChat` maximizes the client if it's minimized. The current conversation's mode doesn't change, even if you specify a different mode.
- After a conversation ends, `launchChat` maximizes the client if it's minimized. If you also set `shouldStartNewConversation` to `true`, `launchChat` starts a new conversation in the specified mode.

For more details, see the Enhanced Web Chat [Reference Documentation](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/utilAPI.html).
