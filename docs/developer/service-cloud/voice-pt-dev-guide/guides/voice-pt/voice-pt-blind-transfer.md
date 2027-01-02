---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e96cdf1a97c406a517cc4aceb9a13ca5512d4dddb856ca7f46ac2f02e8541546
title: Perform a Blind Transfer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-blind-transfer.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-blind-transfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37d1fb24b994a2f4ba3f133f8ddf3356fc919b05ae1e969910466438561b06ef
products:
  - Service Cloud Voice
---

# Perform a Blind Transfer

With the blind transfer feature, vendors can use the addParticipant Connector API method to hang up and transfer a call rather than add a caller to an existing conversation.

To enable blind transfer:

1.  Using the Connector API, set the value of `hasBlindTransfer` in `CapabilitiesResult` to `true`. See [`getCapabilities()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getcapabilities.html).
2.  Update the implementation of `addParticipant()` to perform a blind transfer when the `isBlindTransfer` argument is true. A sample blind transfer is implemented in the [demo connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md).
3.  After a transfer voice call is created through `addParticipant()`, Salesforce fires a `HANGUP` event for the first call from the base connector. Do not publish a `HANGUP` event for the first voice call from a partner connector. Wait until the second rep ends the transferred call to [publish a `HANGUP` event](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html). Publishing a HANGUP event for the first voice call from a partner connector causes unintended issues.

To perform a blind transfer:

1.  Using a softphone, when the call is connected, a new button with the label “Blind Transfer” shows up. Click this button to call `addParticipant(contact, call, true)`.
2.  Using a hardphone, perform a blind transfer and [publish the `PARTICIPANT_ADDED` event](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html).

![Blind transfer](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_blind_transfer.png)

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

