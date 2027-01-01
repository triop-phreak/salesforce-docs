---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ef54cabe4378dcde26f09fe88bde83a1b28d6207be3ef6e4b39a923925afcb
title: Download Change History Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_downloading_change_history_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_downloading_change_history_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5fb74e19f561583192bf90874cf862bf9b6ab4cd40c4f7c53c1566a8ab708a5
description: Download the Change History Logs from the B2C Commerce archive system. Change History log files are purged after 30 days.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Download Change History Logs

Download the Change History Logs from the B2C Commerce archive system. Change History log files are purged after 30 days.

Once a day, B2C Commerce archives a single zipped CSV file containing the Change History Logs to a subfolder of the log directory.

Since the Change History log files are automatically purged after 30 days, download these CSV files to retain the log files beyond the 30-day storage period.

To download a Change History Log:

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development**.
2. Click **Development Setup**.
3. In the WebDAV area, click the Log Files link.
4. Navigate into the Auditing folder.
    
    The Change History log file names are in the form History-YYYY-MM-DD.
5. Right Click and Save As, to download the file you want to save.