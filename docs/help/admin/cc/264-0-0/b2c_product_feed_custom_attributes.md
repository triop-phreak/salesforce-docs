---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8809e224c7c9d9aa920946f78b4266f14259069522bacf9fd1cb31fb4f2d72
title: Use Custom Attributes in Product Feed Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_feed_custom_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_custom_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b6cabd6763bbb96f0ca00e6bdfa2af4891babf426772c33cf43caa01c1e3c1
description: Map custom product attributes to product feed fields when the default B2C Commerce standard attributes don't meet your needs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use Custom Attributes in Product Feed Mappings

Map custom product attributes to product feed fields when the default B2C Commerce standard attributes don't meet your needs.

Before you map custom attributes, ensure that:

- The custom attributes are defined in your product catalog.
- The custom attributes are part of an attribute group. Otherwise, they don't appear in the dropdown.
- The custom attributes have accurate values populated for all your products.

Use custom attributes to send specialized product data to the channel partner that isn't available in standard B2C Commerce attributes. For example:

- Material or fabric composition for apparel
- Technical specifications for electronics
- Nutritional information for food products
- Custom brand or manufacturer fields

You can identify custom attributes by the `c_` prefix in their names (for example, c\_material).

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **AI & Social Integrations**, and then select your channel (**OpenAI** or **Google**).
2. Click **Catalog**.
3. In the field-mapping table, locate the feed field you want to map to a custom attribute, and click **Override** next to the field.
4. In the **Select SFCC Field** dropdown, scroll to find your custom attribute or type the attribute ID to search.
    
    Custom attributes appear with their `c_` prefix. For example, a custom material attribute appears as c\_material.
5. Select the custom attribute.
    
    To restore the default mapping, click **Reset.**

The custom attribute is now mapped to the feed field. When B2C Commerce generates the feed, it retrieves the value from your custom attribute for each product.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Example

- Map c\_fabricComposition to material to include detailed fabric information like "60% Cotton, 40% Polyester".
- For the OpenAI feed, set return\_deadline\_in\_days to a constant value like `30` to specify your return window.
- For the Google feed, set custom\_label\_0 to a constant value like `Seasonal` to segment products for reporting and bidding.

#### See Also

- [Product Feed Field Reference for OpenAI](https://help.salesforce.com/s/articleView?id=cc.b2c_openai_feed_default_mappings.htm&release=264.0.0&type=5 "Reference information for the product feed fields used with OpenAI, including required fields, optional fields, and their default mappings to B2C Commerce attributes.")
- [Product Feed Field Reference for Google](https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_default_mappings.htm&release=264.0.0&type=5 "Reference information for the product feed fields used with Google, including required fields, optional fields, and their default mappings to B2C Commerce attributes.")