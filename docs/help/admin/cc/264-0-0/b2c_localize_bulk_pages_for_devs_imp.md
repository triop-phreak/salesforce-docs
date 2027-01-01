---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9edd9fbb2596afa07b54185cdeecf7a52463f4313896c413df69b7502591f7e9
title: Import Elements for Bulk Localization for Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_localize_bulk_pages_for_devs_imp.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_imp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95d71c8430cc2ed0d55852bc73e95a4edb09444f8d6f491dce148c80ccc9c25
description: To speed up the localization process, import the localized elements of one or more B2C Commerce Page Designer pages with custom jobs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Elements for Bulk Localization for Page Designer

To speed up the localization process, import the localized elements of one or more B2C Commerce Page Designer pages with custom jobs.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you import your localized elements, verify the location and existence of the files that you’re importing. For shared prerequisites and locale information, see [Bulk Localization of Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5 "Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.").

1. To create a job in Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Jobs**, and click **New Job**.
2. Click the newly created job, and click the **Schedule and History** tab. Set the necessary interval you want the job to run.
3. Click the **Job Steps** tab.
    
    This job has two steps:
    
    - FtpDownload
        
        A custom job step that downloads the localized content.
    - ImportPageLocalization
        
        The default file name that this job looks for is translation.zip. To change the file name, create an additional step that renames the file based on your configuration.
4. To run the job manually, click **Run Job**, or coordinate with your merchandisers and localization team to schedule it.

#### See Also

- [Bulk Localization of Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5 "Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.")
- [Export Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5 "To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.")