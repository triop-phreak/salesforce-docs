---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9dc6fd31840898910bc7af72905c455dfc2a3abe746356a0dc5353675686eff
title: Build Your Technical Product Catalog for Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_technical_product_in_dro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_technical_product_in_dro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e41ba4496ed8453412bd714aadbfd738f430e87f37dea3c02d7cfef7c79e7afd
description: A technical product represents the items, services, or processes that enable order fulfillment to deliver a complete commercial product to your customer. A technical product lets fulfillment designers decouple front-office entities from mid- and back-office entities. To use Dynamic Revenue Orchestrator, you must configure your technical products using Product Catalog Management.
products:
  - Revenue Cloud
release: "264"
---
# Build Your Technical Product Catalog for Dynamic Revenue Orchestrator

A technical product represents the items, services, or processes that enable order fulfillment to deliver a complete commercial product to your customer. A technical product lets fulfillment designers decouple front-office entities from mid- and back-office entities. To use Dynamic Revenue Orchestrator, you must configure your technical products using Product Catalog Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you aren't familiar with creating products and product catalogs, see [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&release=264.0.0&type=5 "Product Catalog Management enables administrators and designers to create robust catalogs for any business. Accelerate your sales with personalized, browsable product offerings. Simplify complex catalog management, and ensure relevant products reach customers across all channels, from brick-and-mortar stores to ecommerce platforms and beyond.").

## Model a Technical Product

Model a technical product when:

- The packaged products are decoupled from the services and equipment provided to the customer. In this case, you can model a technical product for services and equipment.
- A technical product contains the details of order fulfillment through orchestration that CRM systems don't provide during the order capture.
- The technical product's attributes contain necessary data for fulfillment, such as specifications of RAM for a server.
- Multiple commercial products use the same fulfillment processes or systems. For example, all products in a portfolio use the same billing system to generate invoices.
- Commercial line items decompose into multiple technical products, and each component requires a different fulfillment process or system.
- Attributes of a commercial product or order are passed to different fulfillment systems, either directly or after transformation. For example, the start date of a line item is passed to the provisioning system, and the weight is passed to the shipping partner.

Don't model a technical product in these cases:

- The technical product duplicates a commercial product.
- It has information of commercial significance.
- It determines pricing during quoting or ordering.
- It changes attributes and fields during quoting or ordering.

## Scenarios to Model a Technical Product in Dynamic Revenue Orchestrator

## Fulfilling Tangible Products

Consider a scenario for fulfilling orders for servers bundled with RAM and storage as child products. The fulfillment plan can include steps that run in sequence or in parallel. For example, you can model a technical product for:

- Managing warehouse-related activities
- Managing the shipping of items
- Generating the invoice for the customer

In this scenario, you can reuse technical products when new models and variants of servers, RAM, memory, and products in similar categories are added to the commercial catalog.

## Fulfilling Non-Tangible Products

Consider a scenario for selling a suite of cloud-based productivity and collaboration tools, including email, cloud storage, word processor, and spreadsheets to businesses. In this scenario, you can model a technical product for:

- Account creation and management service
- Identity and access management provisioning service for the users
- License provisioning for each application that requires activation
- Usage-entitlement provisioning

## Fulfilling Bundled Tangible and Non-Tangible Products

Consider a scenario of a car dealer providing three years of free annual service along with vehicle insurance. In this case, you can model a technical product for:

- Dealer-specific activities such as placing orders with manufacturers, car inspections, registrations, and deliveries.
- Non-dealer activities such as providing annual servicing and warranties.

## Examples of Technical Products

Consider a scenario for fulfilling orders for office laptops. The customer understands that these laptops have specifications like 16GB RAM, 500 GB SSD storage, and uses operating system version 22.04. However, your fulfillment team needs to keep track of many more details.

When the retail order decomposes for fulfillment, you might use technical products such as:

- The physical laptop itself
- The operating system license
- Corporate user account activation
- Office productivity application licenses
- Corporate VPN account
- Antivirus protection license
- IT asset tag registration
- Laptop peripherals package

- **[Create a Technical Product](https://help.salesforce.com/s/articleView?id=ind.dro_creating_a_technical_product.htm&release=264.0.0&type=5)**  
    To create technical products in Dynamic Revenue Orchestrator (DRO), follow these instructions.
- **[Decomposition Scope](https://help.salesforce.com/s/articleView?id=ind.dro_decomposition_scope.htm&release=264.0.0&type=5)**  
    Set the decomposition scope to limit how many instances of a fulfillment order line item appear in fulfillment.