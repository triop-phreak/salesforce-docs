---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d978e5e0399df1582146255c9de8b864c093b45644e5e5b02c51dbd8fd82f1fc
title: Product Selling Period Dates and CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_selling_period_dates_and_cpq_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_selling_period_dates_and_cpq_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4264bed9372bde950429e959f06b6c6b3b2c40f5655a9f218a33712459426b0
description: The Industries CPQ Cart supports product selling periods. At runtime, users can see products in the Products list and in the Cart based on the Order Start Date.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Selling Period Dates and CPQ Cart

The Industries CPQ Cart supports product selling periods. At runtime, users can see products in the Products list and in the Cart based on the Order Start Date.

![Salesforce Industries Communications, Media, and Energy logo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cme_icon.png) This topic pertains to ​Salesforce Industries Communications, Media, and Energy Fall '18 and later.

## Product Selling Period Dates and the Products List

The Products list selection pane in the Cart now displays current and future products based on the Order (or Quote or Opportunity) Start Date (**Order.EffectiveDate**).

Product selling period functionality does not override other standard controls for displaying products in the Products list. In order to display, products must be marked Orderable, Active, and have a price list entry. The price list entry **Effective From** date must be current as well.

- Current products are products with dates that are within the selling period based on the Order **Start Date** or Quote/Opportunity **CreatedDate**. Products that have reached the end of their selling period or are at their end of life date will not display in the product list and can't be added to the cart.
- Future products with a **Selling Start Date** that is later than the Order **Start Date** or Quote/Opportunity **CreatedDate** also display in the product list, and they are indicated with a green clock icon. You can hover over the icon and see the **Selling Start Date** or the product will be available. If you enter a **Fulfillment Start Date**, you can add the future product to the cart and submit the order normally. Future Dated Ordering functionality must be implemented in order to manage the fulfillment of future products.
    
    ![Example of a tooltip showing the start sell date for a product in the Product List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/product_list_psp.png)

## Product Selling Period Dates and the Cart

To support MACD and asset-based ordering ([ABO](https://help.salesforce.com/s/articleView?id=ind.comms_asset_based_ordering.htm&release=264.0.0&type=5 "An asset is a standard Salesforce object that represents an item of commercial value, such as a product or service sold by your company or a competitor, that an account or contact owns. Salesforce Industries extensions to the Asset object support special features such as discounts, bundle pricing, cancellation fees, and customer preferences.")), the Industries CPQ Cart can display current, future, past and retired products based on the Order (or Quote or Opportunity) Start Date (**Order.EffectiveDate**).

- Current and future products display in the cart normally, but future products are indicated with a green clock icon like they are in the Products list. Both can be added to the cart and configured normally.
- Past products are products that have passed their **Selling End Date** but have not passed their **End of Life** date. They are indicated by a yellow clock icon. They cannot be added to the cart or configured for new orders, but they can be configured or deleted during MACD or asset-based ordering. You can hover over the icon to see the **Selling End Date**.
    
    ![Example of a tooltip that shows the ending sell date for a product in the Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/past_product.png)
- Retired products are products that have passed their end of life date, and they are indicated by a red clock icon. In a new order, they cannot be added to the cart or configured, but during MACD or asset-based ordering, they can be deleted. You can hover over the icon to see the date the **End of Life** date.
    
    ![Example of a tooltip that shows the end-of-life date for a product in the Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/retired_product.png)

## Product Selling Period Dates and MACD / Asset-based Ordering

Asset Management **Change to Quote**, **Change to Order**, and **Move** operations. When they are in the Cart, the Cart rules noted above apply.

![Example of a tooltip that shows the end-of-life date for an asset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/assets_psp.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note _Remember that when comparing a product's selling end date with the order's effective date, the comparison is based on the start date of the order. Time is not taken into consideration, as it is derived from the Order.EffectiveDate property._