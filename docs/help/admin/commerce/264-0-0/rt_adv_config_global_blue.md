---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5927416be4bb59881dcd02db6063579e85ee0ce32362a1052837d36ab8bfab2b
title: Manage Global Blue Tax-Free Forms in the POS app
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_global_blue.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84df99e02478a620a1f5b979c729506b538952bc6de3c50dcb7126564d28753a
description: Create and print tax-free forms for eligible customers at checkout by using Global Blue in the POS app.
products:
  - Commerce
release: "264"
---
# Manage Global Blue Tax-Free Forms in the POS app

Create and print tax-free forms for eligible customers at checkout by using Global Blue in the POS app.

Global Blue is available on iPads and iPhones for app builds 11.7.1 and later. Global Blue doesn't support offline mode.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note You must have an active Global Blue account. POS can’t create forms until you contract with Global Blue and complete the Global Blue setup. For help with submitting a support case to Global Blue, contact your Customer Success Manager (CSM) or Salesforce Account Executive (AE).

## Country Support

Point of Sale supports these countries for Global Bue integration:

- Austria
- Belgium
- Denmark
- Finland
- France
- Germany
- Netherlands
- Sweden
- Switzerland

## Known Issues & Restrictions

- For split returns with a new sale, the confirmation page doesn’t always refresh the tax-free form status after you void a form. To verify the status, open the original order in Order History.
- After you issue or void a tax-free form, order details can show the previous status until you reopen the order from Order History.
- The POS checks for duplicate tax-free forms only during the current session in the POS. The POS doesn’t detect forms issued earlier or on another device until it refreshes the order data. For example, when you reopen the order from Order History.

- **[Configure Global Blue in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue_config_cms.htm&release=264.0.0&type=5)**  
    To issue tax-free forms in the POS app, integrate Global Blue in Point of Sale CMS.
- **[Configure Order Confirmation Actions for Tax-Free Forms](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue_order_confirm_layout_actions.htm&release=264.0.0&type=5)**  
    To issue, print, and void a tax-free form in the POS, add actions to the Order Confirmation layout.

#### See Also

- [_Salesforce Help:_ Configure Global Blue in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue_config_cms.htm&release=264.0.0&type=5 "To issue tax-free forms in the POS app, integrate Global Blue in Point of Sale CMS.")
- [_Salesforce Help:_ Configure Order Confirmation Actions for Tax-Free Forms](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue_order_confirm_layout_actions.htm&release=264.0.0&type=5 "To issue, print, and void a tax-free form in the POS, add actions to the Order Confirmation layout.")