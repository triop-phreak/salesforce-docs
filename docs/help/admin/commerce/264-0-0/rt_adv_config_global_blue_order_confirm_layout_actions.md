---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aab47831e51d5853ee0e144abae57b70042c8181d9fcb613f99e127aba94873
title: Configure Order Confirmation Actions for Tax-Free Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_global_blue_order_confirm_layout_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue_order_confirm_layout_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b5351495ace5dee516ea509d569a94cfe641cf57b83ed0c1bb82b72e3132831
description: To issue, print, and void a tax-free form in the POS, add actions to the Order Confirmation layout.
products:
  - Commerce
release: "264"
---
# Configure Order Confirmation Actions for Tax-Free Forms

To issue, print, and void a tax-free form in the POS, add actions to the Order Confirmation layout.

1. Go to **Layouts** | **Layout templates** | **Order Confirmation**.
2. Create or edit an existing layout.
3. Add these deep links:
    1. To issue the form, add **Issue Tax-Free Form**.
    2. To print the form, add **Print Tax-Free Form**.
    3. To void the form, add **Void Tax-Free Form**.
4. To show the form status, add the PS Tag **:ps\_tax\_free\_form\_status.L**.
5. Save your changes.
6. Open the POS app and complete a sales transaction. If the order qualifies, tap **Issue Tax-Free Form**on the Order Confirmation page to open the Global Blue web view. Enter the customer’s passport details and product classification information, submit the form, and then print the form on A4 or as a thermal receipt. ![A screen displays options for Global Blue integration in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_global_blue_order_confirm_layout_actions.png)

#### See Also

- [_Salesforce Help:_ Manage Global Blue Tax-Free Forms in the POS app](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue.htm&release=264.0.0&type=5 "Create and print tax-free forms for eligible customers at checkout by using Global Blue in the POS app.")