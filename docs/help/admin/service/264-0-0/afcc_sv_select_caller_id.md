---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a9fa503418c565fc038583d42517d144a3e50c3ea894936ea285806469599cc
title: Select Your Outbound Caller ID While Making Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_select_caller_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_select_caller_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f78ec7caf901426a339025de37780ed34bd88b298116871ac25aec4b84485c
description: View your admin-assigned phone numbers and choose the one customers see when you make an outbound call. Customers get a recognizable number to call back, building consistency across interactions.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Select Your Outbound Caller ID While Making Calls

View your admin-assigned phone numbers and choose the one customers see when you make an outbound call. Customers get a recognizable number to call back, building consistency across interactions.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85824e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85824e72 ">To select numbers as caller ID for outbound calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85824e72 ">
              <p>Agentforce Contact Center Rep (Salesforce Voice) permission set.</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85824e72 ">To view the Phone Number Assignment screen:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85824e72 ">
              <p style="margin-bottom:0;">Manage Numbers</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

Your admin can clone the Agentforce Contact Center (Salesforce Voice) Rep, Admin, or Supervisor permission sets to enable the Manage Numbers user permission. This feature is available for all users that belong to the cloned permission set. Admins can add or remove users from the permission set as required.

1. Log in to Omni-Channel and set your status to Online.
2. Open the caller ID dropdown menu.
    
    ![Omni widget with dropdown showing outbound CLI numbers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/rn_afcc_outboundcli2.png)
    
    The dropdown menu lists the active numbers assigned to you that are enabled as outbound caller IDs.
3. Select a specific number or select **Automatic**.
    - When you select a specific number, it displays as the caller ID when you make an outbound call. Your selection persists even if you refresh your page or log out and back in.
    - When you select **Automatic**, Salesforce determines the outbound number based on precedence. First, it checks for any voice configurations and flows, and routes the call accordingly. If there are no configurations, Salesforce falls back to the default CLI number.
    - The Caller ID dropdown isn’t displayed if there are no outbound CLI numbers assigned to you. In this case, Salesforce follows the same order of precedence to determine the CLI number when you place a call.
4. Place your call.
    
    The recipient sees your selected caller ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

If your admin makes any changes to your assigned numbers, the change takes effect the next time you refresh the page or log back in. After that, the number is removed from the dropdown menu and your selection reverts to **Automatic**.

To see all your outbound and inbound numbers, go to **Omni-Channel Settings** and click **Manage Caller IDs/Phone Numbers**. The Phone Number Assignment screen shows all your assigned numbers. You can also go to **User Settings** and access this screen from the **Voice** menu.

![Omni widget with Manage Caller IDs link highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_outbound2.png)

![Phone Number Assignment screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_outbound3.png)