---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e349b2d5ef3739cf780fe577c2e05ebe1d60dee0dbcec691a4b7f41cc0c26576
title: Agent API Session Lifecycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-api/agent-api-lifecycle.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-lifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa6690eec2f333f78e27f1bbf241af862e79e23f88c661cee0d00bf32b5cf668
products:
  - Agentforce
---
# Agent API Session Lifecycle

To communicate with an agent through the Agent API, you must [create a session](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md#start-session). Then you [send messages](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md#send-synchronous-messages) to the agent by using the ID associated with that session. The agent keep tracks of the context throughout the session. When you’re finished working with the agent, [end the session](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md#end-session).

![API Flow](https://developer.salesforce.com/media/agent-api-lifecycle.svg '{"class": "image-full"}')

The Agent API provides endpoints for each stage in this lifecycle, along with an endpoint to submit feedback on a response.

## Synchronous and Streaming Messages

Sending and receiving messages can be performed synchronously or with the streaming endpoint. The [synchronous endpoint](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md#send-synchronous-messages) is best for simple use cases where you want the entire response in one shot. The [streaming endpoint](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md#send-streaming-messages) is best if you intend to show the response to the user as the chunks of content arrive, like in a real-time chat conversation.

## See Also

- [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md)
- [Agent API Examples](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md)
- [Agent API Postman Collection](https://www.postman.com/salesforce-developers/salesforce-developers/collection/gwv9bjy/agent-api)
- [Agent API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/agent-api?meta=summary)
