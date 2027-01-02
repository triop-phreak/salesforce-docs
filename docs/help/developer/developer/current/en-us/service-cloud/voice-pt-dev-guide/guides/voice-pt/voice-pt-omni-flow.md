---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24d4c663459b1e54a07ba7714727ae37ba96d56a5008db2482b9384317ab2830
title: Omni-Channel Flow for Salesforce Voice with Partner Telephony
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-omni-flow.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51c154e2297200f13f077e0beaa338488d0d594b404c0120036eb79c6ee24b16
products:
  - Service Cloud Voice
---

# Omni-Channel Flow for Salesforce Voice with Partner Telephony

Run an Omni-Channel flow using the Salesforce Voice Telephony Integration REST API.

To learn more, see [Execute OmniFlow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) in the [Salesforce Voice with Telephony Partners Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_overview.htm).

**note:** Executing an [Omni-Channel Flow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) for incoming calls (by calling `/telephony/v1/voiceCalls/{CALL_ID}/omniFlow`) creates a [PendingServiceRouting](https://developer.salesforce.com/docs/atlas.en-us.omni_channel_dev.meta/omni_channel_dev/sforce_api_objects_pendingservicerouting.htm) (PSR) record in Salesforce which stays in the queue until the voice call is routed to the rep and the rep accepts the AgentWork. If the voice call is never routed to the rep or the rep declines the AgentWork, the PSR record stays in Salesforce. In order to clean up a PSR record associated with an abandoned or declined voice call, call the [Clear Routing API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_clear_routing.htm) (`/telephony/v1/voiceCalls/{CALL_ID}/clearRouting`) to clean it up.

**See Also**

- [_Salesforce Help:_ Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.omnichannel_flows.htm&type=5)
- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Execute OmniFlow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm)
- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Clear Routing](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_clear_routing.htm)
- [_Salesforce Help:_ The Routing Lifecycle](https://help.salesforce.com/s/articleView?id=service.omnichannel_psr_lifecycle.htm&type=5)
