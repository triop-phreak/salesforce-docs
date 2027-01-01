---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23ae663dbb3d56ce168552f5af55d1cb722ebcf055b7b9a009177dee807b4685
title: Set Up Abandoned Chat Timeouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_enable_abandoned_chat_timeouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_enable_abandoned_chat_timeouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b3063e595998d8b11f72a5025222fadfea03c77c8b44d1d9c0341abead3f0b1
description: Configure a timeout that moves abandoned messaging sessions to an inactive state when customers leave a conversation by closing their browser or tab, navigating away from the page, or losing their connection.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Abandoned Chat Timeouts

Configure a timeout that moves abandoned messaging sessions to an inactive state when customers leave a conversation by closing their browser or tab, navigating away from the page, or losing their connection.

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
              <a name="miaw_enable_abandoned_chat_timeouts__image_awc_qgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="miaw_enable_abandoned_chat_timeouts__image_awc_qgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Standard and Enhanced Facebook Messenger, Standard and Enhanced
              SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42627e97">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42627e97 ">To set up this feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42627e97 ">
              <p>Customize Application</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Modify Metadata Through Metadata API
                Functions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42627e97 ">To modify permission sets and profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42627e97 ">
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

**Considerations and Limitations**

- This feature applies only to conversations with service reps. Sessions that include bots or Automated Service Agents (ASAs) aren’t moved to an inactive state while those participants are present.
- Because this feature is event-based, the timeout typically takes an additional 1 to 2 minutes to process. For example, if the timeout is set to 10 minutes, the session can become inactive between 10 and 12 minutes after inactivity.
- When a customer abandons a chat that's already accepted by a service rep, the session becomes inactive after the timeout. The chat transcript becomes read-only, and the service rep can't send messages. A system message indicates that the session is inactive.
- On mobile web and Mobile SDK clients, if a customer locks their device or moves the app or browser to the background, the app disconnects from the server. The system considers the chat abandoned, which triggers the timeout period and makes the session inactive when the timer ends.

**Turn On Abandoned Chats**

1. From Setup, in the Quick Find box, enter Messaging Settings, and then select **Messaging Settings**.
2. To edit the channel you want to work with, click the arrow next to the channel name, and then select **Edit**.
3. On the Enhanced Chat settings page, in the Abandoned Chats section, select **Automatically remove abandoned chats**.
4. For Minutes to Timeout, enter between 2 and 30 minutes to wait before changing the session to an inactive state.
5. Save your changes.
6. In Embedded Service Deployment Settings, click **Publish** to apply the changes.