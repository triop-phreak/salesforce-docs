---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9dcc92ef37553522c74978587e3dc7d60349c92f2d99d0a01f74d63430ba3cf
title: "Error: There was an internal data model error. Please reload the page..."
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_troubleshooting_reload_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_reload_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99ac5d4eab8d187293f5111b99581138aa386633b78d8af7f8162d689eba8089
description: A work item indicates that it was externally merged but you didn’t externally merge it. When you attempt to complete the promotion, you see a red banner with the “internal data model” error message.
products:
  - Salesforce Platform
release: "264"
---
# Error: There was an internal data model error. Please reload the page...

A work item indicates that it was externally merged but you didn’t externally merge it. When you attempt to complete the promotion, you see a red banner with the “internal data model” error message.

Due to event processing delays, a duplicate Work Item Promote (WIP) record was erroneously created.

![Pipelines Stages tab showing that you can’t proceed until you complete the promotion when changes are merged outside of Lifecycle Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/pipeline-complete-promotion.png)

Find and delete the duplicate Work Item Promote record.

1. In the Pipeline Stages view, note the affected work item number, for example, WI-000002.
2. Find the duplicate Work Item Promote record.
    1. In Developer Console, select the Query Editor tab.
    2. Enter this SOQL query, substituting the example work item number you’re trying to promote. In this example, line breaks were added for readability purposes. If you copy this query, remove the line breaks before running it.
    3. Look for the record with a null status for `sf_devops_Status__r` (1) and a duplicate value for Merge\_Result/Remote\_Reference for `sf_devops_Merge_Result__c`, `sf_devops_Remote_Reference__c` (2).
        
        ![In the Query Results, copy the ID of the duplicated Work Item Promote record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/ts_dev_console_dup_wip.png)
3. To open the record, click to highlight the null record, then click **Open Detail Page** (3).
4. Delete the WIP record.
5. Back in Lifecycle Center, refresh the Pipeline Stages view to remove the External Merge message. Now you can promote your changes.