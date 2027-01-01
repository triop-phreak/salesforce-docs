---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b207ea1be621f8d41038c645b20ccfdd3d55da038ed4f7c1c21ddfdb2da2eb6d
title: "Quick Start: Set Up RCS"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_rcs_quick_start_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_rcs_quick_start_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8895bd3bc490802b3eefc5bea7346f2e9eb6685b0c0c2a6ae6e5e594e79cdc01
description: Get started with Rich Communication Services (RCS) for Marketing Cloud Next. This guide walks you through setting up an RCS channel and sending your first RCS message. It outlines the essential implementation steps so your team can get up and running quickly.
products:
  - Marketing
release: "264"
---
# Quick Start: Set Up RCS

Get started with Rich Communication Services (RCS) for Marketing Cloud Next. This guide walks you through setting up an RCS channel and sending your first RCS message. It outlines the essential implementation steps so your team can get up and running quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d42348e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42348e65 ">To manage settings in Salesforce Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42348e65 ">
              <p>System Administrator profile </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42348e65 ">To import data and create campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42348e65 ">
              <p>Marketing Cloud Manager permission set </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> View Flows and Create and Edit Flows
                user permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

Included in this guide:

- Prepare for RCS Setup
- Install RCS Data Kits
- Register RCS Sender Agent
- Send a Test Message
- Launch RCS Agent
- Configure Messaging Capabilities and Consent Settings
- Set Up Reporting and Monitor Analytics

## Prepare for RCS Setup

Before you begin setup, make sure that you have these requirements.

- Active RCS message-credit entitlement.
- Confirm that your target market is in one of the [supported RCS countries](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_countries.htm&language=en_US&type=5).
- Prepare phone numbers formatted in E.164 standard. For example, +14155551234.
- Gather opt-in consent documentation and records for your target contacts.
- Prepare your brand logo, banner image, brand description, support email, website URL, support phone number, and published links for your Privacy Policy and Terms of Service.
- Host a sender launch video and launch screenshots demonstrating full user opt-in, opt-out, and HELP flows on publicly accessible URLs.

See [Prepare for RCS Agent Setup](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_setup_prerequisites.htm&type=5&language=en_US).

## Install RCS Data Kits

Install the required data kits to turn on Marketing Cloud Next and Data Cloud to handle RCS messaging events.

1. From Setup, in the Quick Find box, enter RCS, and then select **RCS Sender Agents**.
2. Install all required **RCS Data Kits**.
    
    ![Screenshot for installing the RCS Data Kits.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_install_data_kits.png)
3. On the **Data Streams** tab in Data Cloud, verify that the deployed data streams show an Active status.

## Register RCS Sender Agent

Set up your brand profile and register your RCS Sender Agent.

This process includes external review and provisioning from your RCS aggregator, Google RBM, and mobile carriers, and can take several business days. We recommend that you submit your registration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important RCS agent approval usually takes several business days. Launching the agent requires external review and provisioning by your RCS aggregator, Google RBM, and mobile carriers, which usually takes several business days. Submit your registration well before your target launch date.

1. From Setup, in the Quick Find box, find and enter RCS, and then select **RCS Sender Agents**.
2. Click **New RCS Agent**.
3. Select your country and traffic origin. See [Supported Countries and Compliance](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_countries.htm&type=5&language=en_US).
4. Select **Add a new RCS agent**, and click **Next**.
5. Select your [Billing Category and Agent Use-Case](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_setup_prerequisites.htm&type=5&language=en_US).
6. Update your brand details.
    
    1. Enter the brand name displayed to recipients when they interact with your agent.
    2. Select the hosting region closest to your operations or end users. For example, North America, Europe, or Asia Pacific.
    3. Enter your primary phone number in E.164 format, support email address, website URL, and their display labels. For example, Contact us at, Email us, and so on.
    4. Provide valid, published URLs for your Privacy Policy and Terms of Service.
    5. Enter a brief tagline or description of your brand.
    
    ![Screenshot for entering RCS brand details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_brand_details.png)
7. Upload your logo and banner following the specified dimensions.
8. Click **Submit**.

The agent status updates to Requested Creation while awaiting provisioning.

See [Set Up RCS Agent](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&type=5&language=en_US).

### Send a Test Message

After the agent status updates to Ready for Testing, test the RCS agent before submitting the agent for carrier approval.

1. On your RCS agent details page, select the **Testing** tab.
2. Click **Add Test Number**, and enter an RCS-compatible mobile number in E.164 format.
3. Accept the test invitation from RBM testing on the recipient device.
4. When the status updates to Approved, click **Send Test Message**.
    
    ![Screenshot for sending a test message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_send_test.png)
5. Select the test number and message type, and click **Send**.

### Launch RCS Agent

After sending a test message, launch your RCS agent in the country where you plan to send messages.

1. After testing the number, click **Launch Agent**.
2. Complete the RCS agent launch details.
    
    1. Enter the opt-in and opt-out details. Describe how users give and revoke consent, and list supported keywords. For example, START, STOP, UNSUBSCRIBE.
    2. Enter the automated opt-out response message sent when a user opts out.
    3. Enter a description of your campaign use cases and exact message examples, including any URLs.
    4. Enter the expected monthly message volume.
    5. Enter publicly accessible URLs for your sender launch video and sender launch screenshots.
    
    ![Screenshot for completing the RCS agent launch details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_launch_agent.png)
3. Click **Submit**. Monitor carrier approvals on the **Carrier Status** tab. When all regional carriers approve the request, the agent's status changes to Launched state.

See [Set Up RCS Agent](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&type=5&language=en_US).

## Configure Messaging Capabilities and Consent Settings

Turn on additional RCS messaging capabilities after launching the RCS agent, and set up the consent responses recipients receive for HELP and opt-out keywords.

1. In Setup, in the Quick Find box, enter RCS, and then select **RCS Sender Agents**.
2. Select the RCS agent for which you want to turn on additional capabilities.
3. To send and receive messages through a flow, activate the **Send and Receive Messages via Flow** capability.
4. To turn on two-way messaging, activate the **RCS Agent Conversational Support** capability. See [Set Up Conversational Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_activate_conversational_messaging.htm&type=5&language=en_US).
5. To configure keyword responses, go to the **Consent** tab in **Consent Settings**.
    1. Enter the response text for HELP requests.
    2. Enter default responses for opt-out keywords (STOP, CANCEL, QUIT, UNSUBSCRIBE).
6. Click **Save**.

## Set Up Reporting

Track delivery, engagement metrics, and cross-channel performance.

1. From Setup, in the Quick Find box, enter Marketing, and then select **Marketing Performance**.
2. Click **Install**.
3. Assign the Tableau Next Included App Business User permission set to users who require access.
4. From Setup, in the Quick Find box, enter Reporting, and select **Reporting and Optimization**. Install the Marketing Engagement Analytics and Flow Reports Analytics Package.
5. In the Marketing app, click the **Marketing Performance Intelligence** tab to view real-time metrics, including sent messages, delivery receipts, read receipts, and button interactions.

See [Setup Reporting](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_reporting.htm&language=en_US&type=5), [Setup Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&type=5&language=en_US), [RCS Metrics](https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting_formula_reference.htm&type=5&language=en_US).