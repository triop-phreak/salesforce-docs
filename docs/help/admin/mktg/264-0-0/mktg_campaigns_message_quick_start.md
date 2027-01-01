---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d70681b01f1f4dd7fea9f1a477ba9eb5598981d39aa31409231c6468c5b88d8b
title: "Quick Start: Send an Email Campaign"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_message_quick_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_message_quick_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe45d9f2f23590f000fa10f79ceebd0ac138286ac3b07bddb81a95fa5241786
description: This guide covers the basic steps to send a promotional email to opted-in leads and contacts with Marketing Cloud Next. It outlines the simplest path, so that you can get a feel for using the tools. For more details, features, and customization options, visit Salesforce Help.
products:
  - Marketing
release: "264"
---
# Quick Start: Send an Email Campaign

This guide covers the basic steps to send a promotional email to opted-in leads and contacts with Marketing Cloud Next. It outlines the simplest path, so that you can get a feel for using the tools. For more details, features, and customization options, visit Salesforce Help.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48880e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48880e74 ">To import leads, contacts, and consent data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48880e74 ">
              <p>Marketing Cloud Admin</p>
              <p>OR </p>
              <p style="margin-bottom:0;">Marketing Cloud Manager permission set </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48880e74 ">To create and manage a campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48880e74 ">
              <p>Marketing Cloud Admin</p>
              <p>OR </p>
              <p style="margin-bottom:0;">Marketing Cloud Manager permission set </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48880e74 ">To edit and share reports and dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48880e74 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">Analytics user permissions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that your Marketing Cloud Admin has completed the required setup steps to send emails. See [Quick Start: Set Up Email Sending](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_email_quick_start.htm&type=5&language=en_US).

Included in this guide:

- Import Leads and Contacts
- Import Consent Data
- Create an Email Campaign
- Add a Segment to a Campaign
- Customize the Default Email
- Preview and Test Your Email
- Publish Your Email
- Send or Schedule Your Email
- Review Email Performance

## Import Leads and Contacts

To get started, add the leads and contacts you want to market to. If you already have all your leads and contacts in Salesforce, skip this step.

1. From the Leads or Contacts tabs, click **Import**.
2. Follow the steps to upload a CSV file. If you don’t have a CSV file yet, download the sample file from the import window and add your data.
    
    ![The import screen for contacts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_contact_import.png)

After an import is complete, we send a notification email to the user who imported the file.

## Import Consent Data

Next, import consent data for lead and contact email addresses to update their consent status in Salesforce. You can send promotional messages only to people who opted in to receive emails from you.

A consent import updates consent information for email addresses, also known as contact points, that are related to an existing lead or contact. It can’t create new leads or contacts or update other fields.

1. From the Consent page, select **Consent Imports**, and then click **Import**.
2. For the Channel, select **Email**. For the Communication Subscription, select **Marketing**.
3. For the consent status, select **Opt In**, and then click **Next**.
    
    ![The consent import screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_consent_import.png)
4. Upload your CSV file, and then click **Next**. If you don’t have a consent CSV file yet, download the sample CSV file and add your data. Follow these guidelines for formatting consent import files:
    - Include an Email column and a Consent Date column.
    - Each email must be a valid and complete email address. For example, lyn@ursalsolar.com. Emails can't include special characters.
    - Each consent date must be in a supported DateTime format, such as MM/DD/YYYY or yyyy-MM-dd. For more on formatting consent import files, see [Formatting Marketing Consent Import Files](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_format.htm&type=5&language=en_US).
5. On the preview step, review the sample fields from your file and then click **Import**.
6. To import a list of opted out leads and contacts, repeat these steps and select **Opt Out** in Step 3.

After an import is complete, we send a notification email to the user who imported the file. It can still take some additional time to sync updated consent statuses to Data 360.

## Create an Email Campaign

To send an email in Marketing Cloud Next, start with an email campaign. All you need to do is edit the draft email and make a few other selections.

Each campaign starts with an underlying flow, which you can think of as the automation engine for your campaign assets. The campaign flow is responsible for actually sending your email to your audience segment.

1. From the Campaigns tab, create a campaign and fill in your campaign details.
2. Select the **Single Email** campaign option.
    
    ![The campaign selection screen showing the Single Email option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaigns_single_email.png)

The campaign record summarizes your flow and contains links to create content and configure related details, such as the recipient segment and send time.

## Add a Segment to a Campaign

To create a recipient list, you use Data 360 segments. The easiest way to create a segment is by working from the campaign record and using quick filters.

1. From the campaign record, click **Select Segment**, and then select **Use Quick Filters**.
2. Select one or more filters.
    
    ![The segment creation window with two filters selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_segment_create.png)
3. If you’re using multiple filters, select filtering logic for your segment, and then click **Create**.
    
    AND returns results that match all of the filters together. OR returns results that match any of the filters.
4. From the campaign record, click **Publish**. A segment must be published for people to receive your messages.
5. Allow some time for the segment to publish and then refresh the page.
6. After the segment is published, click **Preview** to review a sample of the people in your segment.
    
    ![The segment preview window with sample recipients](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_segment_preview.png)

