---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d08347bfbac7bf26a3c67c789af719018b0967f283271f0b427b2564757de3
title: Industries CPQ Key Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_industries_cpq_key_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_industries_cpq_key_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c663c8f93d2bd28e26aa057be335c3ea5b2ae820f1ba0b880a6ec49f55e3c2f5
description: Industries CPQ boosts Salesforce’s Opportunity, Order, and Quote processing with specialized features that guarantee accuracy and efficiency. By streamlining workflows and automating complex tasks, it significantly enhances the productivity of sales teams.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Industries CPQ Key Features

Industries CPQ boosts Salesforce’s Opportunity, Order, and Quote processing with specialized features that guarantee accuracy and efficiency. By streamlining workflows and automating complex tasks, it significantly enhances the productivity of sales teams.

## Implement Asset-Based Ordering

- Allow precise product selection, pricing, and configuration.
- Ensure quoted solutions meet customer requirements.
- Enable assembling products based on attributes.
- Facilitate opportunity forecasting.
- Support shopping cart interactions.

## Utilize conversion capabilities

- Seamlessly convert opportunities to quotes.
- Convert quotes to orders.
- Transform orders to assets.
- Convert assets to orders.
- Transform assets to quotes.

## Customize interfaces, implementations, and services

- Enable selective use of components, services, and UI elements.
- Provide a unified UI to access data from Salesforce and external systems.
- Customize the interfaces, replace them, or keep your own logic.
- Choose the implementation that best fits your needs or create a new one.

## Use the Asset Viewer

Industries CPQ has an Asset Viewer in LWC from which you can view, filter, and modify assets for an account. From this viewer, you can convert assets to orders or quotes with the Cart in LWC, and you can change the assets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Asset Viewer is supported only on Flexcards.

- View, filter, and modify assets for an account using the Asset Viewer in LWC.
- Convert assets to orders or quotes with the Cart in LWC.
- Setup and install link.
- Feature parity matrix.

## Implement Rule-based order management

- Govern orders with availability, eligibility, compatibility, and pricing rules.
- Link qualifying criteria and the corresponding actions.
- Apply rules to objects such as opportunities, orders, and quotes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note For more information, see [Context Rules](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules.htm&type=5&language=en_US).

## Verify availability and eligibility

- Ensure Industries CPQ checks availability and eligibility for all products before customer selection.
- Run the availability interface during price quote generation to determine product availability at the customer's location. For example, a customer caninquire about high-speed Internet service, but their building doesn't have fiber option cabling.
- Execute the eligibility interface to confirm customer eligibility for purchase. For instance, an existing customer may not be eligible to purchase an item that’s available only to new customers.

## Utilize compatibility and validation interfaces

- Use these interfaces in Industries CPQ to enforce the purchase of required products or get recommendations for additional products.
- Define product relationships to relate products to one another.

## Apply pricing and tax calculation

- Apply pricing to the entire order using flows after availability and eligibility checks.
- Use individual pricing rules applied in sequence to generate the final price.
- Calculate and add applicable taxes following item pricing.
- Save the final pricing to the order.
- Prepare the order for subsequent order management processes.

- **[Industries Order Pricing Flow](https://help.salesforce.com/s/articleView?id=ind.comms_industries_order_pricing_flow.htm&release=264.0.0&type=5)**  
    Get the list prices for the products. Apply any special pricing that exists for the customer. Determine the final price by applying relevant promotional, product-specific, geographic, bundle, or manual discounts. Calculate and apply the tax, and then save the final pricing to the order.
- **[Industries CPQ Feature Comparison Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_comparing_key_features_of_industries_cpq_versions.htm&release=264.0.0&type=5)**  
    Each version of Industries CPQ offers unique features. Explore the features of each version to make an informed choice that best meets your needs.