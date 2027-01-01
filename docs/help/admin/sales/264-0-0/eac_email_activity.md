---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 284d2b17a8dd43fc604079fb157657cd3ee22526a7e8bc582a7d679b40e02e08
title: Guidelines for Using Sync Email as Salesforce Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_email_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70666c545966afa835d2d0b41b304a582207d911a87f7c5040e246938d762b5a
description: When Sync Email as Salesforce Activity is enabled, Einstein Activity Capture captures and stores email data as Salesforce records. It gets associated with a relevant user, contact, or lead record and a related account or opportunity. You can use the email data in reports, workflows, and triggers and access the data through APIs. There’s also more privacy options for email capture and customizable flows for matching your email to other records.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Using Sync Email as Salesforce Activity

When Sync Email as Salesforce Activity is enabled, Einstein Activity Capture captures and stores email data as Salesforce records. It gets associated with a relevant user, contact, or lead record and a related account or opportunity. You can use the email data in reports, workflows, and triggers and access the data through APIs. There’s also more privacy options for email capture and customizable flows for matching your email to other records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

Starting in Summer ’25, if your org meets all these criteria, the Sync Email as Salesforce Activity feature is automatically enabled in your org.

- Email sync or Inbox have not been previously enabled.
- Activity Metrics, Activity 360 Reporting, and Activities Dashboard are disabled.

Existing customers who use email capture can continue to use the product without changes. Contact Salesforce Support to get Sync Email as Salesforce Activity for your current users with up to six months of historic emails.

## How Emails Sync as Salesforce Activity

When you have Sync Email as Salesforce Activity in Einstein Activity Capture, after your email inboxes are successfully authenticated, emails you send or receive from a customer are automatically synced into Salesforce as Activity (Task) and EmailMessage records. These records are linked to the relevant CRM records. Emails will show up in the activity timeline of related CRM records as well as the Related Lists activities view. Emails will use the same activity sharing rules that are configured for your org.

Einstein Activity Capture users who are enabled for email capture in Setup will have their email data ingested from the external email inbox. The email data will be processed on a Hyperforce-infrastructure outside your main Salesforce org.

To protect your company’s data privacy, internal emails aren’t stored within the Salesforce data boundary. Internal emails are emails between the company’s internal domains in Setup. They won’t be synced as Activity records in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Before September 2026, if a message only had internal email addresses and one or more matched to a contact, person account, or lead record, the message synced to Salesforce. These messages are available in your org and can be found using global search until you or a user deletes them.

Emails involving any excluded customer email domains or excluded email addresses are also not stored or shared within Salesforce. Admins can define excluded domains and addresses that apply to all Einstein Activity Capture users. Admins can also define keywords and use sensitive data detection to exclude specific emails from capture.

Users can add their own blocked email addresses as well. The remaining emails are stored on Activity Platform Hyperforce Infrastructure, outside the main Salesforce org for processing. Emails that matched to CRM records are added to Salesforce as Activity and Email Message data. Because matched emails are stored as standard `EmailMessage` and `Task` records, they’re visible to standard Salesforce reports, public APIs, and most third-party Salesforce backup tools.

In addition to controlling what emails are captured, users can specify what email content is captured. There are two options available: entire email message or header-only capture. The entire email message option captures all details of the email, such as header, subject, and body. The header-only option captures just the sender, recipients, and date and time of the email. Email subject and body aren’t captured.

As standard Activity and EmailMessage records, email data supports standard Salesforce platform capabilities. Here are some examples of the supported platform capabilities.

- Operational reports: Existing activity reports are automatically include Einstein Activity Capture-captured emails. This is in addition to Einstein Activity Capture-captured meetings, calls, To-Do tasks, and manually logged emails. You can also report on Email Messages and Email Insights.
- Email data is accessible through standard entity public APIs. You can keep your data as long as you need it, or export it to another storage location. There's no set data retention period, but email data will count toward your data storage allocation. To manage storage and ensure optimal performance when interacting with activity data, we recommend exporting old activity data from Salesforce to your preferred long-term storage location.
- Triggers and flows make email automation possible. Email data can also be used on Data Cloud to create advanced AI actions and agents.

## Activity Sharing

When Sync Email as Salesforce Activity is enabled, synced emails follow your org’s [activity sharing rules](https://help.salesforce.com/s/articleView?id=platform.sharing_model_fields.htm&language=en_US). These rules determine who can view, edit, or delete email activity. The activity sharing rules configured for your organization honor task ownership and hierarchy.

Here’s an example of an activity sharing rule. If User A owns Contact C, and Contact B sends an email to Contact C, User A can see the email. This is because User A owns Contact C even though User A isn’t part of the email thread.

## Automatic Contact Creation

With Sync Email as Salesforce Activity turned on, you can automatically create contacts from email and event activity. Set separate thresholds for emails and events to control when a contact is created. See [Set Up Automatic Contact Creation](https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation_setup.htm&language=en_US).

#### See Also

- [Considerations for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&release=264.0.0&type=5 "Keep these limits and considerations in mind when Sync Email as Salesforce Activity is enabled in Einstein Activity Capture and using Activities: Match Email to Records flow to match captured email data to existing records.")
- [How Email Activity Matches with Other Records](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_flow.htm&release=264.0.0&type=5 "Einstein Activity Capture tries to associate each address in the From, To, and CC on an email to user, contact, or lead records. The addresses and related activity are also matched with account and opportunity records. The default matching logic considers record ownership, recent activity, and other factors to connect new addresses and activity to your existing data.")
- [Header Only Email Capture with Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_advancedsettings.htm&release=264.0.0&type=5 "When the header only setting is turned on, capture only the sender, recipients, date, and time an email is sent. The email subject and message body aren’t captured. Header only email capture offers more privacy but isn’t compatible with some Einstein generative AI features.")