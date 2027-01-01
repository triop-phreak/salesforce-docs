---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bdad74c25571040c72afe2ca907b293433550d0c93abdb42733dfad544190dd
title: Enable Admin Settings for Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_admin_settings_b2ce.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_admin_settings_b2ce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df6bae5ee24450c1cc30e89c218aabcf6cf83e19a89e398e8815fb52926251c8
description: Order Management requires specific admin settings.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Enable Admin Settings for Order Management

Order Management requires specific admin settings.

1. From Setup, in the Quick Find box, find and select **Order Settings**.
2. Select **Enable Orders**, **Enable Negative Quantity**, **Enable Zero Quantity**, **Enable Enhanced Commerce Orders**, and **Enable Order Events**.
3. Deselect **Enable Reduction Orders**
    
    Reduction orders can conflict with Order Management change orders. If you use reduction orders elsewhere, we recommend creating an order record type for Order Management orders. Use an Apex trigger or validation rule to prevent the record type from being used for reduction orders. See [Tailor Business Processes to Different Users](https://help.salesforce.com/articleView?id=customize_recordtype.htm&language=en_US).
4. (Optional) To use orders in Salesforce while managing price books in an external platform, select **Enable Optional Price Books for Orders**.
5. Save the settings.
6. Log out of Salesforce, and log back in.
7. From Setup, in the Quick Find box, search for and select **Order Management**.
8. Activate **Order Management**.
    
    Turning on **Order Management** can take several minutes. If you don’t see the Order Management app in the App Launcher, wait a few minutes and refresh the page.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")