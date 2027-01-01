---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f440ee029e6cce76e9cd11a363c7ea45646bc32d232d2e844f5a00b2da843a66
title: Considerations for Outlook Shared Folders in Outlook Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/app_for_outlook_user_shared_mailbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_user_shared_mailbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4240ef00c6babe90a54f6dfec2fdaf36d3250b5e6154580a18204455146d3b04
description: Sales reps can log emails and events to Salesforce from Outlook shared folders. For example, someone delegates access to their inbox or calendar to a teammate, or a group uses a shared email address such as info@company.com. Review the considerations about how the Outlook integration features work in shared folders.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Outlook Shared Folders in Outlook Integration

Sales reps can log emails and events to Salesforce from Outlook shared folders. For example, someone delegates access to their inbox or calendar to a teammate, or a group uses a shared email address such as info@company.com. Review the considerations about how the Outlook integration features work in shared folders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Only shared folders, which provide delegate access to an inbox or calendar, are supported. Outlook shared mailboxes aren’t supported in Microsoft add-ins.

## Supported Environments

Work with your IT pro to determine if your company and your email account are set up correctly. Shared folder support is available if you meet the following requirements:

- You use Exchange Online (build 15.20.3283.23 or later)
- You use one of the following email clients:
    
    - Microsoft 365 (also called Office 365) subscription version 1910 (build 12130.20272) or later
    - Office 2019 one-time purchase (retail) with a build version 1910 (build 12130.20272) or later
    - Outlook on the web
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Integration features for shared folders aren’t supported in Outlook on Mac.
- You’re a member of the shared folder with full access and that auto-mapping is enabled for your email account.
- Enhanced Email is enabled in Salesforce.

## Outlook Integration Features

Keep these considerations in mind when using the Outlook integration features from a shared folder:

- Logging emails and events from a shared inbox or calendar, uses your Salesforce user. For example, your Salesforce user is Martha Major, and you log an email from info@company.com. The Activity Timeline shows that Martha Major logged the email, not info@company.com.
- Logging contact information files (.vcf) and XML files isn’t supported.
- To use the Log Email on Send feature from the shared folder, add the shared address to your My Acceptable Email Addresses list in Salesforce. Find that list in My Email to Salesforce in your personal settings in Salesforce.
- When you send an email from a shared folder, the available email templates are the templates available to your Salesforce user. If multiple users need access to the same email template from a shared address, make sure that the template is public or shared with those users.

## Outlook Integration with Inbox Features

Inbox features including Availability, Send Later, Email Tracking, and Text Shortcuts, are available to user from a shared folder. However, the features use your primary email address or calendar account, not the shared email address or calendar.

For example, if you’re composing an email from a shared folder’s inbox or calendar or on behalf of someone else:

- When you use insert availability, your calendar appears, not the shared calendar.
- When you schedule an email to send later from a shared folder, the draft is saved in the Drafts folder of your email account. It’s not saved to the Drafts folder in the shared folder. The list of scheduled emails in the Scheduled tab shows the emails that you scheduled. It doesn’t include emails that others using the shared folder scheduled. However, when the email is sent, it sends from the shared email account.
- Email engagements show in your email tracking feed, not in the feed in the shared folder.
- Text shortcuts available to insert into an email are your shortcuts. You can’t access another users’ shortcuts.

## How Event Owner Matching Works

When a delegate logs an event on a delegator’s calendar, the Outlook integration uses the email of the delegator’s calendar to search for the delegator’s Salesforce user. If a match is found, the Outlook integration assigns the logged event to that user as the event owner and organizer. And if the delegate is going to the event, they’re added to the event as an attendee.

If no match is found, the integration assigns the logged event to the delegate.

If the delegate is an event attendee, the integration automatically adds the delegate to the event.

## Sales Engagement Work Queue

Your primary email address is used when you compose an email from the Sales Engagement Work Queue in the integration. If you change the From address to a shared address, some Sales Engagement features, such as advancing the cadence, don’t work correctly.

#### See Also

- [Set Up Email to Salesforce](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc_setup.htm&release=264.0.0&type=5 "To be able to use Email to Salesforce, start by configuring it.")
- [Enhanced Email and the Outlook Integration](https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_enhanced.htm&release=264.0.0&type=5 "Turn on Enhanced Email in the Outlook integration and Sync setup page so sales reps can relate emails to relevant Salesforce records quicker and more easily.")
- [_External link:_ Allow someone else to manage your mail and calendar](https://support.microsoft.com/en-us/office/allow-someone-else-to-manage-your-mail-and-calendar-41c40c04-3bd1-4d22-963a-28eafec25926?ui=en-us&rs=en-us&ad=us)
- [_External link:_ Outlook add-ins overview](https://docs.microsoft.com/en-us/office/dev/add-ins/outlook/outlook-add-ins-overview)