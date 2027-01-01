---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397cdd5a2389b554428c004a1f8d903e4d14d98738261ea42ee0b490d862a43d
title: Code Replication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_code_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfe7e4997aa0544e031462917b3072035999031f5e7fe1256f74b3d461c1e9e7
description: Code replication transfers a code version from staging to a development or production instance and activates it on the target instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Code Replication in B2C Commerce

Code replication transfers a code version from staging to a development or production instance and activates it on the target instance.

Code replication is a two-step process. First, B2C Commerce transfers a code version from staging to the target instance. Then it activates the version on the target instance. Run both steps as a single replication process, or run them separately. Running them separately can help you identify the source of failures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You run all replication processes on the staging instance, even Code Activation and Undo, which affect only the target instance.

- **[Code Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication_processes.htm&release=264.0.0&type=5)**  
    Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance.
- **[Create a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_code_replication_process.htm&release=264.0.0&type=5)**  
    Trigger a code replication process manually, schedule it to run at a specified time, or create a job to run it.
- **[Undo a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_undo_code_replication_process.htm&release=264.0.0&type=5)**  
    When you undo a code replication, the target instance reverts to the previously active code version. Only run an undo process after a code replication process of type Activation or Transfer & Activation.