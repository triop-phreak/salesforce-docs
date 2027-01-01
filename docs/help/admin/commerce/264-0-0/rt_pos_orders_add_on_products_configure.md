---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3af3b6be9ca724f97f583a5834ff49ca593719b882dd418949bbfd6634145cae
title: Configure Add-On Products in the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_add_on_products_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_add_on_products_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8a2857d6251f9f8bb8504d627aa105bf81b9fc144c4658e4d99f859c6ac87bc
description: Configure and implement add-on products on the POS app. Add-ons are specific to a product in the cart. For example, a warranty for jewelry and furniture or an embroidery charge (SKU) linked to an item to be monogrammed are add-ons. Add-ons appear on the product details page (PDP) with an option to add them to the cart. You can also control whether add-ons are eligible for refunds during the return process.
products:
  - Commerce
release: "264"
---
# Configure Add-On Products in the POS App

Configure and implement add-on products on the POS app. Add-ons are specific to a product in the cart. For example, a warranty for jewelry and furniture or an embroidery charge (SKU) linked to an item to be monogrammed are add-ons. Add-ons appear on the product details page (PDP) with an option to add them to the cart. You can also control whether add-ons are eligible for refunds during the return process.

Prerequisites:

- Modern POS App Build: 6.4.2 or later
- Platform Support: iPhone & iPad
- Offline Support: No
- Files: Product Feed configured with add-on products

## Set Up the Product Feed

