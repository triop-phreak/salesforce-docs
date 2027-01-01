---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9f244327be39a737514985cdbe5d2d7cd4f40fb37aabab9561ca389cc08914d
title: Key Concepts of DSD and Van Sales (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_keyconcepts_tour_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_keyconcepts_tour_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c16d13aba6c696631657d1ce4b4a2e8a70d0edd9733e87651abae651fc7556c
description: Direct Story Delivery (DSD) and Van Sales involve two key concepts—Tours and Route.
products:
  - Consumer Goods
release: "264"
---
# Key Concepts of DSD and Van Sales (Enhanced Model)

Direct Story Delivery (DSD) and Van Sales involve two key concepts—Tours and Route.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

Understand the activities part of a tour and route.

A route is a blueprint to create specific executable tours. A route lists customer stops in a specific sequence. A route defines the key characteristics (such as start warehouse, default user, and vehicles) for delivery, sales, or merchandising trips. Routes are mapped to warehouses with drivers, products, and vehicles.

Tours are executable trips for a specific day and the user includes tour-specific characteristics and configurations. A tour includes a list of preplanned customer visits. Delivery tours are integrated from external systems, while you can create van sales, pre-sales, and merchandising tours in the Salesforce org. A tour duration can be more of than a day.

A warehouse is the start point and the end point of a tour. A DSD or van sales driver executes tours in vehicles (trucks or trailers) with the products from the warehouse.

A typical tour covers:

- Start-of-day activities such as vehicle and safety checks, inventory checkout, time, and GPS tracking.
- Delivery execution such as van-sales orders, product delivery, cash collection, handling returns, and signatures.
- End-of-day activities such as time measurement, inventory or product audit, cash difference, and replenishment order taking.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Direct Store Delivery (DSD) and Hybrid tours don’t support

- Order quantity suggestions based on a customer's historical order data.
- Inclusion of promotions or promotional products in orders or documents.

Here’s the list of DSD user personas with their roles and responsibilities.

- DSD Driver: Starts a tour with a preloaded truck from the warehouse, delivers pre-ordered goods, collects empties, and returns to the warehouse. Tracks asset presence, checks in remaining products, and collects money at the end of the tour.
- Van Sales Rep: Checks out products for a vehicle at the warehouse. Performs a quick store audit and creates van sales orders during each visit. Picks up the products from the truck, hands them over to the customer (with an invoice), and collects money from cash customers.
- Warehouse Admin (Admin): Defines warehouse-specific tour standards, creates routes and van-sales tours for the warehouse drivers, and reviews the tours for DSD drivers.
- Warehouse Checker & Guard: Responsible for overseeing drivers loading and unloading trucks. Is the warehouse contact for drivers to document and sign products while receiving from the warehouse or leaving the warehouse. They request truck inventory audits from the drivers once a week.
- Cashier: Manages cash, checks, and receipts at a small cash point office at the warehouse. Receives payments from the drivers at the end of the tour. Oversees cash booking.

Each persona performs specific tour activities, from the start of a tour to its end.

- **[Start and End of Tour Activities (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_start_end_tour_activities.htm&release=264.0.0&type=5)**  
    Drivers perform various activities at the start and the end of the tour. You can define the start and the end of tour activities based on the tour usage. Use tour templates to configure the list of activities at the start and the end of the tour. The driver performs the start and the end of the tour activities on the Consumer Goods Cloud offline mobile app.