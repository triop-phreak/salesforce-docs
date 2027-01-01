---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc5a7767ce0f0e3dde6219c4c698cc24bec63e3a8534e469770fcc99cb2d2de3
title: Manage Notifications in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_notifications_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_notifications_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 569651aa7193d7997d71b606be56f9a54e0e00d2656fa71e0cfc5478ff63eb40
description: Receive notifications by email, in-app, or in Slack for activity in Salesforce Spiff. Receive notifications for comments, statement approvals, change set deployments, and changes in ticket status. Admin users can also receive notifications for new tickets.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Manage Notifications in Salesforce Spiff

Receive notifications by email, in-app, or in Slack for activity in Salesforce Spiff. Receive notifications for comments, statement approvals, change set deployments, and changes in ticket status. Admin users can also receive notifications for new tickets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

1. Click the avatar or initials icon in the top-right corner, and select **Manage Notifications**.
2. Turn on the notifications you want to receive.
    - To receive email notifications, turn on **Allow Spiff to email me**.
    - To receive in-app notifications in the Notification Center, turn on **Turn on/off In-App Notifications**.
    - To receive Slack notifications, turn on **Allow Spiff to send me Slack messages**. You receive Slack notifications only if your Spiff admin has integrated Slack with Spiff.
3. Select which notifications you want to receive by email, in-app, or in Slack.
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note After you deploy a sandbox change set, Spiff sends an email that tells you to access Designer and finalize the deployment. This email goes to all users with Read permission in Spiff Designer or Read permission for change sets. It arrives even if you've turned off Spiff email notifications in your settings.

#### See Also

- [Integrate Slack with Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_slack.htm&release=264.0.0&type=5 "To let Salesforce Spiff users receive notifications for comments and approvals in their flow of work, set up an integration with Slack.")