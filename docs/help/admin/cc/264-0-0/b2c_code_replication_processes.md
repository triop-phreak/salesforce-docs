---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 557cc930dc8c340fe6f0579820d170195e3f79796d256e18caea755b89c20ab3
title: Code Replication Processes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_code_replication_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9cb352d4737877a1ccb9b724966e71dcfcab55a6a885dfe9014150ba0eca4f
description: Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Code Replication Processes in B2C Commerce

Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To move code from a sandbox to staging, use [code deployment](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-code-deployment.html).

Transferring a code version creates a code version on the target instance with the same name. If a code version with that name exists on the target, then B2C Commerce appends a timestamp and index number to it. For example, if you replicate a code version named "version1" and a version of that name exists on the target instance, then the new version name can be something like "version1\_05032018-1".

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Don't edit cartridge paths or code directly on a B2C Commerce production instance. Doing so can result in unexpected behavior, such as multiple versions of pages. Replicate code and preferences from staging to production.

B2C Commerce has four types of code replication processes:

 
| Replication Type | Description |
| --- | --- |
| Code Transfer | Transfers the selected code version from the source instance to the target instance but doesn't activate it. The current active version on the target remains active. Run a Code Activation replication process to make the replicated version active on the target instance. |
| Code Transfer & Activation | Transfers the selected code version from the source instance to the target instance and immediately activates it on the target. |
| Code Activation | This process is available only after a successful Code Transfer process. Activation makes the transferred code version the active version on the target instance. If it's already active, then nothing happens. If it no longer exists on the target instance, then the replication process fails. |
| Undo | This process is available only after a successful Code Transfer & Activation or Code Activation replication process. It reverts the active code version on the target instance to the version that was active before the prior code replication process. If the version to be reverted is no longer active, then nothing happens. If it no longer exists on the target instance, or if the previously active code version no longer exists, then the replication process fails. |

#### See Also

- [Create a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_code_replication_process.htm&release=264.0.0&type=5 "Trigger a code replication process manually, schedule it to run at a specified time, or create a job to run it.")
- [Undo a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_undo_code_replication_process.htm&release=264.0.0&type=5 "When you undo a code replication, the target instance reverts to the previously active code version. Only run an undo process after a code replication process of type Activation or Transfer & Activation.")