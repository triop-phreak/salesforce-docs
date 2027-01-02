---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc3cf16a7aad89291ba60500c3f46911cebadb3631ebd7589b0bfe7d7bfe7732
title: Lookup Inventory on PDP via SPIs in Point of Sale
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/inventory-lookup-on-pdp-via-spis.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/inventory-lookup-on-pdp-via-spis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d02328218fb777cd391befb113c4ee2ff91468ac30106992e9404a3c7960fb71
products:
  - Retail
---
# Lookup Inventory on PDP via SPIs in Point of Sale

Use one of two SPIs for the POS Product Detail Page (PDP) to get inventory information from an external system.

One SPI, the Inventory Overview Widget, allows merchants to populate nearby inventory via an SPI (versus using Salesforce inventory records). For details, see [checkInventoryOverview](https://developer.salesforce.com/docs/commerce/retail-cloud/references/inventory-spi?meta=checkInventoryOverview).

The second SPI, Inventory by ZIP code, allows associates to receive inventory information (as a descriptive string) based on a delivery ZIP code. These methods are ideal for merchants who have an external Controller of Record (COR) and don’t want to store inventory data with Salesforce. For details, see [checkInventoryAvailability](https://developer.salesforce.com/docs/commerce/retail-cloud/references/inventory-spi?meta=checkInventoryAvailability).

For a complete list of Point of Sale APIs, SPIs, and webhooks, refer to [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).
