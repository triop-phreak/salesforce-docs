---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce11bd22d05d28a62c58d8bb2adb238b9a07e132e4387b8954d8038e76444485
title: Set Up RCS Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_rcs_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_rcs_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c09ee202651ea6177dff8f625ccf3321030a30ee98bc1f90784f4bb7d95885b1
description: Add Rich Communication Services (RCS) as a messaging channel so your support team can handle customer conversations in the customer's native messaging app. RCS conversations support interactive suggestion buttons, images, and file sharing without requiring a third-party app download.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up RCS Messaging

Add Rich Communication Services (RCS) as a messaging channel so your support team can handle customer conversations in the customer's native messaging app. RCS conversations support interactive suggestion buttons, images, and file sharing without requiring a third-party app download.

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
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">RCS channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn't apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Standard and Enhanced SMS, Enhanced Apple
            Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

Rich Communication Services (RCS) is a messaging channel that lets your customers reach your support team directly from their device's native messaging app — no third-party app download required. Customers can send text, images, files, and interact with suggestion buttons, giving them a richer experience than traditional SMS.

RCS setup is managed through [Unified Messaging in Setup](https://help.salesforce.com/s/articleView?id=mktg.um_setup.htm&type=5&language=en_US). After setup, inbound RCS conversations appear in the Service Console alongside your other messaging channels, and can be routed to service reps or Agentforce agents using Omni-Channel.

## What You Need

- Enterprise, Unlimited, or Developer Edition with the Agentforce Contact Center Digital add-on
- RCS add-on
- Omni-Channel enabled
- Messaging enabled

For full prerequisite details, see [Prerequisites for RCS Service Channel Setup](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_service_prerequisites.htm&type=5&language=en_US).

## Set Up Your RCS Channel

Complete the following steps in Unified Messaging Setup to configure RCS as a service channel.

1. Review prerequisites and select your hosting region, country, and billing category. See [Prerequisites for RCS Setup](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_setup_prerequisites.htm&type=5&language=en_US).
2. Create and verify your RCS agent (brand identity). See [Set Up RCS Agent](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&type=5&language=en_US).
3. Activate conversational messaging and configure routing. See [Activate RCS Agent Conversational Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_activate_conversational_messaging.htm&type=5&language=en_US).
4. Create Guided Actions messaging components for RCS. See [Create Messaging Components for RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions.htm&type=5&language=en_US).
5. Verify that inbound RCS messages appear correctly in the Service Console. See [Verify the RCS Support Rep Experience](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_verify_rep_experience.htm&type=5&language=en_US).

For supported countries, see [RCS Supported Countries](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_countries.htm&type=5&language=en_US).

For billing and message types, see [RCS Billing and Message Types](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_billing_message_types.htm&type=5&language=en_US).

## Considerations and Limits

Before you get started, review [RCS Considerations and Limits](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_considerations_limits.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If your org also has Marketing Cloud Advanced or Marketing Cloud Growth, you can activate both marketing flows and conversational support on the same RCS channel. For the full setup overview including marketing use cases, see [Set Up RCS as a Service Channel](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_overview.htm&type=5&language=en_US).