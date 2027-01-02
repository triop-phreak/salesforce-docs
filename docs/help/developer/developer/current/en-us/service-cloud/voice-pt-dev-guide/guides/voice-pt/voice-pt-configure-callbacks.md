---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 288975eb5c2a525de784241ef3f0143f1265fb42d144d1fbc80f093394080153
title: Configure Callbacks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-configure-callbacks.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-configure-callbacks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b4db68790336a33ccd45fce3e9c85f70efb42334f60b3bd9130849fa989e3a5
products:
  - Service Cloud Voice
---

# Configure Callbacks

The following code samples show how to implement the Route Voice Call API in your connector to transfer active voice calls to an agent, queue, or flow.

**note:** The [Execute an Omni-Channel Flow API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) cannot be used for BYOT Unified Routing transfer to flow.

To transfer a voice call to an Omni-Channel flow, pass the `Flow ID` as the `routingTarget` and optionally include `flowInputParameters` to pass input variables to the flow. To specify a fallback queue if the flow transfer fails, include `fallbackQueue`.

On success, returns the routing response. If required parameters are missing or the request fails, returns an error message. For example:

```javascript
/**
     * Route a voice call to an Agent, Queue, or Flow.
     * PATCH /telephony/v1/voiceCalls/route/{voiceCallId}
     */
    routeVoiceCall(params) {
        const voiceCallIdParam = params.voiceCallId || voiceCallId;
        const { routingTarget, fallbackQueue, flowInputParameters } = params;
        const telephonyProviderName = params.telephonyProviderName || 'demo-connector';

        if (!voiceCallIdParam) {
            return Promise.reject(new Error('voiceCallId is required for routeVoiceCall'));
        }
        if (!routingTarget) {
            return Promise.reject(new Error('routingTarget is required for routeVoiceCall'));
        }

        const fieldValues = {
            routingTarget,
            ...(fallbackQueue != null && { fallbackQueue }),
            ...(flowInputParameters != null && { flowInputParameters })
        };
        const headers = {
            headers: {
                'Authorization': `Bearer ${getToken()}`,
                'Content-Type': 'application/json',
                'Telephony-Provider-Name': telephonyProviderName
            }
        };

          return getAxiosClient(tenantInfo).patch(`/voiceCalls/route/${voiceCallIdParam}`, fieldValues, headers).then((response) => {
            console.log("Route voice call response: " + JSON.stringify(response.data));
            return response;
        });
  },

```

For example, see this sample addParticipant implementation for Transfer to Queue or Transfer to Agent scenarios. The function creates a transfer voice call, checks whether Unified Routing is enabled, and invokes routeVoiceCall with the transfer target as the routingTarget. On success, Salesforce routes the call to the specified agent or queue and assigns the work through Omni-Channel.

```javascript
async addParticipant(contact, call, isBlindTransfer) {
....
....
        let transferCall = await this.createVoiceCall(parentCall.callId, Constants.CALL_TYPE.TRANSFER, parentCall.phoneNumber, additionalFields);
....
....
....
....
if (this.state?.flowConfig?.isUnifiedRoutingEnabled) {
	
	
	/* This block display integration of new Route voice call API for Transfer to Queue/Transfer to agent use case. */
 	if (flowConfig.useRouteFlowApi) {
            const routePayload = { routingTarget: transferTo };
            await this.routeVoiceCall(voiceCallIdOrVendorKey, routePayload);
        } else {
/* This block display integration of existing ExecuteOmniflow API for Transfer to Queue/Transfer to agent use case. */
            const callInfoData = { transferTo, voiceCallId: voiceCallIdOrVendorKey };
            const flowConfigData = { dialedNumber: flowConfig.dialedNumber };
            await this.executeOmniFlowForUnifiedRouting(callInfoData, flowConfigData);
        }

}        
....
....
 /**
     * Route a voice call to an Agent, Queue, or Flow.
     * @param {string} voiceCallId - VoiceCall Identifier for which routing needs to be executed
     * @param {Object} requestBody - Route request
     * @param {string} requestBody.routingTarget - Agent ID, Queue ID, or Flow ID to route to
     * @param {string} [requestBody.fallbackQueue] - Fallback queue ID
     * @param {Object.<string, string>} [requestBody.flowInputParameters] - Input parameters for Flow
     * @returns {Promise<{status: string}>} RouteVoiceCallResponse with status (success or exception message)
     */
    async routeVoiceCall(voiceCallId, requestBody) {
        if (!voiceCallId) {
            return Promise.reject(new Error('voiceCallId is required for routeVoiceCall'));
        }
        const { routingTarget, fallbackQueue, flowInputParameters } = requestBody || {};
        if (!routingTarget) {
            return Promise.reject(new Error('routingTarget is required for routeVoiceCall'));
        }
        const body = { routingTarget };
        if (fallbackQueue != null) body.fallbackQueue = fallbackQueue;
        if (flowInputParameters != null) body.flowInputParameters = flowInputParameters;

        const response = await fetch('/api/voiceCalls/' + encodeURIComponent(voiceCallId), {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            return Promise.reject(new Error(data.status || data.message || response.statusText));
        }
        return data;
    }



           

```

