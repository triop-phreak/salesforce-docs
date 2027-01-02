---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2eadb014f5fc584d9e9850f0ad70434fa1030a17fd90184232a2ec63993871
title: Manage Orders with Point of Sale SPIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/manage-orders-with-spis.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/manage-orders-with-spis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94dc9cfd6ca4ca252b7f5e11219b06c3fa94256d345965782c1fd25b0a21ac9e
products:
  - Retail
---
# Manage Orders with Point of Sale SPIs

Configure Point of Sale SPIs to search for and retrieve orders from an external system, such as an ERP, that's the system of record for orders. Associates can look up orders and view a customer's order history in Point of Sale using data from your external system.

To use an external system as the system of record for orders, complete both tasks:

1.  [Configure the Search Order and Order Details SPIs](#configure-spis).
2.  [Turn on the new order search service](#turn-on-the-new-order-search-service).

## Configure SPIs

Create and configure two SPIs in CMS: Search Order and Order Details.

![The CMS shows details of two SPI configurations.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-orders-process-spi-order-master-config.png)

### Search Order SPI

1.  In CMS, go to **Integrations** | **Custom Connectors**.

2.  Click **Create**.

3.  For Connector Type, select **SPI**.

4.  For Endpoint Name, select **SEARCH_ORDER**.

5.  Configure the rest of the fields by referring to [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

6.  Save your changes.

### Order Details SPI

1.  In CMS, go to **Integrations** | **Custom Connectors**.

2.  Click **Create**.

3.  For Connector Type, select **SPI**.

4.  For Endpoint Name, select **GET_ORDER_DETAIL**.

5.  Configure the rest of the fields by referring to [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

6.  Save your changes.

## Turn On the New Order Search Service

- **Prerequisite:** Configure the Search Order and Order Details SPIs before you turn on the new order search service.

The **Use new order search service** setting is required when an external system is the system of record for orders. With the setting on, order search and order lookup rely only on the SEARCH_ORDER and GET_ORDER_DETAIL SPI results. Those results also populate the order history section of the customer profile.

With the setting off, Point of Sale can return orders from Salesforce data instead of your external system, even when both SPIs are configured.

1.  In CMS, go to **Store Management** | **Store Settings** | **System**.

2.  Expand **Rollout**.

3.  Turn on **Use new order search service**.
    ![The CMS shows the use new order search service flag.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-orders-process-spi-order-master-search.png)

## Known Issues & Restrictions

**Status & Returns**

Point of Sale enforces a check that prevents orders from being returned unless they have a status of Completed, Exchanged, Partially Exchanged, Fulfilled, or Partially Refunded. Orders with a status of, for example, Shipped can't be returned.
