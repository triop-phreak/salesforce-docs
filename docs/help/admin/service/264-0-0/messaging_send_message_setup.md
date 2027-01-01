---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d85118971f413a9569cfbe30bc02513b5076bcb8f08a2d84cfb34f0ad7db424
title: Set Up Business-Initiated Messaging for Enhanced Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_send_message_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_send_message_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9f2cccd62b0e4ad6448106fb49d0666eb0afe53d5d1a7d6073b8c5bc3ea3e5d
description: To let service reps start messaging sessions with customers, assign user permissions, add the Send a Message action, and set your channel keywords and responses.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Business-Initiated Messaging for Enhanced Channels

To let service reps start messaging sessions with customers, assign user permissions, add the Send a Message action, and set your channel keywords and responses.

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
              <a name="messaging_send_message_setup__image_zgw_qgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_send_message_setup__image_zgw_qgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS,
              Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat, Standard Facebook Messenger, and Standard SMS channels</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105952e100">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105952e100 ">To create global actions and modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105952e100 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> View Setup </p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Considerations for Business-Initiated Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_send_message_considerations.htm&release=264.0.0&type=5)**  
    Several rules determine whether and how service reps can start a messaging session with a lead or customer from Salesforce. These rules protect customers from unwanted messages.

## Step 1: Assign User Permissions

Assign messaging user permissions to service reps.

1. To send an introductory SMS message to customers who don’t yet have an SMS messaging user record, reps need this user permission: Send Initial SMS Message to Individual.
2. To start messaging sessions with customers, reps need these user permissions: Initiate Messaging Sessions, Messaging Agent.

## Step 2: Add the Send a Message Action

Make the Send a Message action available to reps. While the Send a Message button is automatically available when messaging from the Omni widget in the Salesforce Mobile App, you must add the Send a Message action to the desktop UI. You can add it to the global action menu, to certain record detail pages, and to the activity timeline. Choose the location or locations that best fit your outreach processes.

1. Add the Send a Message action to the global action layout. This lets reps send a message from any Salesforce page.
    1. From Setup, enter Publisher Layouts in the Quick Find box, then select **Publisher Layouts**.
    2. Drag the Send a Message action to the Mobile and Lightning Actions section of the palette. This action is available only if you have an active enhanced Messaging or Messaging for In-App channel.
    3. Save your changes.
2. Optionally, add the Send a Message quick action to your lead, contact, person account, or messaging user record page layouts. This lets reps send a message from these types of records.
3. Optionally, add the Send a Message quick action to the [activity timeline](https://help.salesforce.com/s/articleView?id=sales.activity_timeline_parent.htm&type=5&language=en_US). This lets reps click the timeline action to send a message.

## Step 3: Set Keywords and Responses

Because business-initiated messaging relies on a functioning opt-in and opt-out process, customize the consent keywords and responses for any channels where you’ll use it.

1. From Setup, enter Messaging in the Quick Find box, then select **Messaging Settings**.
2. Click the name of a channel where you want service reps to be able to initiate messaging sessions.
3. In the Messaging Consent Settings section, click the action menu for a language and select **Edit Language**.
4. Verify that the Opt-Out Keywords field contains at least one keyword.
5. Customize your Help Keywords and Help Response. In SMS channels, the Help Response is appended to the first message to the customer.
    
    ![Add or edit language window with one help keyword and response and six opt-out keywords](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_consent_keywords.png)
6. Optionally, add more languages and set keywords and responses for them.
7. Save your changes.

Reps with permission can then [use the Send a Message action](https://help.salesforce.com/s/articleView?id=service.messaging_agent_initiated_outbound_0.htm&release=264.0.0&type=5 "To start a messaging session with a customer in an enhanced Messaging channel or Enhanced In-App Chat, use the Send a Message action.") to start conversations with customers.