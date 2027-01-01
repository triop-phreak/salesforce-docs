---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35070a45c881952ec0c09bb8215016e85b9a04180c38609cd41b3f4c2c3067a6
title: Inventory Replenishment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1615996d8cba4cc1864072205d80b19b1f33376136bc16f578b68ab0d4bcf854
description: Prevent stockouts, ensure consistent product availability, and cultivate customer trust with a reliable, streamlined inventory replenishment process. Manage inventory replenishment policies to define how product items are restocked, where they're restocked from, and by how much they're restocked. Periodically run an automated inventory replenishment to trigger replenishment when stock levels drop below predefined thresholds—all without manual inventory checks.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Replenishment

Prevent stockouts, ensure consistent product availability, and cultivate customer trust with a reliable, streamlined inventory replenishment process. Manage inventory replenishment policies to define how product items are restocked, where they're restocked from, and by how much they're restocked. Periodically run an automated inventory replenishment to trigger replenishment when stock levels drop below predefined thresholds—all without manual inventory checks.

### Required Editions

Inventory replenishment policies can trigger based on Quantity On Hand, Quantity Available, or any custom numeric field on the Product Item entity. Quantity Available accounts for unusable stock, such as damaged, expired, lost, or other configured types. When you use Quantity Available as the replenishment basis, unusable stock is automatically excluded when determining how much to reorder, helping you maintain accurate inventory levels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Watch this video to understand how you can effectively manage inventory replenishment to ensure product availability.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/play_btn.png)Inventory Replenishment.](https://salesforce.vidyard.com/watch/F6Cf7XgDJLa1e27XNuCoty)

- **[Inventory Replenishment Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_workflow.htm&release=264.0.0&type=5)**  
    Monitor inventory levels, use an automated inventory replenishment process, and manage product requests across inventory locations.
- **[Inventory Replenishment Setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_setup.htm&release=264.0.0&type=5)**  
    Set up and configure Inventory Replenishment to automate the replenishment of product items based on inventory replenishment policies. Turn on Inventory Replenishment in Setup, and grant users the required permissions. Build an automated inventory replenishment process by using a predefined flow and a predefined batch job definition.
- **[Managing Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_use.htm&release=264.0.0&type=5)**  
    Inventory managers track inventory levels, establish inventory replenishment policies, and manage the requests for products across inventory locations. Inventory replenishment policies define how product items are restocked when they reach a minimum stock level. Automated replenishment processes determine the product items to be restocked based on the replenishment policies. The policy with the most closely matching combination of product and location applies to a product item.