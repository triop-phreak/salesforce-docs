---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a718d8e59f68ba92a75c81dbdd08006348c7b0aa0b8e44bbdf7af0c320dffa83
title: Keep File-Based Connections Current
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_file_based_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_file_based_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdd93ec60f0126b9003c07dee3db2ec29ecb6b393b1d49e5c50907a0d0ad42da
description: You can now set up the file-based connectors to run regular updates that ensure your Tableau Next dashboards and metrics show the most up-to-date information.
products:
  - Tableau Next
release: "264"
---
# Keep File-Based Connections Current

You can now set up the file-based connectors to run regular updates that ensure your Tableau Next dashboards and metrics show the most up-to-date information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

## Why File-Based Files Use Full Refresh

A full refresh replaces the previously cached data with the latest data from the source. Think of it as erasing a physical whiteboard completely and rewriting the entire lesson from the beginning, even if only one or two words changed. A full refresh eliminates the possibility of outdated or modified data remaining in your records.

## Schedule a Full Refresh

1. Open your connection, such as Google Drive, and select a file.
2. Click **Create Data Lake Object**.
3. Click the **Edit** button in the Refresh Data section.
    
    ![Enabling data cache.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_file_based_cache.png)
4. Select **Full Refresh** and define the update schedule through the Frequency setting. To initiate the process right away, click **Refresh data now**.
    
    ![Scheduling a monthly full refresh at 10:00 AM.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_file_based_cache_2.png)
5. Click **Update**.
6. To modify a schedule, select a file and click **Details** in its submenu. Click **Manage** in the right panel. Click **Refresh History** to see past refreshes.
    
    ![Selecting a daily full refresh at 11:30 PM.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_file_based_cache_3.png)

## File-Based Refresh Best Practice

To keep your scheduled data updates running smoothly, keep these guidelines in mind:

Because the system replaces the entire file during every refresh cycle, expect exceptionally large files to take longer to process and update on your dashboard. For larger files, try scheduling more infrequently, such as weekly or monthly.