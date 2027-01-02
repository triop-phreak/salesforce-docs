---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5dcfae1d3c9f59b27e603365e99886e9edd10bbb3109d35de2a0eabd93919ae
title: Get Started With Enhanced Chat v2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/enhanced-chat/get-started-enhanced-chat.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-enhanced-chat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c2520ceb73d9bed7a998bbcbc089f1fce6bf16573a8bc4262f1ed80bf94cef5
products:
  - Agentforce
---
# Get Started With Enhanced Chat v2

Enhanced Chat v2 is a new customer interface for Enhanced Web Chat on Service Cloud. Both Enhanced Chat versions allow you to connect and deploy Service agents to external chat channels.

The UI of Enhanced Chat v2 can be customized with custom Lightning Types. See [Introduction to Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/lightning-types/lightning-types-get-started.md).

**note:** Enhanced Chat v2 is different from Enhanced Web Chat. For more information, see [What’s Enhanced Chat v2?](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_v2_intro.htm&type=5).

## Context Events

Enhanced Chat v2 offers a unique way to pass context events. `utilAPI` in Enhanced Web Chat now has a new `setSessionContext` method that can be used in Enhanced Chat v2 deployments. See [the enhanced chat developer guide](https://developer.salesforce.com/docs/service/messaging-web/guide/context-events.html) and [the enhanced chat reference](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/utilAPI.html#setsessioncontext) in Service Cloud.

## Inline Mode

You can embed the Enhanced Chat v2 client directly within a specific element on your web page. Learn how to enable and configure inline mode in [Inline Mode in Enhanced Chat v2](https://developer.salesforce.com/docs/ai/agentforce/guide/enhanced-chat-inline-mode.md).

## Custom Lightning Types

You can use custom lightning types to personalize the appearance of your chat deployment. To send a message on behalf of the user or pass context events from your Lightning Web Component (LWC), see [Custom Lightning Type APIs for Enhanced Chat v2](https://developer.salesforce.com/docs/service/messaging-web/guide/custom-lighting-type-apis.html).

## See Also

- _Salesforce Help_: [Connect a Service Agent to Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=ai.service_agent_deploy_enhanced_chat_v2.htm)
