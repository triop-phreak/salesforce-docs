---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9516248bfcbc46463ffdd5d56db7b57c0ea8c66371f045624e8dc3e975e46fd
title: Print Tariff Surcharges on Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_tariff_surcharges_print.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_print.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4a6a690e92a39f6603954897fdc31cf10d75400bd8e4813bee6d8d276b952b2
description: Configure Point of Sale CMS to show tariff surcharges on printed receipts.
products:
  - Commerce
release: "264"
---
# Print Tariff Surcharges on Receipts

Configure Point of Sale CMS to show tariff surcharges on printed receipts.

1. In CMS, go to **Layouts** | **Layout Templates** | **Print Receipts**.
2. Create or edit an existing receipt template.
3. Hover over the Summary section and click ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_tariff_surcharges_print_pencil_icon.png)(1).![The pencil icon in the summary line of the print receipts layout, highlighted with the number 1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_tariff_surcharges_print_summary.png)
4. In the Edit Receipt Section window, right-click and select **Add row above** or **Add row** below to insert a new row.
5. Select PS Tags and search for tariff.
6. Select :ps\_o\_tariffs from the results.![The CMS shows the edit receipt section with the line adding the tariff charge tag highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_tariff_surcharges_print_tag.png)
7. Set and save your changes.

#### See Also

- [_Salesforce Help:_ Managing Tariff Surcharges in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges.htm&release=264.0.0&type=5 "Manage tariff surcharges in the POS app so merchants can consistently apply them and shoppers have a clear understanding of the impact on their purchases. The POS dynamically calculates the tariff based on the order subtotal and updates the amount as items are added or removed. The tariff appears as a separate charge, distinct from the subtotal and tax.")
- [_Salesforce Help:_ Configure Tariff Rates in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_configure.htm&release=264.0.0&type=5 "Set a percentage-based tariff rate in Point of Sale CMS to apply at the order level during checkout.")