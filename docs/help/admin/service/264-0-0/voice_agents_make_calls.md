---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de22368cec7094b71aa0345669986d090e52b0ec0eb670c304189264e319d036
title: Answer and Make Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_agents_make_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_agents_make_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46cdb79b1a27a28a21311749518e03ebc011238e7b3d5a19f7c5fe5c4553822e
description: Answer incoming calls in the Omni-Channel utility. Call customers by dialing their phone number in the Omni-Channel utility. The Phone tab in the Omni-Channel utility and the Phone component provide common call functions such as mute, hold, transfer, and more.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Answer and Make Calls

Answer incoming calls in the Omni-Channel utility. Call customers by dialing their phone number in the Omni-Channel utility. The Phone tab in the Omni-Channel utility and the Phone component provide common call functions such as mute, hold, transfer, and more.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92140e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92140e75 ">To answer and make calls and to view Voice records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92140e75 ">Salesforce Voice Contact Center Rep permission set</td>

          </tr>
        </tbody>
      </table>

The Phone component must be added to the Voice Call page layout. The Phone component displays on the page only when the rep is on a call. So that you don't unintentionally end a call, you receive a confirmation if you try to close a Voice Call record that has the Phone component.

The Add Caller and Keypad buttons are available only on the Phone tab in the Omni-Channel utility.

Voice is supported only on the latest stable browser version of Google Chrome, Mozilla Firefox, and Microsoft Edge (Chromium). Cookies must be enabled to allow single sign-on (SSO).

Don’t open Salesforce Voice in multiple browser tabs. Opening Voice in multiple tabs causes the rep's status to become out of sync.

1. In the Omni-Channel utility, set your availability (that is, your presence status) so you can make and receive calls.
    
    When you set your presence status and have an Amazon contact center, Salesforce uses single sign-on (SSO) to connect you to your company’s Amazon Connect instance. It can take a few seconds to complete the SSO. After SSO is completed, you can make and receive calls on the Phone tab in the Omni-Channel utility.
2. To answer a call, click the checkmark button.
    
    Depending on your telephony provider and configuration, each call can have a timeout period for answering the call. If you don’t answer the call in time, the call is marked as missed and routed to another rep.
    
    When you answer a call, the Omni-Channel utility shows a timer. If the call is routed using Amazon Connect routing, the timer shows the duration since you accepted the call. If the call is routed by an Omni-Channel flow, the timer shows the duration since the call was first enqueued in the telephony system, which can be seconds before you accept the call. For example, when you first answer a call, the timer can start at 10 seconds.
    
    If the phone tab shows a component reading "Dialing \_\_ : \_\_ : \_\_ | Inbound," it means the browser was refreshed while the call was assigned but not yet connected. It doesn’t mean another call was generated.
3. To dial an outbound call, enter the number that you want to call and click **Call**. You can also make outbound calls by clicking a phone number hyperlink in Service Cloud.
    
    Avoid ambiguous phone number formatting by using country codes when dialing phone numbers or linking phone numbers from inbound calls. Use the E.164 format \[+\] \[country code\] \[subscriber number including area code\], for example, +12345678901. If an E.164 country code isn’t provided, Salesforce appends the country code specified in the call center settings. The lack of a country code can prevent Salesforce from locating records, such as contact records that are associated with the phone number.
    
    ![Outbound call in the Call Controls tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_outbound_call_v2.png)
4. To change the speaker or microphone you use to take calls, go to Omni-Channel settings and select the audio devices. Selections made in Omni-Channel settings don’t impact the default speaker or microphone of the system device.
5. Put the caller on hold by clicking the **Pause** button. When you’re ready to resume the call, click the **Play** button.
    
    ![Hold and Resume buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_call_hold.png)
6. To end the call, click the **X** button or click **End Call**.
7. Silence your line by clicking **Mute**. When you’re ready to speak, click the button again.
8. [Pause a call recording](https://help.salesforce.com/s/articleView?id=service.voice_agents_record_calls.htm&release=264.0.0&type=5 "Some companies automatically record calls for training and quality purposes. Your customers and your company sometimes prefer not to record certain information for privacy and legal compliance reasons. Honor your customer’s privacy and protect your company when a call is recorded by pausing the recording when sensitive information is exchanged. Resume the recording when it’s appropriate.") by clicking **Recording**. To resume the recording, click the button again.
9. [Transfer the call or add another caller](https://help.salesforce.com/s/articleView?id=service.voice_agents_transfer_calls.htm&release=264.0.0&type=5 "Add callers to a call, or transfer calls to another rep, queue, Omni flow, or phone number so customers are connected to the right person who can help. To have a multiparty call, add another caller to the call and merge the calls. To transfer a call to another rep, add a caller to the call, merge the calls, and then leave the call. If your Salesforce Voice with Partner Telephony setup supports it, add multiple participants to a multiparty call and make a consult call.") by clicking **Add Caller**.
10. Access a dial pad while on a call by clicking **Keypad**. The dial pad is useful for navigating a phone menu or an interactive voice response (IVR) system.
11. When you end your workday, log out of Omni-Channel by updating your presence status. Then log out of Salesforce and close the browser.
    
    When the rep logs out of Omni-Channel, their status is synced with Amazon Connect so that calls aren’t pushed to the rep. If you close the browser tab before logging out of Omni-Channel, the rep's status isn’t synced between Omni-Channel and Amazon Connect. Omni-Channel thinks the rep is offline, but Amazon Connect thinks the rep is still available and keeps pushing calls to them.

You can also use keyboard shortcuts for quick call actions such as accept, mute, unmute, hang-up, or decline calls. See [Keyboard Shortcuts for Quick Controls](https://help.salesforce.com/s/articleView?id=service.omni_keyboard_shortcuts.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If you use Salesforce Voice with Partner Telephony license, to comply with call handling regulations, your telephony provider can disable softphone options such as dial pad, phone book, or the end call option for a certain duration of the call cycle. Check with your telephony provider for more information.