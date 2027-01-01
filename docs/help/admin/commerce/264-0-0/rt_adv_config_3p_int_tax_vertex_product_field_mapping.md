---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5587965e5a944dc3c1b4d698e1a8a72c27a90672a762c4dffe84c49c1ff68f9f
title: Configure Vertex Product Field Mapping for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_tax_vertex_product_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_product_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b0542c83bd03d9bb284ec230551e4eda091138e2ab3e6fd152eeea2b871ac42
description: Map the tax class attribute from your product feed to a custom field so Point of Sale can calculate taxes correctly in offline mode.
products:
  - Commerce
release: "264"
---
# Configure Vertex Product Field Mapping for Point of Sale

Map the tax class attribute from your product feed to a custom field so Point of Sale can calculate taxes correctly in offline mode.

- Modern POS App Build: 10.2.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: Yes

This task applies only if you upload products using feed files and you support both online and offline transactions. If you upload products using an API, provide the tax class using the selected custom attribute in the payload. For payload specification, refer to Point of Sale's [SwaggerHub documentation](https://app.swaggerhub.com/apis/PredictSpring1/POSAPI_SPEC/).

To support tax calculation in offline mode, use the following product feed attribute mapping to add tax type dynamically while setting up the field mapping for product feed.

1. In CMS, go to **Feeds** | **Field Mapping** | **Products**.
2. Under **Source Fields**, map the custom attribute (for example, taxClassID) that is selected for tax class from the product feed file to any unused custom attributes (for example, CustomString12).
    
    ![A graphic shows source and target fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_tax_vertex_source_fields.png)
3. Back in CMS, go to **Store Management** | **Store Setting** | **Checkout**.
4. Expand **Tax**.
5. Under **Product Field to read tax class**, enter the custom string you've previously mapped to ensuring it's case sensitive and in the camelCase format (for example, customString12).
    
    ![A form field indicates a product field name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_tax_vertex_product_fields.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note There is no need to send a separate tax class field in the product feed.

The below screenshot is an example where the tax class "GENERIC" is configured in the product feed. During offline processing, it's used to determine the tax rate. This product feed setting is required for offline processing as offline processing supports a default tax class that's configured for all store locations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Upload the product feed after these settings are complete.

![A screen displays fields and settings for field transformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_tax_vertex_field_trans.png)