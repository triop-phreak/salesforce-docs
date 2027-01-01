---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 450955331af25917e1469771f2f6d90bcc3754ac43d00559ab1d102f55fc9382
title: How Does Vehicle Inventory Search Work in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bd2a01dc6a454c2c4c79a9d1c23ad04ab2b0f0f9189440f856f55b83fb956a7
description: Powered by the Automotive Cloud data model, the vehicle inventory search framework helps your users find vehicles and plan inventory better. Users can search based on criteria such as location, model, distance range, fuel type, transmission type, color, and more. By analyzing the results, users can get visibility into their dealer’s inventory.
products:
  - Automotive
release: "264"
---
# How Does Vehicle Inventory Search Work in Automotive Cloud

Powered by the Automotive Cloud data model, the vehicle inventory search framework helps your users find vehicles and plan inventory better. Users can search based on criteria such as location, model, distance range, fuel type, transmission type, color, and more. By analyzing the results, users can get visibility into their dealer’s inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Watch this video to understand how you can set up Criteria-Based Search and Filter for your sales and inventory managers.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/resources-global/_corporate/images/play_btn.png)Learn About Vehicle Inventory Search in Automotive Cloud](https://salesforce.vidyard.com/watch/Px9MCbjqLPuTwHyCNMhm8j).

The inventory data is spread across multiple objects in Automotive Cloud. While all objects are searchable on their own, there’s no single object that combines fields from multiple objects, and data from multiple records.

The Vehicle Searchable Field object combines key fields from the following objects.

- Vehicle
- Vehicle Definition
- Product
- Product Item
- Serialized Product
- Location
- Account

All vehicles that aren’t sold to customers and are located at different dealer locations or manufacturing locations qualifies as inventory in Automotive Cloud.