## Customize the Default Email

Fill in your sender details and edit the default email.

1. From the campaign record, configure the message details.
    1. Scroll to the email section, and then click **Configure**.
    2. Select a sender email address.
    3. For the communication subscription, select **Marketing**.
    4. Save your work.
2. Customize the email content.
    
    1. From the email section, click **Edit**.
    2. In the editor canvas, enter a subject line and preheader for recipients.
        
        ![The preheader for an email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_email_preheader.png)
    3. Replace the default text and images with your own content, and add or move components to create the layout that you want.
        
        ![The default email content.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_email_default.png)
    4. Remove the example text in the footer and verify that it includes these compliance details:
    
    - The physical address merge field: {!$organization.Address}
    - A way for recipients to unsubscribe. The unsubscribe link and Preference Manager link are included by default.

## Preview and Test Your Email

From the editor canvas, preview and test your email content. You can preview the email as a sample recipient and send test emails to different inboxes that you have access to.

1. From the editor canvas for the email, click **Preview**, and then select a segment and sample recipient. Verify that merge fields and content appear as expected.
    
    ![The Preview screen for an email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_email_preview.png)
2. To send a test email, open the **Test** tab. Enter up to five email addresses that you can access, separated by a comma, and then click **Send Test**. Check the inboxes that you sent tests to and verify that merge fields and content appear as expected.

## Publish Your Email

Before you can activate your campaign flow to send your email, you must publish your email content first.

1. From the editing canvas, click **Publish**.
    
    ![The editing canvas showing the Publish button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_email_publish.png)
2. In the confirmation window, click **Next** and then click **Publish Now**.

## Send or Schedule Your Email

When your email content is ready to go, review your campaign and send or schedule your email.

1. Review your campaign and make sure you're ready to send. Check that your segment and email are both published.
2. To schedule your email, click **Schedule**.
    
    ![The Schedule section on the campaign record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaigns_schedule.png)
    
    1. Select the date and time that you want to send your email.
    2. Save your work.
    3. From the campaign record, click **Activate**.
    4. Review the confirmation message. To make sure your segment data is up to date, leave the default setting in the activation window.
    5. When you’re ready, click **Activate**.
        
        ![The Activate button on the campaign record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaigns_activate.png)
3. To send your email immediately, click the ![Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/actions_button.png) in the Schedule section and select **Send Now**.
    
    ![The Send Now option in the Schedule section on the campaign record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_campaigns_send_now.png)
    
    This option activates the campaign flow and queues your email to send.
    
    1. To make sure your segment data is up to date, leave the default setting in the activation window.
    2. When you’re ready, click **Activate**.

## Review Email Performance

Engagement data, such as opens and clicks, is available for sent emails. You can download statistics or share them with other Salesforce users.

1. From the Analytics tab, click **Browse** in the Analytics menu.
2. Find the Email Engagement report or Email Engagement dashboard, and open it.
3. Save the data from your dashboard.
    1. In a dashboard, click the ![Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/actions_button.png) and select **Download**.
    2. In a report, click the ![Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/actions_button.png), and then select **Export**.
4. To share the dashboard, click ![Share icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_share_icon.png), copy the URL, and share with other Salesforce users.
    
    People you share the URL with must have access to view the dashboard.
5. Optionally, create a dashboard based on this data set.
    1. Click the ![Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/actions_button.png), and then select **Save As**.
    2. In the new dashboard, click **Edit** to adjust the available widgets.

## Next Steps

Check out these features and customizations available for marketing.

 
| Enhancement | Description |
| --- | --- |
| Create campaign assets with AI | After an admin enables AI features in your org, you can use AI to help you create segments, draft content, and more. See [Increase Productivity with AI](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_main.htm&type=5&language=en_US). |
| Brand your content | Create a default brand that's applied when you create or edit content. You can set default colors, fonts, brand identity, and tone. See [Brand Your Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_brand.htm&type=5&language=en_US). |
| Personalize your content | Create engaging content tailored to your recipients with personalization merge fields and dynamic content. See [Personalize Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization.htm&type=5&language=en_US). |
| Add channels | Marketing Cloud also supports sending SMS and WhatsApp messages, publishing landing pages, and embedding forms on landing pages or your external site. See [Manage Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content.htm&release=264.0.0&type=5 "Marketing Cloud Next provides the tools you need to create and store a variety of content to support your marketing efforts. The Content tab, powered by Salesforce CMS, is where you can organize your content in workspaces and folders. When you’re ready to create something new, create or clone and then edit a variety of marketing-specific content types in a consistent editing environment."). |
| Explore campaigns and flows | Get to know campaigns, options available for starting points, and how campaigns and flows work together. See [Enhance Your Marketing with Campaigns.](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_main.htm&type=5&language=en_US) |
| Explore channels | Work with your admin to expand your reach with additional marketing channels and content types. See [Types of Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_types_ref.htm&type=5&language=en_US). |