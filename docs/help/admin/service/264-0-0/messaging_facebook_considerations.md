---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e931f0c366881c44746c34c7bb22aa538211703da59cb06c600765e71d1de24e
title: Considerations for Facebook Messenger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_facebook_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_facebook_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ae4519ac85e38f4e59ee8b87712e5dbfcf478dd87d6eb00e4e3a38888aed479
description: Review these considerations before creating a Facebook Messenger channel in Service Cloud.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Facebook Messenger

Review these considerations before creating a Facebook Messenger channel in Service Cloud.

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
            <a name="messaging_facebook_considerations__d1267e616"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_facebook_considerations__d1267e616" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Facebook Messenger channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring
            Your Own Channel</td>

        </tr>
      </tbody>
    </table>

## General Considerations

- Third-party bots are supported with Facebook Messenger. To learn more, see [Deploy Your Bot to Your Channels](https://help.salesforce.com/articleView?id=bots_service_deploy_to_channels.htm&type=5&language=en_US).
- A rep has up to 7 days to respond to an end user’s message. Businesses are encouraged to respond within 24 hours.
- The `RESPONSE` category type isn’t supported for a Notification component for Enhanced Facebook. If you use it, the message isn’t sent.
- Conversations don’t end after a customer sends a stop keyword. Manually end conversations with the **End Chat** button.
- The following limitations exist related to Facebook Messenger’s automated response features:
    - If a customer starts a conversation with your business by clicking an FAQ in the Facebook Messenger menu, a messaging session isn’t created in Salesforce. The customer must manually enter and send a message for the session to be created and routed, but the FAQ and automated response aren’t visible to service reps.
- If a service rep opens the messaging session in multiple console tabs (for example, opening it directly and then opening it through the Messaging End User record), several known issues occur:
    - Normally, after a service rep transfers a messaging session, their AgentWork record closes and a new AgentWork record is opened for the receiving service rep. In a two-tab scenario, the AgentWork record for the service rep who transferred the session remains open in the second tab. As a result, that service rep’s stats aren’t accurate.
    - The messaging inactivity timer fails for this messaging session.
- If you turned on Messaging, and then later enabled enhanced domains, you must refresh Messaging to continue receiving messages in enhanced channels. To do this, toggle Messaging off and on again on the Messaging Settings page in Setup. Your settings and channels are preserved.
- When a service rep sends a file attachment to an end user through an enhanced Facebook Messenger channel, the original filename isn't preserved. Facebook Messenger displays a system-generated filename instead. A changed filename doesn't indicate a delivery failure. The file is still delivered successfully. Salesforce derives the file extension from the attachment's MIME type, so supported file types retain a usable format.

## High-Volume Messages

Facebook imposes a per-day rate limit of 200 times the number of people the business can message using Facebook Messenger. Facebook also has a maximum send rate of 250 requests per second.

When a Facebook page experiences a high volume of messages over a short period or is sending or receiving messages with many threads concurrently, Facebook may automatically change the page to a high-MPS (messages per second) page.

Pages that receive more than 40 MPS convert automatically to high-MPS pages and drop access to Facebook’s Page Inbox tool feature. To manually enable the Page Inbox tool, page administrators can select **Retain Access to Page Inbox** in the Facebook Page settings.

To avoid conversion to a high-MPS page:

- Send your messages that aren’t time sensitive consistently throughout the day
- Don’t send large volumes of messages at the same time

See [Pages with High Volume Messages](https://developers.facebook.com/docs/messenger-platform/send-messages/high-mps) in the Facebook developer documentation for more details.

#### See Also

- [What’s Messaging?](https://help.salesforce.com/s/articleView?id=service.messaging_introduction.htm&release=264.0.0&type=5 "Seventy-five percent of adults want to communicate with brands the same way they do friends and family—through messaging. Messaging in Service Cloud provides a rich, efficient conversation experience for customers, service reps, and supervisors.")
- [Messaging Limits and Considerations](https://help.salesforce.com/s/articleView?id=service.livemessage_limitations.htm&release=264.0.0&type=5 "Before you get started with Messaging, review key limits and considerations.")
- [Test Your Facebook Messenger Channel](https://help.salesforce.com/s/articleView?id=service.livemessage_test_channels.htm&release=264.0.0&type=5 "Test your Facebook Messenger channel to ensure that it’s working the way you expect. Using a sandbox is optional, but a good idea.")