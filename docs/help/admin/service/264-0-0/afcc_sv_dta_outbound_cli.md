---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b71825dc78e833f5ce2761b12d50ec577d71bb5b703c8904408bc6ee0846fa8d
title: Set Up Direct-to-Rep Numbers for Outbound Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_dta_outbound_cli.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_dta_outbound_cli.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827a0c85af05083065222448c744e1cc7cf44fa5b3b8e5c1b80df32b009d9b33
description: Assign direct-to-rep phone numbers for outbound caller line identification (CLI), letting reps choose which phone number appears on a customer's caller ID when they make outbound calls.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Direct-to-Rep Numbers for Outbound Calls

Assign direct-to-rep phone numbers for outbound caller line identification (CLI), letting reps choose which phone number appears on a customer's caller ID when they make outbound calls.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102235e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102235e72 ">To assign direct-to-rep phone numbers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102235e72 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set.</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

To use the assigned phone numbers, reps need the Agentforce Contact Center Rep (Salesforce Voice) permission set. If needed, you can also assign numbers to users with the Agentforce Contact Center (Salesforce Voice) Admin or Supervisor permission sets.

Before you begin:

- If you haven't, [procure a phone number](https://help.salesforce.com/s/articleView?id=service.afcc_sv_procure_number.htm&release=264.0.0&type=5 "Claim a number to make and receive calls from the Agentforce Contact Center.") for direct-to-rep assignment.
- Create a communication channel and associate the procured number with the channel. Make sure to activate the channel. If a channel is deactivated, the number isn't available for outbound calls.
- Set up a [default CLI number](https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_cli.htm&release=264.0.0&type=5 "Set a 10-digit long code or toll-free number that supports outbound calling as your default Caller Line Identification (CLI) number. The CLI number must be associated with a voice channel."). It's required for making any outbound calls from the org.

1. From Setup, use Quick Find to go to **Communication Channels**.
    
    See [Set up Inbound Voice channels](https://help.salesforce.com/s/articleView?id=service.set_up_direct_to_rep_inbound_voice_channels.htm&type=5&language=en_US) to configure the channel settings.
2. In the **Numbers** tab, find the specific number and open its details.
3. From **Outbound Call Settings**, turn on **Enable as Caller ID**. Newly procured numbers have this setting on by default. Turn it off if you don't want to use the number for outbound CLI.
    
    ![Outbound Call Settings screen, with Enable as Caller ID turned on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_outbound1.png)

After this setting is on, the assigned rep can use the number as a caller ID during outbound calls. All the numbers assigned to a rep appear in a dropdown menu in the Omni-Channel widget. Reps can switch between numbers as needed, or select **Automatic**.

![Omni Widget with dropdown menu listing outbound CLI numbers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/rn_afcc_outboundcli2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

When reps select **Automatic**, Salesforce checks for voice configurations first, and then for flows to determine the CLI number. If it doesn't find a configuration, Salesforce uses the default CLI number. This fallback behavior also applies if no CLI numbers are assigned to the rep, and the dropdown doesn't appear in the Omni-Channel utility.

If you change the rep assignment in the channel, or change the routing type to a queue or flow, the number is unassigned from the original rep. The change takes effect once the rep refreshes the page or logs back in. Until then, the number continues to appear in the rep's caller ID list.

#### See Also

- [Set Up Direct-to-Rep Inbound Voice Channels](https://help.salesforce.com/s/articleView?id=service.set_up_direct_to_rep_inbound_voice_channels.htm&language=en_US)
- [Select Your Outbound Caller ID While Making Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_select_caller_id.htm&release=264.0.0&type=5 "View your admin-assigned phone numbers and choose the one customers see when you make an outbound call. Customers get a recognizable number to call back, building consistency across interactions.")