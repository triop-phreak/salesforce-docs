---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58587711f2b7913bafa992d2cb16dd72cd3fa73f4d50630383db42391bc6e28c
title: Applying Product Filters to Ad Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_applying_product_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_applying_product_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b7c14e6fca5716667bb4697412cf349a1f3bb747720e04cbd06caa5d0395dfe
description: The GetCachedProducts element in Vlocity Integration Procedures (VIP) call an Apex class that fetches products corresponding to media types, and is stored inside the platform’s cache. You can apply filters to the products so that the required products are fetched for the media types.
products:
  - Media
release: "264"
---
# Applying Product Filters to Ad Products

The GetCachedProducts element in Vlocity Integration Procedures (VIP) call an Apex class that fetches products corresponding to media types, and is stored inside the platform’s cache. You can apply filters to the products so that the required products are fetched for the media types.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS AND USER PERMISSIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

You can apply filters to the list of products coming from VIPs by using these methods:

- Enable the isProductFetchServerEnabled custom setting in your Advertising Sales Management org. When you enable this setting, the flow follows the steps in the Vlocity Integration Procedures (VIPs) used before the Spring '24 release. See [Enable the isProductFetchServerEnabled setting](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_isproductfetchserverenabled_custom_setting.htm&release=264.0.0&type=5 "Create the isProductFetchServerEnabled custom setting and enable it for the optimized Fetch Products feature to work in your Advertising Sales Management org along with Industries CPQ.").

- **[Customize Integration Procedure Settings to Apply Filters to Products (Recommended)](https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_integration_procedure_settings_to_apply_filters_to_products.htm&release=264.0.0&type=5)**  
    To apply filters to the list of product coming from the Vlocity Integration Procedure (VIP), add custom settings in the VIP for the Digital, TV, and Print media types.