---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9f547f792cf3fd804287d70fe48a59c13fae41c772a2525e42302f058a6d706
title: Cap Safety Stock
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_safety_stock_cap.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_safety_stock_cap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f414880b43ebd0716817e7a41e427b615c76b3afbf64afc4d1e2660e9fea1658
description: Safety stock acts as a buffer to control a location’s inventory and reduce the risk of running out of stock. Although safety stock works on a location level, it aggregates up to the group level and can impact other locations in the group. A safety stock quantity that exceeds a location’s on-hand stock can limit the available stock across the network when it aggregates to the group. Prevent underselling by capping your safety stock to prevent it from exceeding on-hand counts.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Cap Safety Stock

Safety stock acts as a buffer to control a location’s inventory and reduce the risk of running out of stock. Although safety stock works on a location level, it aggregates up to the group level and can impact other locations in the group. A safety stock quantity that exceeds a location’s on-hand stock can limit the available stock across the network when it aggregates to the group. Prevent underselling by capping your safety stock to prevent it from exceeding on-hand counts.

Safety stock caps apply to existing inventory counts within the service and to future inventory updates. If you enable safety stock caps after importing your inventory, the location-level safety stock adjusts to the on-hand amount for each product at each location. Enabling safety stocks to an existing inventory is a resource-intensive process. We recommend enabling the feature only after you’ve considered all potential impacts of bulk-editing safety stock.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/inv_omnichannel_inventory/images/om_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, find and select **Omnichannel Inventory**.
3. Enable **Location Aggregation Safety Stock Cap**.
    
    Because of the resource-intensive nature of enabling safety stock caps, you can’t manually disable the feature after you’ve enabled it. To disable safety stock caps, contact Salesforce Customer Support.