Configure add-on products through the [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.").

1. In the Product Feed, create an add-on product. In the [example CSV file](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_add_on_products_configure.htm&release=264.0.0&type=5), add-on items with ID ModernHome1 and ModernHome2 are in rows 45 through 46.
2. For each product that can have an add-on, create a column to list the product IDs for the add-ons.
    
    In the sample file, ModernHome1 lists as an add-on under the column addOnSKU for products MD300000, MD299999, MD300001, and MD300002. Use a pipe (|) delimiter if a product has multiple add-ons. For example, ModernHome1|ModernHome2 lists as add-ons for products MD2000, MD100000, and MD100001.
3. Upload the Product Feed [manually](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") or [schedule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.") it.
4. After the Product Feed successfully uploads, configure Field Mappings in CMS by going to **Feeds** | **Field mappings** | **Products**.
5. Under Source Field, look for the column that lists all the add-ons and map to any available custom string under Target Fields. For example, CustomString10.
6. Save your changes.
    
    ![Map add-ons to custom strings in the product feed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_product_feed_mapping.png)

## Create the PDP Layout

Show add-ons on the POS app by configuring a PDP layout.

1. In CMS, go to **Layouts** | **Layout Templates** | **PDP**.
2. Create a new PDPV2 or edit an existing one.
3. Edit a cell in the layout, and on the toolbar menu to the right, select **PDP Components** | **Add On SKU**.
    
    ![Configure add-ons on the PDP layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_pdp_layout.png)
4. On the window that appears, configure add-on items.
    
    - Selection Behavior determines how to select add-ons on the app. Single selection limits you to one add-on at a time, while multiple selection enables selecting multiple add-ons on the POS app.
    - More Details Icon / Field provides more details on the add-on by customizing an information icon. Create a column for more details for the add-on and map the column to a custom string field on the Field Mappings.

## Set Up the PDP Mapping

Configure the PDP Mappings to show the appropriate PDP layout for products with add-ons.

1. In CMS, go to **Apps** | **All**.
2. Edit the app configuration that you want to apply the PDP layout with add-ons.
3. Go to **UI** | **PDP Layouts**.
4. Select the pencil icon to edit.
5. Under Product Attribute Rules, select **+Add Rule**.
6. Under Show this PDP Layout, select the PDP layout that you created.
7. Under When Product Attribute, select the custom string Target Field that you mapped in the product field mappings. For example CustomString10.
8. Under Contains Value, enter ^(\\s|\\S)(\\S)+(\\s|\\S)$.
    
    This regex pattern validates strings that start and end with any character and contain at least one nonwhitespace character in between. This pattern makes sure that the appropriate PDP layout appears on the POS app for products that have add-ons configured in the Product Feed. You see the layout only for products with configured add-ons.
    
    ![Configure the PDP mappings to show the PDP layout for products with add-ons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_pdp_mappings.png)
9. Set the mapping and save your changes.

### Configure a Recommendation Engine

Configure a Recommendation Engine for add-ons on the POS app. The engine shows product recommendations based on other products that are often purchased together.

1. In CMS, go to **Integrations** | **Recommendations Configurations**.
2. Select **Create**.
3. Configure these fields:
    1. Under Type, select ADD\_ON.
    2. Under Provider, select PRODUCT\_FEED.
    3. Under Lookup Field, enter the CustomString Target Field that you mapped in the product field mappings. For example, CustomString10.
4. (Optional) Turn on **Auto Add-On** to preselect add-on products on the product detail page.
5. Save your changes.

## Configure Add-On Refundability

Optionally configure the refundability of add-ons. By default, the system doesn’t refund add-ons during the return process.

1. In CMS, go to **Store Management** | **Return Policy Configuration**.
2. Add or edit an existing poilcy.
3. Under General Settings, turn on **Allow Returns for Add-on Products**.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example file:

[productFeedWithAddonsNumbers.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/productFeedWithAddonsNumbers.csv)

## Add-On Products in the POS App Reporting

See reporting information on add-on products on the POS App.

### Receipts

Add-ons are printed on the receipt and are listed under the main product.

### Transaction Lots (TLogs)

Add-ons are recorded in the [TLogs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&language=en_US) with the main product recorded with the attribute OrderItemID. Add-ons are recorded with both the OrderItemID and ParentOrderItemID attributes, establishing a linkage between the main product and its associated add-ons.

- Order Item ID: Unique identifier for each item
- ParentOrderItemID: Links add-ons to their corresponding main product using the OrderItemID of the main product (or NULL for main products)

In the table, Row #1, with OrderItemID = 1 and ParentOrderItemID = NULL, represents the main product, which is a watch. Row #2, with OrderItemID = 2 and ParentOrderItemID = 1, represents the warranty for the watch. This establishes a linkage between the main product (watch) and its associated add-on (warranty).

| Row | orderitemid\` | parentorderitemid | item |
| --- | --- | --- | --- |
| #1 | 1 | NULL (wonʼt show in TLogs) | Watch (main product) |
| #2 | 2 | 1 | Warranty for watch (add-on) |

## Add-On Products in the POS App Considerations

See information on add-on products on the POS App.

### Product Details

If you select a product on the PDP, and if you configured the add-ons in the Product Feed, the app shows the add-on section with the add-on's product title, price, and a toggle to add it to the cart along with the original item.

![See the add-ons associated with a product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_product_details.png)

### Cart

Add-ons inherit the fulfillment group, notes, and attributions of the main product. If the main product is deleted, add-ons are automatically removed from the cart. However, deleting an add-on only removes the selected add-on and not the main product.

![Add-ons are associated with a main product in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_cart.png)

### Product Forms

If the main product or any add-ons are configured with a [Product Form](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_product_forms.htm&release=264.0.0&type=5 "The Point of Sale product forms are designed to link forms with specific products in the POS app, allowing merchants to obtain product-specific details before a sale. Additionally, these forms can be applied to add-on products like insurance and protection plans."), the checkout process can't be completed until you fill out all associated forms.

### Saved Cart / Quotes / Order History

You can see add-ons on the relevant app screens if the cart is suspended, if a quote is created, and after completing checkout.

### Returns

If you enable **Allow Returns for Add-on Products**, add-ons are listed as individual items on the Returns & Exchanges screen, and each item can be returned using a toggle. If you don’t allow returns for add-on products, add-ons are listed, but they can't be refunded.

![See the Allow Returns for Add-on Products toggle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_allow_returns.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If you disable **Allow Returns for Add-on Products** at the time of purchase but enable it after the purchase, add-ons purchased won't be eligible for return.

Toggle Enabled:

![See Return this product enabled on the Returns & Exchanges screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_toggle_enabled.png)

Toggle Disabled:

![See Return this product disabled on the Returns & Exchanges screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_toggle_disabled.png)

### Known Issues & Restrictions

Depending on the Allow Returns for Add-on Products setting, add-ons can be eligible for returns, but they can't be exchanged. Additionally, if the main product is exchanged, its add-on will no longer be linked to the original main product.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Product Feed configured with add-on products: [productFeedWithAddonsNumbers.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/productFeedWithAddonsNumbers.csv)