---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afca2768d891a279f71367fb24b4561e51cceac7567ac11d2fd0d9b8e799c0d4
title: Review Granular Replication Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_review_granular_replications.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_review_granular_replications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 033a362101c231f56a3452479df98a444c0f55f5f7444277a89e6bc1a473739a
description: Use the Granular Replication table to review past, ongoing, and upcoming granular replication jobs on your B2C Commerce site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Review Granular Replication Status

Use the Granular Replication table to review past, ongoing, and upcoming granular replication jobs on your B2C Commerce site.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication** | **Granular Replication**.

![Granular Replication table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_granular_repl_7.png)

- The Granular Replications page (1) shows granular replication processing for the last 30 days.
- Start Time (2) is the granular replication process run time.
- Publication Time (3) is when the specified updates transfer successfully to the production instance.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The duration doesn't include cache invalidation, which can take an additional 5–10 minutes.
- The Status field (4) shows Not Started for an upcoming process and In Progress for an ongoing process.
- The Initiated By column (5) identifies the user who triggered the Granular Replication update for each product, price, or content asset within that session. This rule applies whether a single user or multiple users published the items in the session.
    
    ![View product and price entries.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_granular_repl_8.png)
- To view the list of products, price table entries, and content assets (1) within a particular execution, click the link for the number of content asset entries in the Details column.

#### See Also

- [Use Granular Replication (Video)](https://salesforce.vidyard.com/watch/SwPFKZcE94jzWyxUS6G79w)