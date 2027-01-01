---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3371a59884d9e8cfd53727d457cf978f28590b0e5585ff80d4d5d3facbbf730
title: Configure Point of Sale Data Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c35a2d735bc9230f9f83af5a7e6f64a24154bfc667e8e24fc96eb76e07154584
description: Point of Sale data feeds streamline data integration, ensuring your retail operations run on accurate and up-to-date information. Configuring data feeds involves managing feeds and setting field mappings, so you can customize the flow of information. Refer to the feed file specifications to ensure data integrity and compatibility with the Point of Sale platform. By configuring data feeds properly, you gain better visibility into your retail business and optimize decision-making.
products:
  - Commerce
release: "264"
---
# Configure Point of Sale Data Feeds

Point of Sale data feeds streamline data integration, ensuring your retail operations run on accurate and up-to-date information. Configuring data feeds involves managing feeds and setting field mappings, so you can customize the flow of information. Refer to the feed file specifications to ensure data integrity and compatibility with the Point of Sale platform. By configuring data feeds properly, you gain better visibility into your retail business and optimize decision-making.

- **[Manage Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage.htm&release=264.0.0&type=5)**  
    Configure Point of Sale data feeds to manage and schedule the transfer of product, pricing, and inventory data. Managing feeds ensures accurate data synchronization between systems, such as exporting documents in CMS. You can manually run feeds, schedule them for automated updates, and implement multi-region feeds for global operations. You can also monitor feed pipelines and logs to identify and address any issues, and configure and manage export jobs for efficient data delivery.
- **[Set Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps.htm&release=264.0.0&type=5)**  
    Set Field Mappings in Point of Sale CMS to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.
- **[Review Feed File Specifications](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs.htm&release=264.0.0&type=5)**  
    Use data feeds to import and update critical product, inventory, pricing, and store data in Point of Sale. Data feeds include detailed specifications and examples, such as ASN, category, notification, and POS register feeds. Note that the POS register feed only updates existing registers and does not create new ones. You can also manage product bundles, inventory, promotions, store associates, and tax rates using data feeds. With data feeds, you can ensure your Point of Sale data is accurate and up-to-date, which leads to improved sales and customer satisfaction.