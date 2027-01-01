---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4eebb14397178d74449ac11a7e8f5602067ce5aa57c7821c627c84d3ce4b22c
title: Manually Migrate Active Data to a New Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manually_migrate_active_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manually_migrate_active_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a8105fae7dab85c7f9bb2355b39eb582aafb2c9cb5221e2ea4697fcc833f14e
description: When your old B2C Commerce source site and new target site are in the same realm, you can manually migrate your active data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manually Migrate Active Data to a New Site

When your old B2C Commerce source site and new target site are in the same realm, you can manually migrate your active data.

Follow these steps only if your old source site and new target site are in the same realm. If they're not, contact Customer Support ten days before the new site is set to go live, and request that they process data migration on the day that the new site goes live.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning Any error during this procedure can result in potential data loss and malfunction of active data. If you have questions or are unsure of the process, contact Customer Support to confirm that this is the correct procedure to migrate your active data.

1. Before migrating your active data:
    - Set the new site so it's online at least 2 hours before the end of the business day.
    - Wait at least 90 minutes after changing the old site from online to maintenance.
2. Upload your active data from the old site. Complete these steps on the same business day.
    1. Log in the old site, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and select **Administration** | **Operations** | **Jobs**.
    2. Click **New Job**, and enter an ID and description.
    3. From the Job Steps tab, configure a step and select **UploadActiveDataToStorage**.
    4. Complete any required settings, and click **Assign**.
    5. Set the scope to **Site Parameter**.
    6. Return to the main Jobs page, select the job, and click **Run**.
        
        ![B2C Commerce Jobs list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_jobs_home_age.png)
        
        Run the job immediately. Upon completion, note the storage folder name in the generated job log.
3. Download your active data to the new site. Complete these steps on the same business day.
    1. On the new site, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Jobs**.
    2. Click **New Job**, and enter an ID and description.
    3. From the Job Steps tab, configure a step and select **DownloadActiveDataFromStorage**.
    4. Complete any required settings. In the **StorageFolderName** field, enter the storage folder name listed in the old site's job log, and click **Assign**.
    5. Set the scope of the new site to **Site Parameter**.
    6. Return to the main Jobs page, select the job, and click **Run**.
        
        Run the job immediately