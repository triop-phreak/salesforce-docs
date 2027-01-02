---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12d78141205f1200739c08a03e94b16a059252eedf8ee7bbdb0e34d9ef45b075
title: Enable Voice Call Transfers Using Omni-Channel Flows and Partner Telephony
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-omni-enable-voice-call-transfers.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-enable-voice-call-transfers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b6e27b8f50a8218f1db531e51987ea58060b5229608410af0784ce87a055b25
products:
  - Service Cloud Voice
---

# Enable Voice Call Transfers Using Omni-Channel Flows and Partner Telephony

Configure this feature to enable voice call transfers via Salesforce Omni-Channel flows.

This configuration applies to the Salesforce Voice with Partner Telephony telephony model. To enable this feature for Salesforce Voice with Amazon Connect or Salesforce Voice with Partner Telephony from Amazon Connect, go to [Enable Voice Call Transfers Using Omni-Channel Flows and Amazon Connect.](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_example_omni_amazon_enable_voice_call_transfers.htm)

Omni-Channel flows can be used to transfer voice calls through External Routing. Configure this feature to enable voice call transfers using Omni-Channel flows. When this feature is enabled, all active flows of process type Omni-Channel Flow that are assigned to the phone channel appear in the Omni-Channel widget for reps to select as transfer destinations.

To enable voice call transfers using Omni-Channel flows:

1.  Verify that your system is configured to [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) for transfer.
2.  While calling the [Execute an Omni-Channel Flow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) REST API, verify that your system is properly routing the voice calls. The `flowDevName` parameter is required. Don't set the `dialedNumber` parameter.
3.  Verify that the `hasTransferToOmniFlow` parameter in CapabilitiesResult is set to `true`.

When a rep transfers a call to an Omni-Channel flow, Salesforce calls the addParticipant Connector API along with the fully qualified name of the Omni-Channel flow. For example, `{Namespace}__{API Name of the Omni-Channel Flow}`.

The telephony partner system creates a voice call record for transfer through the [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) REST API, and then executes the Omni-Channel flow through the [Execute an Omni-Channel Flow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) REST API. A sample implementation of this entire process can be found in the [vendor-sdk.js](https://github.com/salesforce-misc/byo-demo-connector/blob/main/src/main/vendor-sdk.js#L1513) script of the demo connector in GitHub.

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)
