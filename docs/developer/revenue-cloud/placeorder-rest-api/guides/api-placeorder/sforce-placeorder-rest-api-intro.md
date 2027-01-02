---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21685f376ab624300d087267ff52a3c582c57e6f4e62d713dd4a4c912ba6e0c1
title: Place Order REST API Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-intro.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7fbc135913d0ef16e8fee5a7669b54554f3be032480d44d062b4370060cd939
products:
  - Revenue Cloud
---

# Place Order REST API Developer Guide

Access your organization's order and contract data programmatically with the Salesforce Place Order REST API.

The Salesforce Place Order REST API is a composite API that gives programmatic access to contract, order, and order product data, as well as child custom object data of contracts and orders in Salesforce. With this composite API, you can create contract, order, order product, and custom object records in a single call. Any organization that has orders and API enabled can use the Place Order REST API.

Use the Place Order REST API, a REST-based composite application programming interface, to:

-   Add orders to a new or existing contract, and add order products to those orders.
-   Add order products to a new or existing order.
-   Add custom objects to a new or existing contract or order.
-   Retrieve order records under a given contract, plus those orders’ custom objects and order products.
-   Retrieve order product records under a given order, plus custom object records under the order and its order products.
-   Retrieve a filtered list of orders under a given contract or order products under a given order.

