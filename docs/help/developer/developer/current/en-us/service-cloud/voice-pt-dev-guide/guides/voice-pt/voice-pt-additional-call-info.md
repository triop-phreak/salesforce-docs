---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfac63d1ec38c9e7592b64f231f9a7188e0605b8d18be98bdd9b07833c430f29
title: Send Additional Call Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-additional-call-info.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-additional-call-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84db685675ac2d78bc6569da31e5a85f9b912e91cfe3be47a9af6dc65de49275
products:
  - Service Cloud Voice
---

# Send Additional Call Information

You can disable certain call handling options such as end call, dial pad, and phone book in the softphone.

Use the [CALL_UPDATED](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html) event to send additional information during a call to disable certain call handling options such as end call, dial pad, and phone book in the softphone. This event uses the [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.html) class object, so you can use the [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callinfo.html) object to update the softphone controls. This event can be published during the call.

When implementing the [getVoiceCapabilities()](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.html), set the value of the required field of the [VoiceCapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-voicecapabilitiesresult.html) to disable the corresponding option in the softphone. For example, to disable the dial pad, when implementing [getVoiceCapabilities()](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.html), set the value of the isDialPadDisabled field of [VoiceCapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-voicecapabilitiesresult.html) to true.

