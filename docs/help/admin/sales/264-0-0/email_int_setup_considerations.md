---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 827b219dd7f1a01dd03cd00e54274c11557683347aae9830f35ec748f2267a90
title: Considerations for Setting Up the Outlook or Gmail Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95019b54fd4d10a25d21923d1dae813b929b81e648084536db3022bdda5ac2db
description: Before setting up the Outlook or Gmail integration, review limitations and other information about how the integrations work.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Setting Up the Outlook or Gmail Integration

Before setting up the Outlook or Gmail integration, review limitations and other information about how the integrations work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales, Service, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## General

- Setting up the Outlook or Gmail integration requires administrative access to Salesforce, and in some scenarios, to your email server. Work with your IT professional for server configuration, and review which role is required for each step in the process.
- The Outlook and Gmail integration include the base integration experience, and Inbox features are unlocked when users are set up to use Inbox.
- When Salesforce is set up with single sign-on (SSO), reps are asked to log in to Salesforce the first time they access the integration. In typical My Domain and SSO configurations, reps can choose the Custom Domain option on the Salesforce login page and enter your My Domain login URL. After sales reps navigate to your domain, they’re authenticated in Salesforce and working in the integration.
- When logging in to the Outlook integration with custom login flows enabled, users only see the flow during the initial login session and when they manually log out. If a session expires due to inactivity, the custom login flow won’t appear.
- For Outlook integrations created before Spring ‘25, review the Knowledge Article [Microsoft Updating Salesforce Outlook Integration 2024](https://help.salesforce.com/s/articleView?id=002723592&type=1&language=en_US).

## Outlook and Gmail Integration Features

- The Outlook and Gmail integrations use email application panes to define the layout of components in the integration side panel. The default pane gets you up and running quickly. To include, exclude, or reorder components in the email application pane, you can create custom email application panes and assign them to user profiles.
- Users can view and edit records related to an email or an event. Review these considerations for viewing and editing records in the Outlook and Gmail integration.
    - You can’t change the order or change the tabs that appear in the record detail.
    - The fields available in the Details tab are shown in the order they’re defined in the page layout for that user. Any Lightning components added to the page layout aren’t shown in the integration.
    - If the user has access to Chatter, the record detail includes a Chatter tab with the record’s Chatter feed.
    - If a task can be related and the user has access to the activity timeline, the record detail also includes an Activity tab.
- To automatically log emails to related Salesforce records, set up Einstein Activity Capture. Users who are configured in Einstein Activity Capture to capture emails see sharing options instead of manual logging options in the integration.

#### See Also

- [Outlook and Gmail Integration and Inbox Email Productivity Features](https://help.salesforce.com/s/articleView?id=sales.email_int_features.htm&release=264.0.0&type=5 "Email integrations provide sales reps with Salesforce data directly in Microsoft Outlook and Gmail. Review the features available in each environment.")
- [Extend the Outlook and Gmail Integrations with Inbox](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_inbox_parent.htm&release=264.0.0&type=5 "Add Inbox productivity features to the integration with Microsoft® Outlook® and with Gmail to provide your sales reps with more tools. Features include productivity enhancers such as availability scheduling for meetings, tracking when emails are opened, and scheduling when to send emails. Add one or all the productivity features for your sales reps.")
- [How Einstein Activity Capture Works](https://help.salesforce.com/s/articleView?id=sales.aac_how_it_works.htm&release=264.0.0&type=5 "Einstein Activity Capture captures or syncs email and event data, including participants, from the connected Microsoft or Google account and stores it in Salesforce. Understand at a high-level the relationship between your Microsoft or Google account data and how it connects to and powers your Salesforce data and features.")
- [Emails and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_email_parent.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your email data after it’s captured.")
- [_Knowledge Article:_ Salesforce Outlook Integration Error When Custom Login Flow is Enabled (Outlook login errors)](https://help.salesforce.com/s/articleView?id=000388733&type=1&language=en_US)