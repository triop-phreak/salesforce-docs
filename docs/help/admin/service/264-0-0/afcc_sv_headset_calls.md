---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f032f133dc562fd2f22c6be1224f9f35d3c2dfa7d25786b7d2ffc9c4366f21ab
title: Use a Headset for Voice Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_headset_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_headset_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1749a5186590d3b8d787c08cbd1c5456edd0703341229d956811c2929586c7aa
description: You can use a headset for voice calls and to control call actions such as accept, mute, unmute, and end calls. While most headsets work well, we've tested headset models from Jabra, Poly (Plantronics), Logitech, and EPOS (Sennheiser). Though not every model from these brands is tested, most of their headsets are expected to perform as required. Although the WebHID API is used to support headsets, bluetooth headsets aren't supported. If your Bluetooth headset isn’t working and it has a USB adapter, using the adapter can sometimes resolve the issue.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Use a Headset for Voice Calls

You can use a headset for voice calls and to control call actions such as accept, mute, unmute, and end calls. While most headsets work well, we've tested headset models from Jabra, Poly (Plantronics), Logitech, and EPOS (Sennheiser). Though not every model from these brands is tested, most of their headsets are expected to perform as required. Although the WebHID API is used to support headsets, bluetooth headsets aren't supported. If your Bluetooth headset isn’t working and it has a USB adapter, using the adapter can sometimes resolve the issue.

### Required Editions

This article applies to:

- Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98028e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98028e71 ">To use a headset for voice calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98028e71 ">Salesforce Voice User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note The headset option appears in the Omni-Channel settings only after you sign in with single sign-on (SSO) and the telephony connector loads.

1. In the Omni-Channel settings, select the headset you want to connect with the device.
2. Select the headset from the list in the browser window and click Connect. The browser shows only the supported and compatible headsets.
    
    Mozilla Firefox doesn’t support headset call controls. Google Chrome and Microsoft Edge support headset call controls.
    
    You can now use the selected headset for voice calls.

The selected headset remains paired and connected even if you switch tabs, restart your system, or log out.

To pair and connect another headset, you must first remove the currently connected headset from the Headphone Controls section in the Omni-Channel settings or disconnect it from the browser window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Make sure to pair and connect your headset before starting a call. Connecting the headset during an active call might cause unpredictable behavior.

Only one headset must be paired and connected at a time.

If a native headset application or a Unified Communications application is using the headset, incoming voice calls generally connect. But you might experience unpredictable behavior.

[Replaying active calls on refresh](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_advanced_replay_active_calls.htm?q=refresh) is not supported when using a headset.

When using a headset for call actions, wait about two seconds between two telephony actions.

Only these HID devices are tested:

- Jabra Evolve Link MS
- Poly (Plantronics) Blackwire 3325 Teams
- Poly Plantronics - Blackwire 5220
- EPOS | Sennheiser Adapt 165 USB II

Though not every model from these brands is tested, most of their headsets are expected to perform as required. Although the WebHID API is used to support headsets, bluetooth headsets aren't supported. If your bluetooth headset doesn't work and it has a USB adapter, it might help overcome this limitation.