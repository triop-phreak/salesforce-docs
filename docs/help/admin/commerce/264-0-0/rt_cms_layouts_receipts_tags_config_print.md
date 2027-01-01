---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6157932f08d6df97bc8567eb7fa21b8959050e5bb9229519e90b35fbcea7ae1
title: Configure Print Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_config_print.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233e9e6dc7e4183ba9869bc69adc72ed9013dcfb19c7f164a3edf0ee1864b27d
description: Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.
products:
  - Commerce
release: "264"
---
# Configure Print Tags

Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example To create an Order Confirmation Layout that displays the order total, use the tag `:ps_order_total` in a text overlay cell. The system substitutes the tag with the actual order total when rendering the Order Confirmation page to the customer.

## Add a Print Tag to a Native Text Overlay

1. Select a cell in your layout where you want to add a print tag.
2. Click **Cell Overlays** | **Text (Native)** in the toolbar of the layout editor.
3. Double click the overlay cell.
4. Click **PS Tags** to the right of the text input field.![The text editor for native content, indicating the location of the PS Tags button next to the text input field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_tags_config_print_native.png)
5. Select your print tag from the list.
6. Click **Set**.

## Add a Print Tag to an HTML Text Overlay

1. Select a cell in your layout where you want to add a tag.
2. Click **Cell Overlays** | **Text (HTML)** in the toolbar of the layout editor.
3. Double click the overlay cell.
4. Click the **...** | **PS Tags** menu item.![The text editor for HTML content, indicating the location of the PS Tags button on the toolbar menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_tags_config_print_html.png)
5. Select your tag from the list.
6. Click **Set**.

## Add a Print Tag Manually

Instead of using the picker, you can manually type or paste a print tag into a text overlay cell. Verify that you type the tag correctly to ensure the system substitutes the value.

## Configure use of Store Custom Fields

Stores have custom fields. Use the tags assigned to these fields to print the field values on items like receipts for a specified store.

1. In CMS go to **Store Management** | **Stores**.
2. Create a store by clicking **CREATE** in the upper right, or edit an existing store by clicking the pencil icon to the right of the store.
3. Under **Other Attributes**, enter the custom field values you want to display for this store.
4. Click **UPDATE**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Verify that the custom fields map correctly in your Stores Field Mappings. See [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.").

## Use Product and Sub-Product Tags in a Receipt Row

A receipt row that contains one or more `:ps_p_sub_*` tags renders one time for each sub-product. Use only sub-product tags on these rows. Don't mix in parent-product tags, such as `:ps_p_qty_and_price`, `:ps_p_qty`, or `:ps_p_price`.

Parent-product tags don't resolve inside a sub-product row. Instead of showing a validation error, the receipt prints the parent-product tag as literal text.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

This example shows a supported configuration with separate parent-product and sub-product rows.

Parent-product row: :ps\_p\_id :ps\_p\_title :ps\_p\_qty :ps\_p\_price

Sub-product row: :ps\_p\_sub\_id :ps\_p\_sub\_title :ps\_p\_sub\_qty :ps\_p\_sub\_price

## Available Print Tags

For a complete list of available print tags, see [Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.").