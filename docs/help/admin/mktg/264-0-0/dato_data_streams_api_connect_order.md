---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46bbdd1ec76b447b44fd70eb44f1b27893ddb3340c4b72e5b21b132ad544782a
title: Order Management System API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ea14d347cbabf8176530fd3e1c71f8bde063bc6758c708cfbe44e4a6016ad0d
description: Order Management System (OMS) is a central hub for handling all aspects of the order life cycle, including order capture, fulfillment, shipping, payment processing, and services.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Order Management System API Connector

Order Management System (OMS) is a central hub for handling all aspects of the order life cycle, including order capture, fulfillment, shipping, payment processing, and services.

The data stream type is ecommerce, and data lagging is 1 day.

Here is some additional information about the Order Management System API Connector:

- If your Commerce Cloud setup is connected to OMS, your Commerce Cloud data appears in Marketing Cloud Intelligence when connecting to the API.
- Intelligence pulls both order and item-level data using the order key. The order key is in the URL of the order in OMS and appears at the end. For example, …/OrderSummary/10s4L000000kFIYSAU/view
- Intelligence maps the OMS order number to a custom field named Order Number.

- **[Prerequisites for Creating an API Data Stream Using the Order Management System Connector](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_order_prereq.htm&release=264.0.0&type=5)**  
    To create an API data stream for OMS, you enable using multiple currencies. Then, when products have different currencies, Marketing Cloud Intelligence converts the currency to the currency selected in Intelligence.
- **[Create an Order Management System Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_order_create.htm&release=264.0.0&type=5)**  
    To connect your Order Management System (OMS) data to Marketing Cloud Intelligence to pull orders, fulfillment, shipping, payment processing, and more, you create an API data stream.
- **[Change or Add Fields from the Order Management System to the Connector](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_order_add.htm&release=264.0.0&type=5)**  
    If you must add or change fields, we recommend working with a custom connector for SOQL. You can use these queries and change them accordingly.

#### See Also

- [Data Model for Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_model.htm&release=264.0.0&type=5 "Marketing Cloud Intelligence pulls data from a variety of sources with different data types. Each one of these different data types has its own unique combination of dimensions and measurements. The dimensions are made up of entities that have a certain relationship, or hierarchy, between them. It’s important to maintain this relationship in Marketing Cloud Intelligence’s database, otherwise the data can get aggregated incorrectly.")