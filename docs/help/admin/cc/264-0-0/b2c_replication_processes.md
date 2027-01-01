---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90f8c3ebee145d843d7defda59904edccbce1b6b9597eb81e04cad01e0380761
title: Replication Processes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_replication_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_replication_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf9098a888a5bff6d1783e23281d0f05a01a92cfc39c2871691325e3d45b8a25
description: A replication process performs a replication or rolls back a previous replication. You can run a replication process manually or schedule it to run automatically in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Replication Processes in B2C Commerce

A replication process performs a replication or rolls back a previous replication. You can run a replication process manually or schedule it to run automatically in B2C Commerce.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

When you use replication, first replicate from your staging instance to a development instance. Then, check the results on the development instance. If changes are needed, make them on your staging instance and repeat the process. When you’ve verified that everything is correct on the development instance, replicate from staging to production. After you replicate to production, test there too, even if the replication worked on development.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Use replication only on instances in your Primary Instance Group (PIG). To move code from a sandbox instance in your Secondary Instance Group (SIG) to a staging instance in your PIG, use code deployment.

## Copying Data or Code

A B2C Commerce replication process is a collection of replication tasks that push specified data or code to the target instance.

To manage replication processes in Business Manager, log in to the staging instance, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication**. The main data or code replication page displays basic information about each existing process. Select the ID of a process to open its details, or select its replication type to expand a list of its replication tasks. When you view the details of a process in the Waiting state, click **Edit** to change it.

Don’t make manual edits in Business Manager on either the source or target instance while replication is running. Also, make sure that no jobs are running on the target instance during replication.

To avoid failures and performance problems, follow these guidelines when you run B2C Commerce replication processes.

- Don't run multiple replication processes at the same time.
- When you replicate to a production instance, first transfer the data or code to verify the transfer. Examine the logs before you publish the data or activate the code. See [Reading Data Replication Logs in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_reading_data_replication_logs.htm&release=264.0.0&type=5 "B2C Commerce logs on the staging and target instances record the progress of data replication processes. To troubleshoot replication problems, examine the logs on the source instance first. If the logs don't show any failures, check the logs on the target instance.").
- Replication processes are resource-intensive and can affect site performance. Schedule replication to production during low-traffic times, such as late night or early morning, and avoid major data replications during the standard B2C Commerce maintenance windows.
- Limit the users who can define, schedule, and run replication processes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note A scheduled replication process replicates the current system state when it runs, not the state from the time when the process was created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If a recurring data replication process fails, it stops recurring.

## Rolling Back a Code or Data Transfer

To roll back a B2C Commerce replication and restore the target instance to its previous state, click **Undo** for the most recent completed process in the Data Replication Processes list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Roll back only the single most recent data or code replication. For example, you can't undo a code replication and then undo the previous code replication. However, data and code replications don’t affect each other's rollbacks. For example, if you run a data replication and then a code replication, you can still undo the data replication, and vice versa.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The undo action is no longer available for data replication processes that run before a GA release. For example, a process on 24.7 can't be undone on 24.8. This doesn't apply to GA updates, such as an update from 24.8.1 to 24.8.2.

#### See Also

- [Data Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_processes.htm&release=264.0.0&type=5 "Each data replication process copies data, metadata, and files or reverts the most recent data replication copy.")
- [Code Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication_processes.htm&release=264.0.0&type=5 "Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance.")