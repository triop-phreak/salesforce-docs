---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8e695cd0ae7114de63af983f428d356adb141bc262c5f4475ad142dd1596b38
title: Setup Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/easy_setup_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.easy_setup_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a843e01213d35b9b3612304657d65cb837ea6fd435b6baac055375991f1e1faf
description: Get your Salesforce org ready for your team, even if you’re new to Salesforce or customer relationship management. Import contacts, connect email accounts, manage sales paths, and invite new users.
products:
  - Cross Cloud
release: "264"
---
# Setup Best Practices

Get your Salesforce org ready for your team, even if you’re new to Salesforce or customer relationship management. Import contacts, connect email accounts, manage sales paths, and invite new users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

Salesforce admins access the most frequently used tools for setting up Salesforce Starter and Pro Suite from the Quick Settings panel. To view the panel, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/setup_60.png) in the global header (1). For other setup tasks that aren't listed within Quick Settings, select **Open Advanced Setup** (2). Admins are users with the System Administrator profile, which grants special permissions to set up the workspace, customize settings, invite other users, and other administrative duties.

![Quick Settings panel with the option to access more set up tasks in Advanced Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_quick_settings_guide.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note To avoid data processing issues, preserve field visibility for the Data Cloud Salesforce Connector permission set. Visibility can change when you delete a field, change the permissions on a field, or change the API name for a custom field.

## Import Your Data and Keep It Synchronized

Working with customers is easier when you have all your data in one place where everyone can collaborate. With Salesforce Starter and Pro Suite, you can easily import your data by clicking the **Import** button on most pages.

![New and Import buttons on most tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/easy_new_import_buttons.png)

Seamlessly bring your data into Salesforce from a CSV file or use the Data Import Wizard if you want to import custom objects. Use Einstein Activity Capture to import and automatically sync your contacts, email, calendar, and event data.

![Import Contacts page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_import_contacts.png)

Einstein Activity Capture works with Google and Microsoft email and calendar. By automatically capturing contacts, email, calendar, and events, critical customer interactions are consistently updated and reflected in your Salesforce records—no manual logging required.

For example, Einstein Activity Capture analyzes your activities to create contacts. It matches email addresses between your connected email account and Salesforce. If there's no match, it creates a contact. It can also identify and suggest new contacts based on your email activity, such as detecting a new email with a domain name that matches an existing account.

![Accounts page with contacts and activity highlight](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_accounts_EAC_contacts_activity.png)

In Starter and Pro Suite, Einstein Activity Capture comes automatically turned on and configured. Pro Suite users can update the settings using the Einstein Activity Capture Settings page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Microsoft is retiring Exchange Web Services (EWS) for Microsoft Office 365 in October 2026. From the Einstein Activity Capture Settings page, follow the prompts to start the upgrade to Microsoft Graph. If you set up Einstein Activity Capture to use Microsoft Office 365 before Spring ’26, upgrade to Microsoft Graph by August 2026 to avoid service disruption. If you set up the connection in Spring ’26 or later, Microsoft Graph authenticates you automatically. Each user must reconnect to their account to complete the upgrade. See [Start Microsoft Graph Upgrade](https://help.salesforce.com/s/articleView?id=sales.eac_start_migration_user_level.htm&type=5&language=en_US)

When you initially import your data with Einstein Activity Capture, your selection–Google or Microsoft–is applied for every user. Einstein Activity Capture adds email data from the past 30 days.

See [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note If you’re planning to send promotional emails, make sure you import consent data for each lead or contact. See [Consent Management](https://help.salesforce.com/s/articleView?id=xcloud.starter_marketing_consent.htm&release=264.0.0&type=5 "Before you send promotional emails, make sure that you’re in compliance with regulations such as CAN-SPAM. After you update consent data, allow time for your data to sync before you send messages.").

## Integrate with Email

Connect your email accounts so that you can easily manage customer communications. On a contact record, select the **Email** tab and, if prompted when drafting an email, connect your Google or Microsoft account. If you’re not prompted to set up the connection, you’re connected.

Customize your sales funnel stages for leads and opportunities to fit your sales processes. Salesforce Starter and Pro Suite come with default status names, but you can rename, reorder, and delete ones you don’t need.

![Quick Setting menu with a Customization section and Company section and a highlighted box around Sales Stages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/Quick_settings_sales_stages.png)

Free Suite automatically uses a Salesforce domain for outgoing emails, but Starter and Pro Suite offer the flexibility to use your own company domain instead. To enable this, [set up an authorized email domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&type=5&language=en_US) or [configure a DKIM key](https://help.salesforce.com/s/articleView?id=sales.emailadmin_create_secure_dkim.htm&type=5&language=en_US).

To use a Salesforce domain to send emails in Starter and Pro, turn on domain substitution. To confirm domain substitution is turned on, go to the Deliverability page in Setup, and make sure **Substitute unverified email sending domains** is checked off.

In paid orgs, emails sent without verification or substitution will fail to deliver.

## Integrate with Video Calls

Bring your sales conversations directly into your CRM by connecting your video call provider. By linking Zoom, Google Meet, or Microsoft Teams, you can centralize data from sales calls, automatically capture transcripts, and unlock AI-driven insights for every meeting. To get started, go to the Home App, select **Connect video calls** (tap **See all suggestions** if it’s hidden), and follow the prompts to link your account.

![Spotlight card menu under the Home App with a highlighted box around Connect video calls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_connect_video_calls.png)

- **[User Permissions in Salesforce Suites](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_user_permissions.htm&release=264.0.0&type=5)**  
    Take the guesswork out of user management with standard permission set groups in Salesforce Suites. Learn what permissions are granted automatically to users with the System Administrator profile so you can handle setup tasks with confidence.
- **[User Management in Salesforce Suites](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_user_management.htm&release=264.0.0&type=5)**  
    Assign and manage user access easily with a simple user management window and standard permission set groups. Review how permission set group recalculation statuses can help you make sure that users have the latest permissions.
- **[Set Up Marketing in Starter and Pro Suite](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_set_up_marketing.htm&release=264.0.0&type=5)**  
    Before you can start working with campaigns and send emails in Starter and Pro Suite, turn on Marketing. Then, complete the required setup tasks to comply with email privacy regulations and give users access to the Marketing app.
- **[Set Up Landing Pages and Forms in Starter and Pro Suite](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_set_up_landing_pages_forms.htm&release=264.0.0&type=5)**  
    Get users ready to build engaging web pages and forms.
- **[Set Up Commerce in Starter and Pro Suite](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_commerce.htm&release=264.0.0&type=5)**  
    Prepare your Salesforce org for Commerce, enable Pay Now, and create a direct-to-consumer (D2C) online store.
- **[Set Up Agentforce and Generative AI for Salesforce Suites](https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_setup.htm&release=264.0.0&type=5)**  
    Before you can use AI to surface insights or save time on labor-intensive tasks, you must turn on Agentforce and generative AI. From there, customers with an existing Salesforce org must add the AI Summary tool to your record pages.