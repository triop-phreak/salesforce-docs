---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e64adf394ae15114ff5d8f1b710b5d6a519af0cfc52d2b7e040ced2ea4d6b509
title: Configure Outbound Dialers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-outbound-dialers.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-outbound-dialers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ba5f3389d9fcd0e7a3df8567f8e6d374ab28596873c48c6d10225932113662e
products:
  - Service Cloud Voice
---

# Configure Outbound Dialers

You can use a preview dialer or a progressive dialer with Salesforce Voice with Partner Telephony. While both dialer types result in creating VoiceCall records, the preview dialer creates VoiceCall records for outbound calls, and the progressive dialer creates VoiceCall records as part of the inbound call flow.

## Preview (Push) Dialer

**note:** The PREVIEW_CALL_STARTED Connector API call is no longer supported starting with the Winter '23 release.

To use a preview dialer, create a preview dialer Lightning component and then use the `startPreviewCall` method in the [Aura-based Toolkit API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_aura_telephony_actions.htm) to initiate outbound calls. Calling this method ensures that the new [VoiceCall record](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm) has the **CallType** field set to `Outbound` and the **CallOrigin** field set to `Preview`. See the [Sample Aura Component in GitHub](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ToolkitAPI/SampleAuraComponent).

## Progressive Dialer

A progressive dialer works similarly to inbound calls. The vendor telephony system dials the customer without notifying the rep. After the customer picks up the call, the vendor follows the inbound call flow (that is, create a VoiceCall record, send CALL_STARTED, accept or decline).

## Call Recordings for Outbound Calls

Outbound calls support call recording with the same configuration as inbound calls.

## See Also

[Call Recordings](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-record-calls.md)
