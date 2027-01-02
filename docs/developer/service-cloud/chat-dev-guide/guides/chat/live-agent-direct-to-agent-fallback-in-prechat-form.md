---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a42fc5c241ea125ee354ba91936e82231c01416eecb514f98f9c6aab15aafd6
title: Fallback Routing in Pre-Chat Forms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-direct-to-agent-fallback-in-prechat-form.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-fallback-in-prechat-form.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feb452ee39f1f5881fdc80ecde6ba5a9c50af4e094cf10ee8728ea3a9f23fe4f
products:
  - Service Cloud
---

# Fallback Routing in Pre-Chat Forms

Set fallback routing rules in pre-chat forms in case the agent specified for direct-to-agent routing isn’t available when a chat is received.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

What if you set up direct-to-agent routing, but the agent you specified to receive the chats isn’t available? If the agent is offline, those chats might be lost.

Luckily, if your organization uses pre-chat forms to gather customer information, you can set up fallback routing options for a button that uses direct-to-agent routing.

This code sample demonstrates how to route chats using another button’s default routing rules if the agent assigned to that button isn’t available. Let’s take a look at this section of code:

```apex
<h1>Pre-chat Form</h1> 
<form method='post' id='prechatForm'> 
      Name: <input type='text' name='liveagent.prechat.name' id='prechat_field' /><br /> 
      Email Address: <input type='text' name='liveagent.prechat:Email' /><br /> 
      Department: <select name="liveagent.prechat.buttons"> 
          <!-- Values are LiveChatButton and/or User IDs. -->
          <option value="573D01234567890">Route through button 573D01234567890</option>
          <option value="005D01234567890">Route to agent 005D01234567890</option>
          <option value="005D01234567890_573D01234567890">Route to agent 005D01234567890 
          with Fallback to button 573D01234567890</option> 
```

In this section, we specify that chats originating from the button should be routed to an agent with agent ID 005xx000001Sv1m. If that agent isn’t available, incoming chats are routed based on the default routing rules for the button with button ID 573xx0000000001.

-   **[Fallback Routing Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-fallback-code-sample.md)**  


    Implement fallback routing rules in pre-chat forms so visitors can chat with another agent with the specified agent isn’t available.


