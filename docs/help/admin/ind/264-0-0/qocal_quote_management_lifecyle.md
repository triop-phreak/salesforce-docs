---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad4dd44156293234938788e0469a81a24a507307fbea3eb0c87b521dfab3fe44
title: Quote Management Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_quote_management_lifecyle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_quote_management_lifecyle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebec8d83b8596f832881ab06a8cdf39ff7205a317452bdcdf322deea3573514f
description: Sales representatives use quotes as preliminary offers to propose products and pricing to customers. This lifecycle involves discovering products, entering quote details, and managing revisions before converting a final proposal into an order.
products:
  - Revenue Cloud
release: "264"
---
# Quote Management Lifecycle

Sales representatives use quotes as preliminary offers to propose products and pricing to customers. This lifecycle involves discovering products, entering quote details, and managing revisions before converting a final proposal into an order.

Quote synchronization automates the connection between quote line items and products in the related opportunity. Because opportunities lack support for bundles and attributes, the system transfers these elements as separate line items or one-time products. This automated update process maintains data alignment until a user terminates the link.

- **[Create a Quote](https://help.salesforce.com/s/articleView?id=ind.qocal_create_quotes.htm&release=264.0.0&type=5)**  
    Discover and price products for your customers by creating quotes directly in Revenue Cloud. These records help you organize product selections and apply pricing logic before finalizing a transaction.
- **[Considerations for Syncing Quotes and Opportunities](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_syncing_quotes_and_opportunities_in_revenue_cloud.htm&release=264.0.0&type=5)**  
    Get to know the data differences between quotes and opportunities before you sync quote line items to an opportunity. These differences determine how the quote to opportunity sync handles bundle products, attributes, and term-defined items. Review these behaviors to ensure data consistency between your quotes and related opportunities.