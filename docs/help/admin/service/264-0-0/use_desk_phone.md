---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d55648ed49d69ee74da382e3b851e61294d360fe8e2665ca72902e4041562e6b
title: Use a Desk Phone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/use_desk_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.use_desk_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53d3faaeb1549fd71a4bd21df71256ed927df0e429be610588ffe438d50106de
description: Answer and make voice calls from the Omni-Channel utility with a desk phone. By default, the softphone is enabled for all reps. To use a deskphone, you should enable the deskphone from the Omni-Channel settings.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Use a Desk Phone

Answer and make voice calls from the Omni-Channel utility with a desk phone. By default, the softphone is enabled for all reps. To use a deskphone, you should enable the deskphone from the Omni-Channel settings.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16005e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16005e75 ">To answer and make calls and to view Voice records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16005e75 ">Salesforce Voice Contact Center Rep permission set</td>

          </tr>
        </tbody>
      </table>

Your admin must first [set up desk phone functionality](https://help.salesforce.com/s/articleView?id=service.voice_setup_desk_phone.htm&release=264.0.0&type=5 "You can set up desk phones or headphones in your telephony system so that your reps can use them to answer and make calls.") for your user profile in Amazon Connect.

The Phone component must be added to the Voice Call page layout. The Phone component is displayed on the page only when the rep is on a call.

Voice is supported only on the latest stable browser version of Google Chrome, Mozilla Firefox, and Microsoft Edge (Chromium). Cookies must be enabled to allow single sign-on (SSO).

1. In the Omni-Channel utility, open the Settings.
    
    ![Omni-Channel settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_deskphone_settings.png)
2. For Phone Type, select **Desk Phone** and enter the desk phone number in the format \[+\] \[country code\] \[ subscriber number including area code\]. For example, +12345678901.
    
    ![Omni-Channel utility with Desk Phone selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_deskphone.png)
3. Save your changes.

Now you can make and receive voice calls with your desk phone.

You can use desk phones for voice calls even if the microphone settings are disabled in your browser. After saving the phone type as desk phone, if you get the microphone disabled error, refresh the browser to use the desk phone.