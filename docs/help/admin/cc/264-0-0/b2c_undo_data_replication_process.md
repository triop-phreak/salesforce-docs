---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31edbb7326605b2fc5d65a662eefa98b19bac7fa50e23c1a5854d3c001d763fa
title: Undo a Data Replication Process in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_undo_data_replication_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_undo_data_replication_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a61cb72ee90825131ff528f9863726cb72a6491336d7faa0bf764720f2ead05d
description: When you undo a data replication, data on the target instance reverts to the values from before the most recent data replication process that included publishing. Only run an undo process after a data replication process of type Publishing or Transfer & Publishing.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Undo a Data Replication Process in B2C Commerce

When you undo a data replication, data on the target instance reverts to the values from before the most recent data replication process that included publishing. Only run an undo process after a data replication process of type Publishing or Transfer & Publishing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The undo action is no longer available for data replication processes that run before a GA Release. For example, you can’t undo a process from 24.7 on 24.8. This restriction doesn’t apply to GA Updates, such as 24.8.1 to 24.8.2.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication** | **Data Replication**. A list of data replication processes appears.
    
    When you undo a data replication process, you can enter a description, configure an email notification, and prevent the target instance page cache from refreshing. To skip these options, click **Undo** next to a replication process. Otherwise, continue to the next step.
2. Copy an existing process or create one.
    - To copy an existing process, select it in the list, and then click **Copy**. Select multiple processes to copy them simultaneously. To modify a generated process, click its process ID to open its details page, and then click **Edit**.
    - To create a replication process from scratch, click **New**, and then continue with the steps to configure it.
3. B2C Commerce generates a process ID. Enter a different ID.
4. From the dropdown list, select a target instance.
5. (Optional) Enter a description.
6. To refresh the page cache on the target instance at the end of the replication process, select **Invalidate**. It’s selected by default. Clearing the cache temporarily degrades your site's performance, so during times of high traffic, select **Do Not Invalidate**. However, if you don't refresh the cache, shoppers can see outdated content on the storefront. Use **Do Not Invalidate** with caution.
7. From **Activation**, select **Manual**.
8. From the dropdown list, select a notification email trigger. To enter multiple recipient email addresses, separate them with commas.
    
    For descriptions of each trigger, see [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.").
9. Click **Next**.
10. From the dropdown list, select the **Undo** replication type.
11. Click **Next** and review the process details.
12. Click **Create**.
13. Find the process in the list and click **Start**.
    
    After an undo data replication process starts, you can't delete it.

#### See Also

- [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.")
- [Reading Data Replication Logs in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_reading_data_replication_logs.htm&release=264.0.0&type=5 "B2C Commerce logs on the staging and target instances record the progress of data replication processes. To troubleshoot replication problems, examine the logs on the source instance first. If the logs don't show any failures, check the logs on the target instance.")