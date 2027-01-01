---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29e1999ee4cde93d622d85e88b7742d1f0234ba9710319047135686a0cd37af1
title: Configure Email Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_config_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5201bde0ad5e2b25858566420d35a8926522503483c41c0c8a240d8463d7a265
description: Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder.
products:
  - Commerce
release: "264"
---
# Configure Email Tags

Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example Using the tag {customer\_ship\_address} would display the customer’s shipping address. Email Tags are an added convenience that helps save time by automatically customizing information for users and allowing dynamic data to be used.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Though PS and Email share common Tags, they differ in syntax and are used differently. PS Tags are used exclusively for layouts while Email Tags are used for email and print templates. PS Tags are distinguishable by a colon with letters :ps\_store\_id while Email Tags have brackets {store\_id}.

## Use Email Tags

1. Create an email template by going to **Store Management** | **Email & Print Templates**.
2. Create a template either from scratch or a pre-configured one.
3. In the toolbar, click on the PS Tags dropdown and choose which tag you wish to insert. ![The email template editor indicating the location of the PS Tags option on the toolbar menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_tags_config_email_template_editor.png)
4. Once you have all the changes made, save and publish your template by clicking on Publish in the upper right.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Not all tags are applicable in all the templates, refer to [Receipt Print and Email Component Tags by Receipt Section](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_by_component.htm&release=264.0.0&type=5 "Understand the print and email tags for the content components of Point of Sale receipts and see the templates they are included in.") for more information.

## List View and Grid View

In CMS, there are two ways to display the products in a template - list view and grid view. With the list view, the product information will sit below one another. While with the grid view, the product information will sit vertically and horizontally from each other.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Share Cart and Share Collection are the only preconfigured templates that support the grid view. All other templates support the list view.

### Email Template with Product List View

The list view tag renders X number of products.

The product information (e.g., `{ProductTitle}`) between the start (`{product_template_placehodler_start}`) and end (`{product_template_placehodler_end}`) tags are duplicated for each product. The variables are then substituted with the corresponding product information.

![Specification of a product list using the product template placeholder tag in the email template editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_tags_config_email_list_spec.png)

#### Tag Structure

```
{product_template_placeholder_start}   
 
{ProductID}
{ProductUrl}
{ProductImageUrl}
{ProductTitle}
{ProductListPrice}
{ProductSize}
{ProductColor}
{ProductQuantity}
 
{product.CustomString12}
 
{product_template_placeholder_end}   
```

#### Dynamic Tags

For product information, besides the static tags (e.g., `{ProductID}`), the Email Template also supports dynamic tags (e.g., `{product.CustomString12}`, dynamic tags use product as prefix to denote).

![The email template editor showing the selection of a dynamic tag from the PS menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_tags_config_email_list_spec.png)

These tags can be enabled by going to **CMS** > **Feeds**\> **Field Mappings**.

To enable a tag, map a new/existing source field to the desired target field and the target field will show in **Email Template** > **PS Tags** > **Products**.

### Email Template with Product Grid View

Email templates with grid views are structured to display a product list in two columns.

Similar to the list view, the grid view renders X number of products. However, the grid view also allows for different UI treatments of odd (1st product, 3rd product, etc.) and even (2nd product, 4th product, etc.) products. The grid view has an additional tag, {product\_template\_even\_start\_1}, which communicates to the platform to access and display the even product's properties in the second column. The products are displayed in their respective columns until there are no more products to display.

![Specification of a product grid using the product template placehodler tag in the email template editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_tags_config_email_grid_spec.png)

#### Tag Structure

`{product_template_placeholder_start}`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <tbody>
                <tr class="">
                  <td class="slds-cell-wrap" style="vertical-align:top;"><em>Odd Products</em></td>

                  <td class="slds-cell-wrap" style="vertical-align:top;"><em>Even Products</em></td>

                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" style="vertical-align:top;">
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ProductUrl1}
{ProductImageUrl1}
{ProductTitle1}
{ProductListPrice1}
{ProductSize1}
{ProductColor1}
</code></pre>
                  </td>

                  <td class="slds-cell-wrap" style="vertical-align:top;">
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{product_template_even_start_1}
{ProductUrl2}
{ProductImageUrl2}
{product_template_even_end_1}
{product_template_even_start_2}
{ProductTitle2}
{ProductListPrice2}
{product_template_even_end_2}
{product_template_even_start_3}
{ProductSize2}
{product_template_even_end_3}
{product_template_even_start_4}
{ProductColor2}
{product_template_even_end_4}
</code></pre>
                  </td>

                </tr>
              </tbody>
            </table>

`{product_template_placeholder_end}`