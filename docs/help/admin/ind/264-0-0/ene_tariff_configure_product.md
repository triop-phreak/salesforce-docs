---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2df5c393b18f40abbd2aa9b2dabad85e051c2dedbe2d6378c6530a0ae5f728ed
title: Configure the Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_tariff_configure_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_tariff_configure_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0d2f92a2a278567ec6a7ccafc2c1e20243ba52a457b1aa5e333a74c88ec60e4
description: Configure the Product Details Config CSV, set up and activate the Service ProductConfigDT decision table, and upload the ServiceProductConfigDTCSV file.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Product

Configure the Product Details Config CSV, set up and activate the Service ProductConfigDT decision table, and upload the ServiceProductConfigDTCSV file.

Before you begin, download the [ServiceProductConfigDTCSV](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ServiceProductConfigDTCSV.zip) file.

1. Configure **Product Details Config CSV** to drive the logic of attribute value assignment and consumption management. The CSV should contain the following fields:
    
    - **ProductCode**: Enter a code to identify the product.
    - **ProductType**: Specify whether it is a Commodity or Non Commodity product.
    - **Charge Type**:
        - **Consumption Charge**: Select for technical products with a per-unit charge.
        - **Standing Charge/Fixed Charge**: Select for products with a per-day charge.
        - **NA**: Select this for sellable products.
    
    - **Service Type**: Select the service type: Gas, Water, or Electricity.
2. Go to **Business Rule Engine**, select **Lookup Tables** and then select **New**.
3. Choose **Decision Table** and then click **Next**.
4. Select **Default** in **Application Usage**.
5. Select **Service ProductConfigDT** from the template name, which is auto-populated.
6. Add the API name **Utilities TariffComparison ProductConfig**, and then click **save and next**.
7. Select **finish** and then upload the **ServiceProductConfigDTCSV** file.
8. Wait for the upload to complete and then click **Activate**.