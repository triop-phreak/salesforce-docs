---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd89e4a8041b511947c1322621c5b038523dec8ff91c7b3868ddf0c8c79cbf75
title: Manage Anonymous Consumer Journeys by Using Consumer Sales Business APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_anonymous_consumer_journeys_by_using_consumer_sales_business_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_anonymous_consumer_journeys_by_using_consumer_sales_business_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718b4a6602c41c7e563370426865390c2d5462d5cd3f5d5396d76ef65676ded1
description: To offer a seamless and consistent customer management experience for business-to-consumer (B2C) engagements, integrate Consumer Sales with Revenue Cloud for Communications. This integration helps for effective management of cart-based journeys for residential and small business unauthenticated end users that have an integration user profile.
products:
  - Communications
release: "264"
---
# Manage Anonymous Consumer Journeys by Using Consumer Sales Business APIs

To offer a seamless and consistent customer management experience for business-to-consumer (B2C) engagements, integrate Consumer Sales with Revenue Cloud for Communications. This integration helps for effective management of cart-based journeys for residential and small business unauthenticated end users that have an integration user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud - Advanced</td></tr></tbody></table>

Connect REST APIs give your admins a streamlined, industry-specific interface for every phase of the sales journey. The API-first Cart-to-Asset experience provides a ‌digital experience for anonymous shoppers. An anonymous shopper with an integration user profile can effortlessly find, configure, and purchase products in a consumer-friendly experience.

After the admin configures the integration user profile for the guest user with API only access, system integrators can integrate business APIs with external systems. The APIs show customers the product with pricing information instantly based on the selected configuration that they can add to their cart. After the products are added to the cart, the checkout process converts this cart into an order.

## App Usage Assignment

When a user with the Consumer Sales User permission set creates a WebCart with the Consumer Sales type, the system generates an AppUsageAssignment record. The system links this record to the cart by using the cart ID and tags it with the Consumer Sales app usage type.

This assignment propagates to subsequent orders and assets. The Consumer Sales app usage type is required for the Product Configuration API, Place Sales Transaction API, and Create Order API to function correctly with the ConsumerSalesContext context definitions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)

Important If you create an order manually in the org, you must handle the App Usage Assignment appropriately before triggering any APIs.

## Consumer Sales Business APIs

Explore the comprehensive reference library of business APIs for Consumer Sales.

Product List API

Use the Product List API to provide customers with a list of products that are eligible for customer carts. The API gets the list of products for a specified catalog, category, or subcategory, so that the user can start their shopping journey.

For example, a user visits the Home Internet page of Global Corp website to search for fiber internet plans available in their area. The website invokes the Product List API to retrieve and show specific fiber internet plans, such as Fiber Starter (100 Mbps), Fiber Plus (500 Mbps), and Gigabit Pro (1Gbps) that are eligible for new customers based on the user's search criteria.

**Get Promotion Details API**

Use the Get Promotion Details API to retrieve comprehensive information for a specific promotion. The API provides detailed data including formatted terms and conditions in rich text, specific start and end dates for validity, and the precise criteria a customer must meet to qualify for the offer.

For example, when a user views the 15% off all accessories deal, the API instantly populates a modal with comprehensive details, such as the requirement to purchase at least two accessories, the December 31st expiration date, and the exclusion of Apple products. This ensures the user understands the exact qualifying criteria and legal terms before proceeding.

**Get Eligible Promotions API**

Use the Get Eligible Promotions API to retrieve and display active promotions that apply to specific products. The API helps customers identify relevant savings while they search for items or view product details.

For example, a user searches for the iPhone 17 on the Global Corp website. The website invokes this API to identify all active offers linked to that specific model. The page then displays relevant promotions, such as accessory bundles at no additional cost, ensuring the customer sees all applicable discounts for their chosen product.

Product Details API

Use the Product Details API to provide customers with product details, such as attributes, hierarchy, or cardinality of individual product records or ‌‌bundle-based product records, such as price, features, terms, and eligibility rules. The API gets the product details based on a specified product ID.

For example, a user on the Global Corp website selects Learn More for the Fiber Plus internet plan to get more information on the Fiber Plus internet plan. The website invokes the Product Detail API to retrieve full product details for that specific product ID. The page then shows comprehensive information, such as the $60/month price, Wi-Fi 6 Router features, and the 12-month contract terms, helping the customer make an informed buying decision.

Product Configuration API

Use the Product Configuration API to retrieve and update a product’s configuration from a configurator. This API runs configuration rules and notifies users of any violations for changes to product bundles, attributes, or product quantities within a bundle. Also, this API gets pricing details for the configured bundle.

For example, a user selects an iPhone 15 on the Global Corp website and selects the 256GB Storage attribute and Device Protection Insurance add-on. The website invokes the Product Configuration API to validate the configuration in real time. The API makes sure that the selections are compatible, preventing the customer from selecting conflicting options, and updates the total price to include the storage upgrade and monthly insurance premium.

Place Sales Transaction API

Use the Place Sales Transaction API to place a sales transaction with integrated pricing and configuration, and manage the transaction throughout its lifecycle. This API enables users to create, configure, price, and tax a cart or an order efficiently. It offers significant performance and scalability by managing the state of the shopping session.

For example, a user has finalized their customized Fiber Plus plan and clicks add it to the cart. The website invokes the Place Sales Transaction API to create a persistent cart and store the product configuration. The API calculates the subtotal, including taxes and discounts, and updates the cart icon to show 1 item. This ensures the customer's selections are reserved as they continue shopping or move to checkout.

Create Order API

Use the Create Order API to create an order from a cart ID or context ID. When you provide both the inputs, the cart ID takes precedence. This API runs in sync mode to support only one order.

For example, a user adds the products to the cart and enters their payment information on the Global Corp website and submits the order. The website invokes the Create Order API to convert the active cart into an order record. The API locks the pricing, generates the service contract, and assigns an order number, such as Order #1234. Simultaneously, the system triggers downstream processes, such as generating a work order for a technician to install the service.

#### See Also

- [Developer Guide: Communications, Media, Energy & Utilities Guide](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/consumer_sales_in_rev_cloud_for_comms.htm)