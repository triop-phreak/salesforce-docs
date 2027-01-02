---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10c59d8b05335bcc4632e47f26f1f84c6f914c5b9d23cb97f055c814ae0a4ca0
title: Transfer Calls to an Omni-Channel Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-transfer-calls-omni-channel-flow.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transfer-calls-omni-channel-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec68b68c0a94cba8c436e69559b8ebb2d55e012c0759295fa74f6db5277886df
products:
  - Service Cloud Voice
---

# Transfer Calls to an Omni-Channel Flow

Implement Transfer to Flow.

Give vendors the option to transfer live calls to an Omni-Channel flow using the [Route Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_route_call.htm). The existing[Execute an Omni-Channel Flow API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) cannot be used for this use case. The routingTarget field in the request body accepts the ID of the target flow.

For example, see this sample implementation for Transfer to Flow using the Route Voice Call API.

```javascript
  async addParticipant(contact, call, isBlindTransfer) {
	....
	....

if (contact.type === Constants.CONTACT_TYPE.FLOW) {
		// new Route Voice Call API Integration for unified routing
            if (this.state?.flowConfig?.isUnifiedRoutingEnabled) {
                unifiedRoutingTransfertoFlow = true;
                const routePayload = { routingTarget: transferTo };
                await this.routeVoiceCall(transferCall.voiceCallId, routePayload);
            } else {
		//For federated routing, use existing API as it is.
                let routingInstruction = await this.executeOmniFlow(transferCall, contact.id);
                transferTo = routingInstruction.agent || routingInstruction.queue;
            }
        }

....
}

```

