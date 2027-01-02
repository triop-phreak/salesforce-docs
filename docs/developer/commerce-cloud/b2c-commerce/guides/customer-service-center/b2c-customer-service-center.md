---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64cffea643aee2e6326d9a9a91a20aecb7bf3b5a3949b36188073921626f9466
title: Customer Service Center
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-customer-service-center.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-customer-service-center.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f78cac164462b4e83735ae87d22372832ce9fc9519f440861694f99c63cabe
products:
  - B2C Commerce
---
# Customer Service Center

The Customer Service Center module lets you create and search for orders and customers as well as view order and some customer data. You can also customize Customer Service Center behavior and appearance to meet your business needs.

**note:** Customer Service Center is turned off by default. All users (including administrators) must have permissions set in Business Manager to be able to use the Customer Service Center module.

Depending on your permission, this module lets you:

- Search for orders
- Create orders, including:
  - Adjust prices on individual items, shipping cost, or entire orders
  - Enter coupon code to apply to a new order
  - Specify shipping and billing address
  - Search for products and refine the quantity in an order
- Search for customers
- Create customers
- Create an order for a customer
- View a customer's orders
- View and modify customer data

Customize Customer Service Center to modify the behavior and appearance of its business logic and user interface.

- Business logic, through Shop API hooks. For example, payment processing or hosted payment pages customization
- Areas of the CSC UI by modifying the JSON for those areas in Business Manager

Use existing B2C Commerce capabilities and integrations in Customer Service Center using B2C Commerce Soap APIs and Open Commerce API (OCAPI) hooks. For example, Payment Service Providers and Order Calculation.
