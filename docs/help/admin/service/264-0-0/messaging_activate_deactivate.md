---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4580bed1bb6314009e0c10703ea7f691d9804e3b3576031673e19fc509385f3b
title: Activating and Deactivating Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_activate_deactivate.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_activate_deactivate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e473312cc30a11440b839224b18372721e3014dd71aed0c54ca7e27c239de4fe
description: Several types of enhanced Messaging channels in Service Cloud include the option to activate, deactivate, or refresh the channel. These options give you more control over when a channel goes live. Review tips for activating a channel, deactivating a channel, and refreshing a channel’s connection to an external messaging app such as WhatsApp.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Activating and Deactivating Messaging Channels

Several types of enhanced Messaging channels in Service Cloud include the option to activate, deactivate, or refresh the channel. These options give you more control over when a channel goes live. Review tips for activating a channel, deactivating a channel, and refreshing a channel’s connection to an external messaging app such as WhatsApp.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="messaging_activate_deactivate__d583e2563"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_activate_deactivate__d583e2563" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced SMS, Enhanced Facebook Messenger, Enhanced Apple
            Messages for Business, and Enhanced LINE channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced SMS, Enhanced Web Chat v1, Enhanced Web Chat v2,
            and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

## Activating a Channel

After you create and customize a channel, select **Activate Channel** on the channel record home page to start the flow of messaging traffic into Salesforce. We’ll ask you to verify that you completed the tasks on the [activation checklist](https://help.salesforce.com/s/articleView?id=service.messaging_wa_channel_activation.htm&release=264.0.0&type=5 "After you create or upgrade to an enhanced Facebook Messenger, Apple Messages for Business, WhatsApp, or LINE channel, you can’t yet message with customers in the channel. Run through this checklist to verify that your channel is ready for business. Then, activate the channel to start helping customers in your channel.") before activating.

If your channel is an enhanced WhatsApp channel, try to activate it within 14 days of creating it. If more time has passed, you must reverify your number with WhatsApp in one of two ways:

- Log into Meta Business Manager, go to your number settings, and reverify it.
- Repeat the New Channel setup flow on the Messaging Settings page using the same phone number.

## Deactivating a Channel

To pause messaging traffic in an enhanced Messaging channel, select **Deactivate Channel** on the channel record home page. Deactivating stops the flow of messages to and from Salesforce in the channel, including auto-responses. However, customers can still send you messages.

You can reactivate a channel at any time, but keep these items in mind:

- When a LINE, WhatsApp, or Apple Messages for Business channel is deactivated, there’s no way for you to view and respond to messages sent to your messaging account.
- When a Facebook Messenger channel is deactivated, you can go to the Facebook Messenger admin dashboard to view and respond to messages sent to your messaging account.
- If you’re deactivating your channel as a temporary measure, we recommend reactivating within 48 hours to avoid missing customer messages. Here’s why: 48 hours after deactivation, all open messaging sessions in your channel will be ended. Open sessions include those in which a customer sent you a message while the channel was deactivated. If you reactivate the channel later, those sessions are available in Salesforce, but they aren’t routed to your support team because their status is Ended. By reactivating before 48 hours have passed, you ensure that those new messages are routed to your support team.

## Refreshing a Channel's Connection

Sometimes, a connection to an external messaging app gets interrupted or stuck in a pending state. Refreshing restores the connection so your team can continue helping customers. It doesn’t affect open messaging sessions. Depending on the channel type, we may ask you to reenter some channel details.

Certain channel actions are limited in enhanced WhatsApp channels:

- Don’t refresh an enhanced WhatsApp channel’s connection more than 10 times in 72 hours.
- Don’t activate and deactivate an enhanced WhatsApp channel more than 5 times in 72 hours. Refreshing a sandbox deactivates any active channels in the sandbox.

## Checking a Channel's Status

To see whether a channel is active, go to the Messaging Settings page in Setup. Find your channel in the list and look at the Active column. If the checkbox is selected, the channel is active.