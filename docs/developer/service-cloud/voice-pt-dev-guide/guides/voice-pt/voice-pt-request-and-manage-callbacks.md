---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7456ad9e36fcdbabebace8b571e7919fa5669143431b645a67859e4186e1035b
title: Request and Manage Callbacks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-request-and-manage-callbacks.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-request-and-manage-callbacks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1074463979e95cee4a76ee21825793145ed4758778d6070f24c782d28992888d
products:
  - Service Cloud Voice
---

# Request and Manage Callbacks

Integrate the Request Callback API to allow customers to request a callback instead of waiting on hold.

Telephony providers can integrate the[Request Callback API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_callback.htm) to allow customers to request a callback instead of waiting on hold. When a rep accepts a contact request, Omni-Channel initiates an automatic outbound call to the phone number in the contact request's[Preferred Phone Number](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactrequest.htm) field. If the call fails, the system retries based on the Available Callback Attempts and Delay Between Callback Attempts configured on the contact request.

For example, see this sample on how to call the API from your connector to initiate the process.

```javascript
requestCallback(params) {
        const voiceCallIdParam = params.voiceCallId || voiceCallId;
        const callbackNumber = params.callbackNumber;
        const vendorCallKey = params.vendorCallKey;
        const telephonyProviderName = params.telephonyProviderName || 'demo-connector';

        if (!callbackNumber) {
            return Promise.reject(new Error('callbackNumber is required'));
        }

        const fieldValues = { callbackNumber, ...(vendorCallKey && { vendorCallKey }), ...(isPreviewCallback === true && { isPreviewCallback: true }) };
        const headers = {
            headers: {
                'Authorization': `Bearer ${getToken()}`,
                'Content-Type': 'application/json',
                'Telephony-Provider-Name': telephonyProviderName
            }
        };

        console.log("Field Values for requestCallback: " + JSON.stringify(fieldValues));
        return voiceCallIdParam ?
            getAxiosClient(tenantInfo).post(`/voiceCalls/${voiceCallIdParam}/requestCallback`, fieldValues, headers).then((response) => {
                console.log("Request callback response: " + JSON.stringify(response.data));
                return response;
            }) : Promise.reject(new Error('voiceCallId is required for requestCallback'));
    },

```

