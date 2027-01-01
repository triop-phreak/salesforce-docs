---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b19eb4dc8bc691c7741e00a3d993d086511b6b5bca55b2d06f52d723c1f80d7d
title: View Store Pricing in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_view_store_pricing_in_retail_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_view_store_pricing_in_retail_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd5e72a99e3d9c96d1a6c0eecfca3aa26ff9cb4ce7437cc02d7208c3600571fb
description: See a store's price and related prices, such as list and sales prices, in the Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# View Store Pricing in Point of Sale

See a store's price and related prices, such as list and sales prices, in the Point of Sale CMS.

In CMS, you can view the store's price and its related prices (list price, sales price, and so on) in two ways: through a price lookup report or through inventory adjustments.

## Price Lookup Report

Go to **Store Management > Reporting and Analytics > Price Lookup Report**. For details on managing the report, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_prince_lookup_report.htm&release=264.0.0&type=5 "View a consolidated list of products in Point of Sale to determine prices at store and product levels.").

## Inventory Adjustment

Go to **Inventory > Inventory Adjustment**. Select a store and access the product's details by clicking on the ellipses (vertical three dots). The product's prices will be listed under the **Price** section.

## Offline Pricing

If [offline pricing](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_hierarchy_of_store_pricing.htm&release=264.0.0&type=5 "Determine how prices are calculated based on store, store group, sales price, and list price in Point of Sale CMS.") is enabled, the offline product feed will include store-specific prices. These prices are determined by the **Enrich store pricing to product.** setting. If this setting is configured to 'STORE\_GROUP\_LEVEL' or 'BOTH', the app will display the store group price.

## Historical Pricing

If full or delta feeds for store groups are uploaded and scheduled through a job, this job executes hourly. It updates the product's store historical prices by selecting the lowest value from the store group price, store price, sales price, and list inventory price for the time frame defined in the retailer's properties (default is five days).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Historical prices aren't connected to the **Enrich store pricing to product** setting.