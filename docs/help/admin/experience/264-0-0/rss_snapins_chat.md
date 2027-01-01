---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b970d2fd63c15a24c01f151e6a59e062bc4ac699a56a782885bd352f2c43bc6
title: Embedded Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_snapins_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_snapins_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e959be465ac21d179b1ee45e6ac1627cf9061c234250e5a925a3b5a974d03dcb
description: The Embedded Service component allows users to request a chat with a support agent.
products:
  - Experiences
release: "264"
---
# Embedded Service

The Embedded Service component allows users to request a chat with a support agent.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important

- Make sure to set up Chat and Embedded Service before adding this component to your site pages. For help, see “Set Up Embedded Service for Your Website” in Salesforce Help.
- Remove existing Chat buttons from the site pages where you want to use the Embedded Service component. If you don’t remove Chat buttons, the component doesn’t work.

1. Select the Embedded Service component in the page that you’re configuring.
2. In the property editor, configure the properties for the component:
    
     
    | Property | Details |
    | --- | --- |
    | Chat Deployment | Select an Embedded Chat deployment. |
    | Display Chat Button | Display the chat button to users. |
    | Fill in Pre-Chat Fields | When selected, the name and email fields on your pre-chat form are pre-populated for logged-in users. |
    | Button Label | Enter a label for the chat button. The user sees this text before they start a chat. The default label is Chat with an Expert. |
    | Offline Button Label | Enter a label for the chat button when there are no support agents available to chat. The default label is Agent Offline. |
    | Offline Support Button Label | Enter a label for the chat button when there are no support agents available to chat, and your Embedded Service deployment has offline support enabled. Offline support lets you present a web-to-case form inside the chat window when agents are offline. The default label is Contact Us. |
    | Chat Waiting Message | Enter a label for the chat button when a chat has been requested and is waiting for an agent. The default label is Loading..... |
    | Chat Waiting Background Image URL | Enter a URL for an image to display in the chat window when a chat is waiting for an agent. |
    | Agent Avatar Image URL | Enter a URL for an agent avatar image to display in the chat window. This avatar applies to all agents taking chats from this button. We recommend using an image no larger than 40x40 pixels |
    | Pre-Chat Background Image URL | Enter a URL for a banner image to display in the chat window while the user fills out the pre-chat form. |
    | Code Setting Name | Enter the code setting name from Embedded Chat setup and load JavaScript files you’ve added as static resources. |
    | Company Logo URL | Enter a URL for a logo to display in the minimized chat window when a chat is waiting for an agent. We recommend using an image no larger than 25x25 pixels. |
    | Routing Order | Enter IDs for userId, buttonId, or userId\_buttonId, separated by commas. This field sets a routing order to agents and chat buttons for the Embedded Service Deployment, which overrides the assigned Chat button. |
    | External Scripts | Enter the static resource name for the external script used to create custom chat events. Use the name of the static resource object, like CustomEvent, instead of the name of the file itself. |
    | External Styles | Enter the static resource name for the external style used to create custom chat events. Use the name of the static resource object, like CustomStyles, instead of the name of the file itself. |
    | Storage Domain | Enter an existing site domain for your deployment. Let visitors navigate between subdomains during a chat session and ensure their continuous session continuity. |