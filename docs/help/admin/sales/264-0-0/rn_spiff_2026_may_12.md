---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b0fed5fa38c8e3bc3b5f17f1362e35aabe460b9c572b64e399351fc32a48aab
title: Salesforce Spiff Release Notes for May 12, 2026
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2026_may_12.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2026_may_12.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ff1cc025f46990233f8fd92ac5df7bed7299858e6e3b35c1b2ffb38b734bc06
description: View your complete change set history and receive an in-app or email notification when a deployment fails. New Spiff validations prevent empty change set submissions and updated in-app messages guide you to the right next step at each stage of your sandbox workflow.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for May 12, 2026

View your complete change set history and receive an in-app or email notification when a deployment fails. New Spiff validations prevent empty change set submissions and updated in-app messages guide you to the right next step at each stage of your sandbox workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Change Set Usability Enhancements

**Where:** This change applies to Salesforce Spiff.

**Why:** Previously, the Inbound Change Sets and Outbound Change Sets tables included only the most recent change sets. Now, all change sets appear in both tables, so you have a complete deployment history to review and audit at any time.

Also, Spiff now reduces the chance of errors in your sandbox workflow. Spiff now prevents you from submitting a change set that contains no selected changes. If your sandbox has reached its record limit, Spiff blocks connector syncs to prevent truncated or corrupted data.

The new Deployment Failed notification alerts you immediately when a change set deployment fails. The notification is available to users who have Read permission in Spiff Designer or Read permission for change sets. Spiff delivers this notification by email or in-app. Each user can turn off the notification independently in their notification settings.

Change set exports now include Initial Value and New Value columns. The additional columns make it easier to compare the export to the change set window during audits. The change set window also shows a field count that matches the number of rows in the export. The **Open Spiff** button in the Ready to Finalize email now directs users with Read permission in Designer to the Spiff home page. The button directs all other users to the Inbound Change Set page.

**How:** To manage your Deployment Failed notification, click your avatar in the top-right corner and select **Manage Notifications**. Turn off the notification under your email and in-app notification settings. For details, see [Manage Notifications in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_notifications_setup.htm&release=264.0.0&type=5 "Receive notifications by email, in-app, or in Slack for activity in Salesforce Spiff. Receive notifications for comments, statement approvals, change set deployments, and changes in ticket status. Admin users can also receive notifications for new tickets.").