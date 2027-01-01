---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bed0012df78cb2be08b8526e06b1e219e77e79df2d68157d42d5ad84a8e6e66
title: Create a Code Replication Process in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_code_replication_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_code_replication_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5149fd1ad0975d7cd223a3a2c35b61e04d391d7658e48b0602a06f2b04438709
description: Trigger a code replication process manually, schedule it to run at a specified time, or create a job to run it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Code Replication Process in B2C Commerce

Trigger a code replication process manually, schedule it to run at a specified time, or create a job to run it.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication** | **Code Replication**. A list of existing code replication processes appears.
2. Click **New**.
3. B2C Commerce generates a Process ID. Enter a different ID.
4. From the dropdown list, select a target instance.
5. (Optional) Enter a description.
6. From the dropdown list, select an activation type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d149916e97-option" id="d149916e101">Manual</th><td style="vertical-align:top;" headers="d149916e97-desc d149916e101">The process runs when you manually trigger it.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149916e97-option" id="d149916e110">Automatic</th><td style="vertical-align:top;" headers="d149916e97-desc d149916e110">The process runs once at a time that you specify. When you select this option, date and time fields appear. The default value is the next midnight.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149916e97-option" id="d149916e119">Job Step</th><td style="vertical-align:top;" headers="d149916e97-desc d149916e119">The process is available to run as part of a job.</td></tr></tbody></table>
7. From the dropdown list, select a notification email trigger. Enter multiple target email addresses separated by commas.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d149916e133-option" id="d149916e137">-None-</th><td style="vertical-align:top;" headers="d149916e133-desc d149916e137">No emails are sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149916e133-option" id="d149916e146">When Process Ends</th><td style="vertical-align:top;" headers="d149916e133-desc d149916e146">Sends an email to the specified addresses when the process ends, whether it succeeds or fails. If it hangs, then no email is sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149916e133-option" id="d149916e155">When Process Fails</th><td style="vertical-align:top;" headers="d149916e133-desc d149916e155">Sends an email to the specified addresses when the process fails. If the process succeeds or hangs, then no email is sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d149916e133-option" id="d149916e164">Periodically</th><td style="vertical-align:top;" headers="d149916e133-desc d149916e164">Enter a time period in minutes. While the process is running, emails are sent to the specified addresses at that interval until the process finishes. An email is also sent when the process succeeds or fails.</td></tr></tbody></table>
8. Click **Next >>**.
9. From the dropdown list, select a replication type.
10. **Optional:** If you selected **Code Transfer** or **Code Transfer & Activation**, select the code version to transfer from the list.
    
    If you don't select a version, B2C Commerce transfers the active version.
11. Click **Next** and review the process details. After you create the process, you can't change it.
12. Click **Create** or **Schedule** to create the process. If you selected **Manual** activation, click **Start** to create the process and immediately run it.
    
    After the code replication process begins, you can't delete it.

#### See Also

- [Undo a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_undo_code_replication_process.htm&release=264.0.0&type=5 "When you undo a code replication, the target instance reverts to the previously active code version. Only run an undo process after a code replication process of type Activation or Transfer & Activation.")
- [Code Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication_processes.htm&release=264.0.0&type=5 "Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance.")
- [Troubleshooting Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_replication.htm&release=264.0.0&type=5 "These tips can help you troubleshoot some common replication issues.")