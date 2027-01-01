---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f0b6459b217204f3ef2c4081c377cfc6fb1d9bb018ff2ad2316645f9c82f006
title: "Quick Start: Send an RCS Campaign"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_rcs_quick_start_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_rcs_quick_start_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4e74ae1bc0f697875d5d9d7a04ecbb5ac01316b1be7da707839d36d644de8c
description: This guide covers the basic steps to send a Rich Communication Services (RCS) message to opted-in leads and contacts with Marketing Cloud Next.
products:
  - Marketing
release: "264"
---
# Quick Start: Send an RCS Campaign

This guide covers the basic steps to send a Rich Communication Services (RCS) message to opted-in leads and contacts with Marketing Cloud Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28907e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28907e46 ">To manage settings in Salesforce Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28907e46 ">
              <p>System Administrator profile </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28907e46 ">To import data and create campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28907e46 ">
              <p>Marketing Cloud Manager permission set </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> View Flows and Create and Edit Flows
                user permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

Included in this guide:

- Create a Communication Subscription
- Import Consent Data
- Create RCS Content
- Create an RCS Campaign
- Build and Send the Flow

## Create a Communication Subscription

Before sending promotional RCS messages, create and link your agent to an RCS communication subscription.

1. Go to **Subscriptions** or click **Go to Subscriptions and Preference Pages** from the RCS Agent details page.
2. Click **New Subscription**.
    
    ![New Subscription button on the Subscriptions page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_new_subscription.png)
3. Select your business unit, enter a subscription name, set channel to **RCS**, and select your launched RCS Agent.
4. Click **Save**.

See [Create a Communication Subscription in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&language=en_US&type=5).

## Import Consent Data

Separately, import consent data for each phone number to update their consent status. A consent import updates consent information for phone numbers related to an existing lead or contact. It doesn't create new leads or contacts.

1. From the Consent page, select **Consent Imports**, and then click **Import**.
    
    ![Consent Imports tab with the Import button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_consent_import.png)
2. Select your business unit, set channel to **RCS**, select your RCS Agent, and select your **Subscription**.
3. For consent status, select **Opt In**, and then click **Next**.
4. Upload your CSV file, and click **Next**. Make sure the CSV contains:
    
    - A Phone column in E.164 format. For example, +14155551234
    - A Consent Date column in a supported DateTime format. For example, YYYY-MM-DD or MM/DD/YYYY
5. Review the mapped fields, and then click **Import**.

See [Import Consent Data in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&language=en_US&type=5), [Understanding Consent Concepts](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&language=en_US&type=5).

## Create RCS Content in Marketing Cloud Next

Create the rich content assets to use in your flows and campaigns.

1. From your CMS workspace, click **Add**, and then select **Content**.
2. In the Create CMS content window, select **RCS Message**, and then click **Create**.
3. Select an RCS message layout.
    
    - **Text with Suggested Replies/Actions:** Best for simple text paired with tap responses or quick actions (open URL, dial number, share location).
    - **Rich Card:** Best for a single offer featuring media (image/video), title, description, and call-to-action buttons.
    - **Carousel:** Best for showcasing multiple items or offers that use a multi-card swappable layout.
    
    ![RCS message layout options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_rcs_qs_content_layouts.png)
4. Enter your message copy, attach media assets, configure action buttons, and click **Save**.

See [Create RCS Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_rcs_create.htm&type=5&language=en_US).

## Create an RCS Campaign

To send RCS messages to your audience, create an RCS Campaign. Each campaign uses a flow as its automation engine: you create the campaign, add your content, and then build and activate the flow that delivers the message.

1. From the **Campaigns** tab, click **New**.
2. Enter your campaign details:
    
    - **Campaign Name:** Enter a descriptive campaign name.
    - **Description:** (Optional) Add a description.
3. For campaign type, select **RCS**.
4. Click **Create**.

The campaign record summarizes your flow and includes links to configure content, the recipient segment, and the send time.

### Add Your Content to the Campaign

Link the approved RCS message template directly to your campaign record so it’s ready for delivery.

1. On the campaign record, in the **Content** section, click **Select Content**.
2. Select the RCS message that you created.
3. Click **Add**.

### Build and Send the Flow

Create an automated flow to define your target audience, configure the RCS delivery settings, and launch the campaign.

1. From the **Flows** tab, click **New Flow**.
2. Select your flow trigger type (for example, **Audience Flow**, **Event-Triggered Flow**, or **Autolaunched Flow**).
3. Configure your audience or entry criteria.
4. Add the **Send RCS Message** element to the canvas.
5. In the element configuration details:
    
    - **RCS Agent:** select your agent.
    - **Communication Subscription:** select your subscription.
    - **RCS Message:** select the content that you added to the campaign.
6. Save, test, and activate the flow.

See [Send a Message with a Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_send_message.htm&type=5&language=en_US), [Send RCS Message Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_rcs_message.htm&type=5&language=en_US).