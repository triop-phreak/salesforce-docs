---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8be7c1e5b572630a7876ccf76e4d46bebe021bfa548f78102d383c5dc981a9b0
title: Retrieve Customer Data Snapshots in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_retrieve_customer_snapshots.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_retrieve_customer_snapshots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9bc6bee9666cf7cd3dc09c7fd56e6cd41cf68503fc0ef670eb5c4e3edc4f74d
description: Retrieve customer data snapshots.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Retrieve Customer Data Snapshots in B2C Commerce

Retrieve customer data snapshots.

- Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Customers** | **Snapshots**.
- Click the History tab to view a list of existing snapshots.
- To access a snapshot's files, click **Open Snapshot Directory** next to the snapshot. You must have WebDAV credentials to access the directory.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If the the system is still generating the snapshot, the export.json file contains information on the status of its processes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If once the snapshot is complete, a file is empty, or isn't present, then no relevant data of that type was found.