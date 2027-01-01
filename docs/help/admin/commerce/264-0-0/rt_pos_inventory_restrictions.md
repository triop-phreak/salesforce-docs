---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ba69c1d7ee04d410e16701da159746c9d6ef64b573e6a31c2bcc37a63ae088a
title: Create Product Restrictions with Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11634b39d587b87228dde37eaee65cc8f397326f8274efb6349df1965ac65651
description: Configure rules that block specific products from being sold, returned, or included in inventory processing at selected store locations.
products:
  - Commerce
release: "264"
---
# Create Product Restrictions with Point of Sale

Configure rules that block specific products from being sold, returned, or included in inventory processing at selected store locations.

Prerequisites:

- Modern POS App Build: 8.9.1 and later
- Platform Support: iPad and iPhone
- Offline Support: 11.3.1 and later

1. Go to **Store Management > Restriction Configuration**.
2. Create a restriction rule.
3. For **Restriction Type**, select whether to restrict inventory, sales, and returns.
4. Provide a descriptive name for the rule.
5. For **Restricted Products**, select a product attribute (such as SKU or style) and enter the matching value (for example, SKU = 12345). Enter values manually or import them from a CSV file using the ellipsis (three dots) menu.
6. For **Restricted Locations**, select the stores where the products are restricted. Enter values manually or import them from a CSV file using the ellipsis (three dots) menu.
7. Save your changes.

- **[Manage Inventory Restrictions in Point of Sale CMS and App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_pos_cms_flow.htm&release=264.0.0&type=5)**  
    View how inventory restrictions are managed in Point of Sale CMS and the Point of Sale (POS) app.