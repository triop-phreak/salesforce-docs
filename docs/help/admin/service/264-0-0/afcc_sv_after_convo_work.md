---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70bc1b307c574b3f230f73720813d33c88acc96e4b7bba471db7a52919418f5b
title: Wrap Up After a Call in Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_after_convo_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_after_convo_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7b6db8d7d7907fa3fa3d473b95f8653579dc3f1971659e47dff92d325430d41
description: Most customer service calls require closing work after they end. For example, you can send an email, update a case, or finalize your notes. When a conversation ends, you have a set amount of time specified by your admin to wrap up your work before you move on to the next customer. The After Conversation Work (ACW) component on a call or messaging record shows a countdown to help you manage your time.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Wrap Up After a Call in Salesforce Voice

Most customer service calls require closing work after they end. For example, you can send an email, update a case, or finalize your notes. When a conversation ends, you have a set amount of time specified by your admin to wrap up your work before you move on to the next customer. The After Conversation Work (ACW) component on a call or messaging record shows a countdown to help you manage your time.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103994e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e68 ">To add custom media:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e68 ">
            <p>Agentforce Contact Center Admin (Salesforce Voice) permission set.</p>
            <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

![After Conversation Work timer with 26 seconds remaining and the option to extend by 30 seconds or end ACW](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_acw.png)

## How It Works

You have a set number of seconds to complete wrap-up tasks before you’re available for a new conversation. When time is up, your work is considered complete whether you close the record.

## If You’re Done Early

If you finish your wrap-up work before an ACW period runs out, click **All Done** or close the record tab in the console to show that you’re ready to help the next customer. Making an outbound call or changing your status during the ACW period also ends the countdown and closes the agent work. If you log out of Salesforce during an ACW period without marking it done, the ACW period continues for a little over a minute.

## Extend Wrap-Up Time

If you need more time to finish your wrap-up work, click **Extend**. Your admin sets the extension time and how many extensions you can make on your work. An extension pauses the ACW timer to prevent you from being put back into available status before completing after conversation work.

## If a Call is Transferred

When a call is transferred from one rep to another, each rep’s ACW period begins the moment they exit the call. This behavior applies to when you complete both warm and cold transfers.

## If an Inbound or Outbound Call is Canceled

When a caller cancels an inbound call that hasn’t been connected to a rep or you cancel an outbound call, you don’t enter the After Conversation Work flow. Although the Voice Call tab can still be open and lower your rep capacity, the ACW component doesn’t appear.

## Don’t see the ACW component, Extend button, or timer on a call or messaging record?

If you don’t see the ACW component or Extend button on a call or messaging record, your admin likely hasn’t set up the features. In this case, there’s no wrap-up work time limit or extend wrap-up work option. Keep the call record open in the console until you complete your work for the call. Then close the record so you’re available for another customer.

If you don’t see the timer, your org might have Omni-Channel Fallback Mode enabled. In this mode, ACW isn’t supported. To free up your capacity after a call or messaging session completes, click **All Done**.