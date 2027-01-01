---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d064d540a459476a628b1ac94398ba0be72eb75604191baae6f3e028f9fecc7
title: Add a Sales Channel to Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_sales_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_sales_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe7011b89b5a89d92042accab037fcc42eac5f7e5b831a0e5f5a9a79542f7c71
description: Create Sales Channel records to represent the sales channels that provide orders to your org.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Add a Sales Channel to Order Management

Create Sales Channel records to represent the sales channels that provide orders to your org.

1. For each B2C Commerce Site, create a Sales Channel record in Salesforce.
2. Set the Sales Channel’s Name field to match the Site ID.
    
    In a B2C Commerce order payload, the Site ID is the `site/site-id` value.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")