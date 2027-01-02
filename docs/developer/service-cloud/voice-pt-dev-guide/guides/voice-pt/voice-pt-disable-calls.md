---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eafdf0568e70ed1042d9a9bae99308bf15ecbab2efd0a29aaea3f9854e305529
title: Disable Call Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-disable-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-disable-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ccf9031f6dee851211bab32e9785925e06d0cf0a3760445c601011d076fa01a
products:
  - Service Cloud Voice
---

# Disable Call Actions

You can disable call handling options such as end call, dial pad, and phone book in the softphone to support compliance with internal policies and industry regulations.

To disable the dial pad, when implementing [getVoiceCapabilities()](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.html), set the value of the isDialPadDisabled field of [VoiceCapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-voicecapabilitiesresult.html) to true.

To disable the phone book, when implementing [getVoiceCapabilities()](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.html), set the value of the isPhoneBookDisabled field of [VoiceCapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-voicecapabilitiesresult.html) to true.

To disable the End Call button, when implementing [getVoiceCapabilities()](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.html), set the value of the endCallDisabled field of [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callinfo.html) to true.

The [CALL_UPDATED](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html) event is used to send additional information during a call. This event uses the CallResult class object and so you can use the [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callinfo.html) object to update the softphone controls. This event can be published during the call.

**See Also**  


-   [VoiceCapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-voicecapabilitiesresult.html)
-   [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callinfo.html)
-   [publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html)

