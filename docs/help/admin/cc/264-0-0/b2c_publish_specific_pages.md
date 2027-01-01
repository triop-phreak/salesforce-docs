---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d395fdd0a07e0e188a91dcdc0ebc836220fd8d506363e876fdcaee75060f7689
title: Publish Specific Page Designer Pages with Granular Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_publish_specific_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_publish_specific_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f90f5629daacebef4c017b98bfd6f983c0efbea310487133dae73efbaad3a63
description: Run small, targeted replications of Page Designer pages multiple times a day, without the expense and complexity of a full data replication. Before you start, turn on granular replications and organize the pages that you want to replicate into a content library asset folder.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Publish Specific Page Designer Pages with Granular Replication

Run small, targeted replications of Page Designer pages multiple times a day, without the expense and complexity of a full data replication. Before you start, turn on granular replications and organize the pages that you want to replicate into a content library asset folder.

Prerequisites:

- Turn on granular replications.
- Assign Page Designer pages to a content asset library folder.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Content** | **Library Folders**.
2. Select the parent library folder that you assigned the Page Designer pages to.
3. Select the child library folder that you assigned the Page Designer pages to, if applicable.
4. Find the Page Designer pages that you want to replicate.
    
    ![Folder Content page with a Page Designer page highlighted and a Publish icon in its row](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_publish_specific_pages.png)
5. Publish your changes.

#### See Also

- [Set Up Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_granular_replication_for_your_site.htm&release=264.0.0&type=5 "Turn on granular replication in your staging and production B2C Commerce instances, and give merchandisers permission to publish individual objects.")
- [Organize Page Designer Pages in Folders](https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_folders.htm&release=264.0.0&type=5 "Assign B2C Commerce Page Designer pages to one or more content library folders.")
- [Use Granular Replication (Video)](https://salesforce.vidyard.com/watch/SwPFKZcE94jzWyxUS6G79w)