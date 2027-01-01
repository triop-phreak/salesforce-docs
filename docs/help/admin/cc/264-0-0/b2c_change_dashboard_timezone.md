---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb1f1543bbdbf0fd23b0bc77de7f414bf991221d28eded54ccecb196fd04404e
title: Change the B2C Commerce Dashboard Timezone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_change_dashboard_timezone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_change_dashboard_timezone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51bf96c9157fa4fc1a6573df299576d02f20ddbbcecc664c020f2fd54ef0cdb3
description: The default realm timezone setting for Reports & Dashboards is Greenwich Mean Time (GMT). You can change the timezone setting to one that better serves your business needs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Change the B2C Commerce Dashboard Timezone

The default realm timezone setting for Reports & Dashboards is Greenwich Mean Time (GMT). You can change the timezone setting to one that better serves your business needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You have 60 days from your go live date to configure the settings. At the end of the 60-day period, the option to change the timezone setting will no longer be available in your Reports & Dashboard instance.

To modify the timezone, you need Account Administrator credentials.

Timezone setting can be for a specific region or a specific GMT timezone. When you change the timezone, B2C Commerce updates existing order data accordingly. For traffic data, the timezone only changes for reports generated after the timezone change.

1. Click **Settings** icon.
2. Click the **Manage Realm tab**.
3. Set the new Default timezone.
4. Click **Apply**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Report data processing can take up to 24 hours.