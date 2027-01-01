---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1716de0c8a3d91ef9685f1dd42d38cb436f53a5640a23afd106be442428e86fb
title: Create a Data Replication Process in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_data_replication_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4387c3cb3361455f88ed3d4e8486f277a292622fa2ba8ed8ba39da939b346be
description: Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Data Replication Process in B2C Commerce

Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication** | **Data Replication**. A list of existing data replication processes appears.
2. Copy an existing process, or create one from scratch.
    - To copy an existing process, select it in the list, and then click **Copy**. Select multiple processes to copy them simultaneously. To modify a generated process, click its process ID to open its details page, and then click **Edit**.
    - To create a replication process from scratch, click **New**, and then continue with the steps to configure it.
3. B2C Commerce generates a process ID. Enter a different ID.
4. From the dropdown list, select a target instance.
5. (Optional) Enter a description.
6. From the dropdown list, select a page cache invalidation strategy.
    - **Invalidate**: (Default) B2C Commerce refreshes the page cache on the target instance at the end of the replication process.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Clearing the cache temporarily degrades your site's performance.
    - **Invalidate Impacted Cache Partitions**: B2C Commerce invalidates any page cache partitions with assigned replication tasks that match those selected for the current replication process. The rest of the storefront's page caches remain untouched.
    - **Do Not Invalidate**: B2C Commerce doesn't refresh the page cache. Select this option during high traffic. However, if you don't refresh the cache, shoppers can see outdated content on the storefront. Use this option with caution.
7. From the dropdown list, select an activation type. Remember that B2C Commerce replicates data in its state when the process runs, not when you define the process.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d149047e133-option" id="d149047e137">Manual</th><td style="vertical-align:top;" headers="d149047e133-desc d149047e137">The process runs when you manually trigger it.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149047e133-option" id="d149047e146">Automatic</th><td style="vertical-align:top;" headers="d149047e133-desc d149047e146">You schedule a single time when the process runs. Selecting this option displays date and time fields. The default value is the next midnight.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149047e133-option" id="d149047e155">Recurring</th><td style="vertical-align:top;" headers="d149047e133-desc d149047e155">You schedule a recurring time when the process runs. Selecting this option displays interval, date, and time fields. The default value is every day at midnight.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149047e133-option" id="d149047e164">Job Step</th><td style="vertical-align:top;" headers="d149047e133-desc d149047e164">The process is available to run as part of a job.</td></tr></tbody></table>
8. From the dropdown list, select a notification email trigger. To enter multiple recipient email addresses, separate them with commas.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d149047e178-option" id="d149047e182">-None-</th><td style="vertical-align:top;" headers="d149047e178-desc d149047e182">No emails are sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149047e178-option" id="d149047e191">When Process Ends</th><td style="vertical-align:top;" headers="d149047e178-desc d149047e191">Sends an email to the specified addresses when the process ends, whether it succeeds or fails. If it hangs, then no email is sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149047e178-option" id="d149047e200">When Process Fails</th><td style="vertical-align:top;" headers="d149047e178-desc d149047e200">Sends an email to the specified addresses only if the process fails. If the process succeeds or hangs, then no email is sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149047e178-option" id="d149047e209">Periodically</th><td style="vertical-align:top;" headers="d149047e178-desc d149047e209">Enter an interval in minutes. B2C Commerce sends emails to the specified addresses at that interval until the process finishes. It also sends an email when the process succeeds or fails.</td></tr></tbody></table>
    
    The email notifications contain the process description (if set), replication type, start and end dates (UTC), and the replication groups for each task. The subject includes the target system and whether the process completed or failed. If there's a failure, the email also includes error details. Each process in a recurring series sends its own notification.
9. Click **Next**.
10. From the dropdown list, select a replication type.
11. Select the replication tasks to include. See [Global Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&release=264.0.0&type=5 "Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.").
    
    Site-level replication tasks for new sites are disabled until you successfully run a replication that includes their global-level site tasks.
12. Click **Next** and review the process details.
13. Click **Create** to create the process. If you selected Manual activation, click **Start** to create the process and immediately run it.
    
    After the process begins, you can't delete it.

#### See Also

- [Global Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&release=264.0.0&type=5 "Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.")
- [Site-Specific Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_data_replication_tasks.htm&release=264.0.0&type=5 "Site-specific data replication tasks handle data that belongs to one or more individual sites, such as campaigns and promotions, search indexes, and the site content library.")
- [Undo a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_undo_data_replication_process.htm&release=264.0.0&type=5 "When you undo a data replication, data on the target instance reverts to the values from before the most recent data replication process that included publishing. Only run an undo process after a data replication process of type Publishing or Transfer & Publishing.")
- [Reading Data Replication Logs in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_reading_data_replication_logs.htm&release=264.0.0&type=5 "B2C Commerce logs on the staging and target instances record the progress of data replication processes. To troubleshoot replication problems, examine the logs on the source instance first. If the logs don't show any failures, check the logs on the target instance.")