---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b3587da9cfa9d1841630cd5d0c0c2d5679c27c4ccb54178a8cdb8e03be7e220
title: Create a Facebook Messenger Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/livemessage_setup_facebook_messenger_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.livemessage_setup_facebook_messenger_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74d16a9199bfda203b73e7d87ad928712bdbe3baed334b5dfbd7b84a36c19361
description: Let customers get help from your business using Facebook Messenger. Customers send messages to your Facebook page, and service reps reply from the Service Console. To control how incoming messages are routed, link an Omni-Channel flow or routing configuration to your Facebook Messenger channel.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Facebook Messenger Channel

Let customers get help from your business using Facebook Messenger. Customers send messages to your Facebook page, and service reps reply from the Service Console. To control how incoming messages are routed, link an Omni-Channel flow or routing configuration to your Facebook Messenger channel.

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
              <a name="livemessage_setup_facebook_messenger_channels__d1097e616"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="livemessage_setup_facebook_messenger_channels__d1097e616" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157201e96">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">To set up Messaging:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">To view Facebook Messenger channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">To create Facebook Messenger channels</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">
              <p>System Administrator AND Configure Messaging</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Configure Messaging AND
                Customize Application AND Manage Auth. Providers AND View Setup and Configuration
                AND Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">To authorize Facebook:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157201e96 ">Customize Application AND Manage Auth. Providers</td>

          </tr>
        </tbody>
      </table>

Before you start, you need a Facebook account, Facebook username and password, and a Facebook page. Use this information to authenticate, or log in, to Facebook so that you can select the Facebook pages to use with Messaging. You must be the administrator of the Facebook page to add the page to Messaging.

Create a Facebook messaging channel in Messaging Settings. For faster setup, create a LINE messaging channel using the [service\_de\_headless\_channel\_configure](https://github.com/forcedotcom/sf-skills/tree/main/skills) skill in Claude.

1. From Setup in Lightning Experience, enter Messaging in the Quick Find box, and select **Messaging Settings**.
2. In the Channels section, click **New Channel** | **Start** | **Facebook Messenger** to create an enhanced channel.
3. Follow the prompts to log into Facebook and select a Facebook page to use with Messaging. You can select only one Facebook page at a time.
    
    ![Let's make a connection screen with a button saying Authenticate Facebook](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/fb_auth.png)
4. After completing authentication, click **Next**.
5. In the Chat Acknowledgment field, enter a message that’s sent in response to a customer’s initial message. For example, thank the customer and let them know you’re reviewing their message.
6. Click **Next**.
7. Choose how to route incoming messages to service reps.
    1. To set up a basic routing solution from scratch, select **Create a new queue**. The flow walks you through creating a queue and routing configuration and adjusting service rep messaging workload.
    2. To use an existing queue or an Omni-Channel flow, which supports more complex routing logic and lets you route to bots, select **Set up routing later**.
8. Complete and exit the flow.
9. If you selected **Set up routing later**, finish configuring your routing.
    1. On the Messaging Settings page, find your new channel and click **Edit** in its action menu. Then, go to the Routing section.
    2. To route to an Omni-Channel flow, select the Omni-Flow routing type and select a flow and fallback queue. To route to a queue, select the Omni-Queue routing type and select a queue.
    3. Save your changes.
10. Now that you’ve set up your channel, take advantage of other features to customize the messaging experience for service reps and customers. Set up notifications for your channel, customize your opt-in and opt-out keywords, create custom auto-responses, add an Einstein bot, and more. See [Increase Messaging Productivity](https://help.salesforce.com/s/articleView?id=service.messaging_productivity.htm&release=264.0.0&type=5 "Congratulations, you created a Messaging channel... now what? After creating a channel, take it to the next level with productivity-boosting features such as messaging components, automated messaging, sensitive data rules, and Einstein Bots.").