---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e34e134a54f5ee5fa8d38f0cdd6eb136863beb66acf171aacd53652730b1bba6
title: Add Support for Voice Resiliency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-voice-resiliency.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voice-resiliency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 118026b509f04981e4f5b9787e71d32625c17769f8c755bd5cd72dae946a2629
products:
  - Service Cloud Voice
---

# Add Support for Voice Resiliency

Voice resiliency ensures that calls can still go through when the number of conversations is over limit or when the background service is affected.

The voice resiliency service allows customers to continue using basic voice features such as inbound calling, outbound calling, call transfers, and callbacks when the conversation entities creation fails. During this period, certain features and functionalities can be impacted. See the [Voice Resiliency for Salesforce Voice](https://help.salesforce.com/s/articleView?id=000395549&type=1) knowledge article for more information about voice resiliency.

If your environment isn’t set up correctly for voice resiliency, you might experience missing calls. To support voice resiliency, make sure that in the event of a call failure the call still gets routed to the rep or queue.

Configure the following steps to ensure your environment is set up correctly for voice resiliency.

1.  If the [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) API (`/telephony/v1/voiceCalls`) fails, perform up to three retries. Retries may fail if, for example, you've reached the conversation limit.
2.  If the retries continue to fail, still route the call to the rep or queue, and send the CALL_STARTED event through the connector.

