---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a90500271543f3cf5c0e59c619d5e92eda31edb0b73809058d49fc3eb9578b0
title: Set Up Security Health Check Score Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_health_check_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e9288c579caf4d7001611f87137ca5a568a78a408c8b111075c6106ca74e0e
description: Configure who receives weekly notifications if your Health Check score decreases. These alerts keep admins informed without the need for manual monitoring.
products:
  - Security
release: "264"
---
# Set Up Security Health Check Score Notifications

Configure who receives weekly notifications if your Health Check score decreases. These alerts keep admins informed without the need for manual monitoring.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Effective April 15, 2026, notifications will be enabled by default for System Admins of Production orgs. To opt out, manually disable notifications via the Security Health Check settings in Setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required User Permissions"><caption>Required User Permissions</caption> <colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To view Health Check and export custom baselines:</td><td class="slds-cell-wrap" style="vertical-align:top;">View Health Check</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To import custom baselines:</td><td class="slds-cell-wrap" style="vertical-align:top;">Manage Health Check</td></tr></tbody></table>

You can notify up to 100 recipients, with the flexibility to include all System Administrators or add individual users and email addresses.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Health Check**.
2. Turn on the **Notify all System Admins** toggle to send notifications to anyone with a System Administrator profile.
3. Alternatively, use the **Recipients** lookup field to add individual users or external email addresses.
4. Search for and select a user, or type in a full email address for an external recipient.
5. After you add recipients, a table appears below the field, listing all users and emails that will receive notifications.
6. Click **Save**.

After saving, the notification settings are active. Notifications are sent to the configured recipients whenever the Security Health Check score changes.

![Notifications can be easily managed from Health Check Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/health_check/health_check_notifications.png)