---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22b07d70c6497783913734b4c54d50df46242d5cb7d4ba0b8d1dc21353cdfd84
title: Log Deployment Activity with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-logging-api.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-logging-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 031ba22c54986bc680a91b3b0b9d33d343d7141c9151cd743501b18dd7ac2eda
products:
  - Service Cloud
---

# Log Deployment Activity with the Deployment APIs

Log the activity that occurs in a particular deployment.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Logging lets you store information about the activity that occurs within a customer’s Web browser as they chat with an agent through a particular deployment. This is particularly helpful when you’re implementing automated invitations and you want to test or troubleshoot your sending rules. You can add these methods as an additional script within the code that’s automatically generated when you create a deployment.

Use the following deployment methods to enable logging on a particular deployment.

-   **[enableLogging](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-logging-api-enablelogging.md)**  


    Use the `enableLogging` deployment method to enable logging on a particular deployment. Available in API versions 28.0 and later.


