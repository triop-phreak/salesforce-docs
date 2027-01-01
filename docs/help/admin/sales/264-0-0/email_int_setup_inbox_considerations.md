---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c575a45149a9cad868b62fb55080a4ab14da8816ddd5ab8cc2e66c8aeea9aa6
title: Guidelines for Extending the Outlook and Gmail Integrations with Inbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_setup_inbox_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_setup_inbox_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58a35029e025ffb84a2f66a1bbe09620d10640a01d988452eb3bd38fa7082b82
description: To provide more features when composing emails, add Inbox features to the Outlook and Gmail integration. Review some considerations before adding Inbox.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Extending the Outlook and Gmail Integrations with Inbox

To provide more features when composing emails, add Inbox features to the Outlook and Gmail integration. Review some considerations before adding Inbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions. Available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr></tbody></table>

- An Inbox license is available with Sales Engagement, with Sales Cloud Einstein, and as a standalone license.
- Turning on Inbox features in Government Cloud and Government Cloud Plus organizations may send data outside the authorization boundary. Contact your Salesforce account executive for more details.
- The Salesforce add-in for Outlook is available in the Microsoft AppSource and the Chrome Web Store for Gmail. The add-in includes Inbox features, which are unlocked with an Inbox license. Sales reps don’t install a different add-in.
- Inbox is supported in sandbox orgs. If you’re creating a sandbox from a production org that has Inbox enabled, you must enable Inbox in the sandbox org again. It’s disabled in the sandbox org by default.
- To enable Inbox features, turn on **Make Inbox Available to Users** on the Salesforce Inbox page in Salesforce Setup.
- To configure Inbox features in the new integration, use the Outlook Integration and Sync page or Gmail Integration and Sync page in Salesforce Setup.
- To remove features from the integration, use the Lightning App Builder to remove the feature’s component from the email application panes. To turn off the email tracking feature for individual users, remove the email tracking components using Lightning App Builder. To turn off the email tracking feature for all users, use the Email Tracking option on the Salesforce Inbox page in Salesforce Setup.
- To generate reports about email messages and their effectiveness, create a custom report type using the Email Message primary object.
- If quick text is enabled in Salesforce Setup, text shortcuts are available in Inbox. Each sales rep’s text shortcuts are saved and available only for them. Use email templates for larger portions of text or for text that you want to make available to multiple reps.
- If you use Visualforce email templates and reps send their emails from the Lightning Experience, include the <br /> in the email template to ensure line breaks appear correctly.
- Sending or receiving emails from addresses that contain non-Latin-based characters isn’t supported when Inbox is enabled.
- To automatically create and add Zoom links to meetings that are created using the Insert Availability feature, enable the Zoom integration. Reps can connect their Zoom account to use when generating the meeting.

#### See Also

- [Set Up Zoom Integration](https://help.salesforce.com/s/articleView?id=sales.video_zoom_setup.htm&release=264.0.0&type=5 "Connect Salesforce with your company’s Zoom account. Then sales reps can connect their Zoom accounts.")
- [Add Zoom Video Conferencing to the Outlook and Gmail Integrations with Inbox](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_inbox_zoom.htm&release=264.0.0&type=5 "Integrate Salesforce with Zoom to give reps the option to automatically create and add Zoom links to meetings that are created using the Insert Availability feature.")
- [_Salesforce Help_: Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)