---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e294be4fdca06ab1d4d985ed6d76ca9aa786942995f4c6775705c8e8847e5c7
title: Set Data Sync Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_datasync_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_datasync_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1649b6d3805cf4001d133ce8fc521ccdbb3603886298e208070472d088e31345
description: Set Data Sync notifications to receive an email notification when a Salesforce Data Pipelines sync job has warnings, when sync fails, or every time the sync finishes.
products:
  - Cross Cloud
release: "264"
---
# Set Data Sync Notifications

Set Data Sync notifications to receive an email notification when a Salesforce Data Pipelines sync job has warnings, when sync fails, or every time the sync finishes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In data manager, click the **Connections** tab to view all your local and remote connections.
2. On the right of the connection, click ![Menu button to the right of the dataflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_menu.png) and select **Notifications**.
3. From the Notify Me About picklist, select what you want to be notified about.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note By default, email notifications are sent only to the person setting the notifications. Other people with the Edit Analytics Dataflows permission can subscribe to a data sync by setting notifications.