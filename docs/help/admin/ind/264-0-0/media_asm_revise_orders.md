---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9290dfd91d7bfd54420d972c54e98b1e712a87ab77fb6051aa7dc1ead2b82e4
title: Revise an Ad Sales Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_revise_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_revise_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f29e772ffb484f1c7f25321a5c724150d4dfd80e246208673e3c880710abdb4a
description: Learn how to revise an Advertising Sales Management order that's in the In Progress or Approved state. If necessary, you can add or delete placements or even modify the quantities of different placements in your media plan.
products:
  - Media
release: "264"
---
# Revise an Ad Sales Order

Learn how to revise an Advertising Sales Management order that's in the In Progress or Approved state. If necessary, you can add or delete placements or even modify the quantities of different placements in your media plan.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

Advertising Sales Management supports only one revision per order. If you want to revise an order more than once, the order is automatically discarded and a new one is created.

1. In your Advertising Sales Management application, navigate to the quote you want to update.
2. Click **Modify Media Plan**, and then click **Modify** when prompted.
    
    When you modify the media plan, Advertising Sales Management freezes the current order and creates a supplement order.
3. From the supplement order, click **Configure Media Plan**.
4. Use the edit icons in the grid to change the current configuration of the placements in your media plan. if required, you can also add new placements.
    
    By default, the Ad Space Size for existing placements cannot be edited. However, if you edit the existing Ad Space, then all the dependent fields will be editable.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note You can only modify the configuration for those placements in your media plan that are not past the Point of No Return. If even one product in a bundle has passed the Point of No Return, then you cannot modify the configuration for the placements in the bundle.
5. Click **Check Availability** from the quick actions menu for each placement that you create.
6. After you've made all the required changes to your media plan, and have checked the availability for each placement, click **Next**.
7. Review the media plan and click **Submit for Approval**.