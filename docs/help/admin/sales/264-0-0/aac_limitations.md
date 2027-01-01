---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 581c5b33143b3a1896c87ca5e22f38cedc286e1a5b5b78f5d0ac99a59954e0ed
title: Considerations for Setting Up Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66120f9088758402a80cd86e9fd358dfeeeaecb82feb873a059db9e2562c100
description: Before setting up Einstein Activity Capture, review requirements, limitations, and other information about how it works.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Setting Up Einstein Activity Capture

Before setting up Einstein Activity Capture, review requirements, limitations, and other information about how it works.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note For more details about Einstein Activity Capture architecture and data retention and storage, review the [Einstein Activity Capture Security](https://help.salesforce.com/s/articleView?id=sales.activity_capture_security_overview.htm&release=264.0.0&type=5 "To protect your data and remain compliant, review the security features of Einstein Activity Capture. Security features include access and authentication, network access configuration, Exchange Web Services and Microsoft Graph API usage, data flow, storage, encryption, privacy, and retention policies.").

## General

- It can take up to 24 hours after the initial setup and sync between Einstein Activity Capture and your connected account before you see data in standard reports.
- Depending on which authentication method you use to connect Salesforce to your email and calendar application, Einstein Activity Capture users are prompted to [connect their email and calendar to Salesforce](https://help.salesforce.com/s/articleView?id=sales.aac_connect_additional_accounts.htm&type=5&language=en_US) or accept terms of service.
- To connect an account, Einstein Activity Capture users who don’t use Inbox must be in an active configuration.
- Turning on Einstein Activity Capture in Government Cloud and Government Cloud Plus organizations can send data outside the authorization boundary. Contact your Salesforce account executive for more details.
- For events and contacts to sync, the connected email account must be the user’s primary account (the email account on their Salesforce user record). It must not be an email alias, and it must be in the user principal name (UPN) format.
- Einstein Activity Capture works with all Salesforce-supported languages. But only ASCII characters are supported in email addresses.
- Einstein Activity Capture users can’t delete emails that Einstein Activity Capture adds to Salesforce. Admins can [delete past emails and events](https://help.salesforce.com/articleView?id=aac_data_policy_delete_activity.htm&language=en_US) that include a specific person based on their email address or username.
- If you use Salesforce Essentials Email-to-Case, make sure that the email address you use to connect to Salesforce is different from the one that you use to connect Einstein Activity Capture to Salesforce.
- You can’t use Einstein Activity Capture and Lightning Sync at the same time.
- If using Lightning Sync or a version of Einstein Activity Capture without sync, we remove old configurations and settings before you create an Einstein Activity Capture configuration.
- When opportunities have no overdue tasks and Einstein Activity Capture is enabled, the alerts on Opportunity Kanban aren’t shown.
- Einstein Activity Capture included with Sales in Unlimited Edition provides analytics reporting using the CRM Analytics platform. When using this functionality, your license doesn't allow you to:
    - Build custom analytics apps or dashboards
    - Upload, access, or connect external data using the API with the exception of datasets provided with Sales Cloud Einstein
    - Import data from Salesforce standard or custom objects that aren’t included in this feature
- Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [EAC - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).
- When opportunities have no overdue tasks and Einstein Activity Capture is enabled, the alerts on Opportunity Kanban aren't shown.

- Turning on Einstein Activity Capture in Government Cloud and Government Cloud Plus organizations can send data outside the authorization boundary. Contact your Salesforce account executive for more details.
- For emails, events, and contacts to sync, the connected email account must be the user’s primary account (the email account on their Salesforce user record). It must not be an email alias, and it must be in the user principal name (UPN) format.

## Email Alias Addresses

Einstein Activity Capture doesn’t support alias email addresses. When a user's connected email account has an alias, some unexpected behavior can occur. For example, when the user sends an email from Salesforce, the email composer doesn't show the alias, but the sent email does. Also, depending on where the email is later viewed from, previous emails aren’t always included in the email thread.

To make sure that Salesforce users are included as event attendees, use their primary Microsoft or Google email addresses when you create their Salesforce user records. And to make sure that contacts and events sync between applications, add primary email addresses to contacts or events when possible.

## Encryption

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note This section applies to only email captured without Sync Email as Salesforce Activity enabled.

For captured emails and events, the data is stored on Hyperforce and Amazon Web Services (AWS) infrastructure, so Salesforce platform encryption isn’t available. Instead, the data is encrypted at rest using AES-256 server-side encryption. When Shield Platform Encryption is enabled for your org, emails and events that are added to the activity timeline of related Salesforce records show the names of encrypted contacts and leads.

When Shield Platform Encryption is enabled on any Salesforce object or field, Einstein Activity Capture still syncs events and contacts, but the behavior is modified.

If you encrypt the Email field on the User object, the User Email field is duplicated in the Salesforce database when users are added to sync configurations that sync contacts or events. Even when the User Email field is encrypted using Shield Platform Encryption, this duplicate field stores user emails in the Salesforce database in an unencrypted state. When Shield Platform Encryption is turned on, Einstein Activity Capture matching behavior is modified.

## Event Encryption

Normally, Einstein Activity Capture matches records using the same standard Salesforce fields. But when you encrypt the Email field on Salesforce users, contacts, or leads, Einstein Activity Capture expands its search to any custom email field that you added to the record in these cases:

## Contact Encryption

Normally, Einstein Activity Capture matches contacts between Salesforce and your external contact application using the same standard Salesforce fields. But when you encrypt the Email field on Salesforce contacts, Einstein Activity Capture expands its search to any custom email field that you add to the Salesforce contact. Einstein Activity Capture syncs the first matching email address it identifies so contacts can be matched based on the standard Email field or the custom email field.

## Multiple Salesforce Orgs

You use multiple Salesforce orgs if you test new features in a sandbox before setting them up in production, or if you maintain separate orgs for different divisions of your company.

- Setting up the same user to sync across multiple orgs isn’t supported. We recommend testing in a sandbox org before rolling out Einstein Activity Capture. But make sure to remove users from sandbox sync configurations before adding users to production configurations.
- We don’t recommend marking an Einstein Activity Capture configuration as inactive to prevent a user from syncing across multiple orgs. You risk forgetting that the user is included in multiple configurations. And you risk marking the configuration as active later by accident.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example

You’re testing Einstein Activity Capture in your sandbox org. You add a user to a sync configuration in the sandbox. After you’re satisfied with how you set up Einstein Activity Capture for them, you’re ready to add the user to a configuration in your production org.

Before you add the user to a configuration in production, remove them from the configuration in your sandbox to avoid sync issues. You also risk syncing test data onto your production org and email server.

## General Limitations

- Email attachments don't sync.
- If Sync Email as Salesforce Activity isn't turned on, content-based searching of captured emails is not supported.
- You can’t use Einstein Activity Capture and Lightning Sync at the same time.
- When Einstein Activity Capture is disabled, email tracking isn’t displayed in Lightning Experience for emails sent from the Outlook or Gmail integration that aren’t part of a cadence.
- Einstein Activity Capture syncs only emails and calendar events linked to the primary email address on the user’s Salesforce record. Emails and calendar events linked to secondary email addresses aren’t synced.

#### See Also

- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")
- [Emails and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_email_parent.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your email data after it’s captured.")
- [Events and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your event data after it’s captured.")
- [Contacts and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_parent.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your contact data after it’s captured.")