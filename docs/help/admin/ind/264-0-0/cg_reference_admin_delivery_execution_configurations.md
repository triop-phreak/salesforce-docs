---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19e8cb27591ef5c9df95acd15eee10ddae3b08d007aa147521e7ab6ce0da40a2
title: Desktop App Delivery Execution Configurations (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_delivery_execution_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_delivery_execution_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0b9b62d926c536800f95c88e59b05c0424ae72c3b0d4bdf652866a342e57b5d
description: Make certain configurations on the Consumer Goods Cloud desktop app as part of the initial setup for delivery execution of tours on the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Desktop App Delivery Execution Configurations (Enhanced Model)

Make certain configurations on the Consumer Goods Cloud desktop app as part of the initial setup for delivery execution of tours on the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Track Visit Start Location and Time

To track the tour driver’s location and start time, on Visit Template, set:

- Location Capture at Start as Yes
- Capture Proceeding Time as Yes

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The app automatically updates the Actual Start Time and Start Geolocation fields on the Visit object when the tour driver starts a visit.

## Track Visit End Time and Location

- To track the tour driver’s location and end time, on Visit Template, set:
    - Location Capture at Complete as Yes
    - Capture Proceeding Time as Yes
- The app updates the Completed Date, Actual End Time, and Geolocation fields on the Visit object when the tour driver ends a visit.

- **[Configurations for Van Sales Delivery Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_tour_configurations_delivery_execution_for_mobileapp.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud out of the box ships all the relevant templates for vans sales orders such as Order Template, Order Item Template, and Inventory Transaction Template, via the demo data upload in Static Resources. When you download the demo data, you can use these out of the box templates for the van sales order. The templates are prepoulated with key fields along with the all relevant fields for the template to create an order without manually making these configurations. To customize these templates, configure these key fields on the Consumer Goods Cloud desktop app along with the relevant fields required for that template.
- **[Configurations for Delivery Documents (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&release=264.0.0&type=5)**  
    Typically, delivery documents are integrated from the external systems as orders and have the document type as delivery in the Consumer Goods Cloud desktop app. You can use the out-of-the-box templates (such as Order Template, Order Item Template, and Inventory Transaction Template) with relevant configurations for delivery, sellable return delivery, and damaged return delivery after you do the demo data upload in Static Resources. The templates are prepopulated with key fields to execute deliveries, and you don’t need to manually make these configurations. To customize these templates or create new delivery templates, configure these key fields on the Consumer Goods Cloud desktop app along with the relevant fields required for that template.