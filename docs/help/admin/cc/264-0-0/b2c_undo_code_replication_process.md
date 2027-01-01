---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e951e1b1b3c8d8adab20c1bb7662704397780333ded449cf008b0e2a833c79c
title: Undo a Code Replication Process in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_undo_code_replication_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_undo_code_replication_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f06e797aea170e692581022c4838a712b16ae7483803cd47e63eb2e0bfd47d48
description: When you undo a code replication, the target instance reverts to the previously active code version. Only run an undo process after a code replication process of type Activation or Transfer & Activation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Undo a Code Replication Process in B2C Commerce

When you undo a code replication, the target instance reverts to the previously active code version. Only run an undo process after a code replication process of type Activation or Transfer & Activation.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication** | **Code Replication**. A list of code replication processes appears.
2. To undo a replication process without entering a description or configuring an email notification, click **Undo** next to that process. To add a description or send an email notification, continue with these steps.
    
    Only undo the most recent Code Activation or Code Transfer & Activation process for the target instance.
3. B2C Commerce generates a process ID. Enter a different ID.
4. From the dropdown list, select a target instance.
5. (Optional) Enter a description.
6. From **Activation**, select **Manual**.
7. From the dropdown list, select a notification email trigger. Enter multiple target email addresses separated by commas.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d217448e112-option" id="d217448e116">-None-</th><td style="vertical-align:top;" headers="d217448e112-desc d217448e116">No emails are sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d217448e112-option" id="d217448e125">When Process Ends</th><td style="vertical-align:top;" headers="d217448e112-desc d217448e125">Sends an email to the specified addresses when the process ends, whether it succeeds or fails. If it hangs, then no email is sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d217448e112-option" id="d217448e134">When Process Fails</th><td style="vertical-align:top;" headers="d217448e112-desc d217448e134">Sends an email to the specified addresses when the process fails. If the process succeeds or hangs, then no email is sent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d217448e112-option" id="d217448e143">Periodically</th><td style="vertical-align:top;" headers="d217448e112-desc d217448e143">Enter a time period in minutes. B2C Commerce sends emails to the specified addresses at that interval until the process finishes. It also sends an email when the process succeeds or fails.</td></tr></tbody></table>
    
    The email notifications contain the start and end time of the process, the target system, the code version, and the included replication tasks. If there was a failure, the email includes error details. Each process in a recurring series sends its own notification.
8. Click **Next >>**.
9. From the dropdown list, select the **Undo** replication type.
10. Click **Next** and review the process details.
11. Click **Create**.
12. Find the process in the list and click **Start**.

#### See Also

- [Create a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_code_replication_process.htm&release=264.0.0&type=5 "Trigger a code replication process manually, schedule it to run at a specified time, or create a job to run it.")
- [Code Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication_processes.htm&release=264.0.0&type=5 "Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance.")