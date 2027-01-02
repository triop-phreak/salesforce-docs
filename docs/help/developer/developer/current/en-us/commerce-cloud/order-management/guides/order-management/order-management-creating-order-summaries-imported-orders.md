---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4739f6387842e8157d7b4be0e8fc3b89cd93ba87e9e949393a17bedde36d336
title: Creating Order Summaries for Imported Orders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-creating-order-summaries-imported-orders.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-creating-order-summaries-imported-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81b237096a1cea7352e6b50dd5b23292de85f55d07ab6eb0dc0a805b29e98a95
products:
  - Salesforce Order Management
---

# Creating Order Summaries for Imported Orders

You can create order summaries for imported orders in a few ways.

For details about each method, see the corresponding developer guides. To learn about using different types of flows, see the [Salesforce Flow Developer Center](https://developer.salesforce.com/developer-centers/flow).

|Method|Pros|Cons|
|------|----|----|
|Flow triggered by a platform event|<ul><li>Simple to implement</li><li>Asynchronous transaction separate from order creation improves performance</li></ul>|<ul><li>No parallel execution; orders processed one at a time</li><li>No control of timing</li><li>Asynchronous execution requires complex error handling</li></ul>|
|Flow triggered by a record change (Order Status: Draft → Activated)|<ul><li>Simple to implement</li><li>Allows a multithreaded approach for creating order summaries in parallel with orders</li><li>A Composite API call can create an order and order summary in the same transaction, allowing simpler error handling; for example:<ol><li>Create the Order record and set its Status to **Draft**.</li><li>Create the supporting records, such as order items and order delivery groups.</li><li>Change the order’s Status to **Activated**. That triggers the Create Order Summary flow to run on that order.</li></ol></li></ul>|<ul><li>When the order and order summary are created in the same transaction, and the order summary fails, the order also fails</li><li>Large transactions</li><li>Lowest performance method</li></ul>|
|Apex triggered by a platform event|<ul><li>Asynchronous transaction separate from order creation improves performance</li><li>Allows a multithreaded approach for creating order summaries in parallel with orders</li><li>Best performance method</li></ul>|<ul><li>No control of timing</li><li>Asynchronous execution requires complex error handling</li></ul>|
|Scheduled Apex job|<ul><li>Allows controlled batch execution</li></ul>|<ul><li>Subject to Apex limits on the number of records processed</li><li>Requires programmatic identification of the orders to process</li><li>Runs even when no orders need processing</li></ul>|
|Direct calls to API resources|<ul><li>Allows external control</li><li>Some clients allow parallel processing</li></ul>|<ul><li>Subject to API call limits</li><li>Requires external app design, authentication, and so on</li></ul>|

