---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a1a351f9df733deefc748c0a70fe0f25647bbd1f8892c66afb5d150cea798ad
title: Use a Headset for Voice Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_headset_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_headset_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6db1346aa5b608a2fc77fb8db0a5aee40f597c21965455b2ead6e838b5da0fbe
description: You can use a headset for voice calls and to control call actions such as accept, mute, unmute, and end calls. While most headsets work well, we've tested headset models from Jabra, Poly (Plantronics), Logitech, and EPOS (Sennheiser). Though not every model from these brands is tested, most of their headsets are expected to perform as required. Although the WebHID API is used to support headsets, bluetooth headsets aren't supported. If your bluetooth headset doesn't work and it has a USB adapter, it might help overcome this limitation.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Use a Headset for Voice Calls

You can use a headset for voice calls and to control call actions such as accept, mute, unmute, and end calls. While most headsets work well, we've tested headset models from Jabra, Poly (Plantronics), Logitech, and EPOS (Sennheiser). Though not every model from these brands is tested, most of their headsets are expected to perform as required. Although the WebHID API is used to support headsets, bluetooth headsets aren't supported. If your bluetooth headset doesn't work and it has a USB adapter, it might help overcome this limitation.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If multiparty calls are enabled in your org, headset call controls aren't available.

The headset option appears in the Omni-Channel settings only after you sign in with single sign-on (SSO) and the telephony connector loads.

1. In the Omni-Channel settings, select the headset you want to connect with the device.
    
    ![Select headset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_headset_select.png)
2. Select the headset from the list in the browser window and click Connect. The browser shows only the supported and compatible headsets.
    
    ![Connect headset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_headset_browser.png)
    
    Mozilla Firefox doesn’t support headset call controls. Google Chrome and Microsoft Edge support headset call controls.
    
    You can now use the selected headset for voice calls.

The selected headset remains paired and connected even if you switch tabs, restart your system, or log out.

To pair and connect another headset, you must first remove the currently connected headset from the Headphone Controls section in the Omni-Channel settings or disconnect it from the browser window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Make sure to pair and connect your headset before starting a call. Connecting the headset during an active call might cause unpredictable behavior.

Only one headset must be paired and connected at a time.

If a native headset application or a Unified Communications application such as Microsoft Teams, Zoom, or Webex is using the headset, incoming voice calls generally connect. But you might experience unpredictable behavior.

For Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect, [replaying active calls on refresh](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_advanced_replay_active_calls.htm?q=refresh) is not supported when using a headset.

When using a headset for call actions, wait about two seconds between two telephony actions.

Only these HID devices are tested:

- Jabra Evolve Link MS
- Poly (Plantronics) Blackwire 3325 Teams
- Poly Plantronics - Blackwire 5220
- EPOS | Sennheiser Adapt 165 USB II

Though not every model from these brands is tested, most of their headsets are expected to perform as required. Although the WebHID API is used to support headsets, bluetooth headsets aren't supported. If your bluetooth headset doesn't work and it has a USB adapter, it might help overcome this limitation.

- **[Use a Headset Enabled by Telephony Provider](https://help.salesforce.com/s/articleView?id=service.voice_headset.htm&release=264.0.0&type=5)**  
    If your telephony provider has enabled headset support in the managed package, you can use a headset for voice call, and control call actions such as accept, mute, unmute, and decline calls from the headset. You can use only the headset models and brands supported by your telephony provider.