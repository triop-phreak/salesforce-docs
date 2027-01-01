---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a95e624686fb42334e731fe29f3234d6d8ff3adae4631f385b5dfa5de83a426a
title: Scheduling Instance Backups in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_scheduling_instance_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_scheduling_instance_backups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 606c6df2b0c8454632b62f9f8409eadae746dc03fed8abf2f893c00e12f5b045
description: Schedule instance backups.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Scheduling Instance Backups in B2C Commerce

Schedule instance backups.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Instance backup is available only for staging instances. To back up a production or development instance, use the job framework to set up a backup.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Site Development** | **Site Import & Export**.
3. Click **Schedule Backups**.
4. On the Instance Backup Configurations page, click **New** or select an existing job.
5. If you clicked **New**, on the New Backup Configuration page, enter a name and click **Create**. On the Edit Backup Configuration page, enter the relevant information and click **Apply**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d38358e99-option" id="d38358e103">Configuration Name</td><td style="vertical-align:top;" headers="d38358e99-desc d38358e103">Name of the backup configuration</td></tr><tr class=""><td style="vertical-align:top;" headers="d38358e99-option" id="d38358e112">Enabled</td><td style="vertical-align:top;" headers="d38358e99-desc d38358e112">Indicates whether the backup configuration is enabled</td></tr><tr class=""><td style="vertical-align:top;" headers="d38358e99-option" id="d38358e121">Job Settings</td><td style="vertical-align:top;" headers="d38358e99-desc d38358e121">Max backups to keep (1, 3, or 5)</td></tr><tr class=""><td style="vertical-align:top;" headers="d38358e99-option" id="d38358e130">Job</td><td style="vertical-align:top;" headers="d38358e99-desc d38358e130">When to start, at what time, and how frequently</td></tr></tbody></table>
6. Select the data to include in the backup. Be as granular or as inclusive as you want.
7. Click **Apply**.

If a staging instance export or backup fails for any reason, Salesforce B2C Commerce still generates a .zip file but appends the suffix "-invalid" to the file name. We recommend that you set up a way to detect an invalid file.

#### See Also

- [Site Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&release=264.0.0&type=5 "The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods).")