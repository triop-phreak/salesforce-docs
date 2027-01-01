---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2a28cb61627615e29d3215552d67938c6edd1b67005cf592a91bcc59c81aad
title: Set Data Sync Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_datasync_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_datasync_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c4bda07d4b163640aa525b78a19c68d6fbacbad41a0c2883339d792bfc051b2
description: Set Data Sync notifications to receive an email notification when a CRM Analytics sync job has warnings, when sync fails, or every time the sync finishes.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Data Sync Notifications

Set Data Sync notifications to receive an email notification when a CRM Analytics sync job has warnings, when sync fails, or every time the sync finishes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. In data manager, click the **Connections** tab to view all your local and remote connections.
2. On the right of the connection, click ![Menu button to the right of the dataflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_menu.png) and select **Notifications**.
3. From the Notify Me About picklist, select what you want to be notified about.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note By default, email notifications are sent only to the person setting the notifications. Other people with the Edit Analytics Dataflows permission can subscribe to a data sync by setting notifications.