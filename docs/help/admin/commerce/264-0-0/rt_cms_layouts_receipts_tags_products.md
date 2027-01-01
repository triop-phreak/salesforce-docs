---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a17154bc29ec37daf03008aa708c75cf7543ab405dad51934eb7a22f647cfd5
title: Receipt Products Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf69865eea9b79745140ab724b0a3212dc4096cc8fc8ec72566452bc23a2ff32
description: Understand the print and email tags for the products component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Products Component Tags

Understand the print and email tags for the products component of Point of Sale receipts and see the templates they are included in.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Print Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Email Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Applicable Email Templates</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductID}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_sub_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_sub_price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product quantity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_sub_qty</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product title/name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_sub_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product GTIN</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_gtin_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductGTIN}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product serial number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_serial_num</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductSerialNumber}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Order Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductTitle}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product quantity and unit price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_qty_and_price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product rating count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_product_rating_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product service text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_service_text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product SKU ID; if not available, will default to product ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_sku_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product form and answers</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_form</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductFormAttributes}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product size</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_size</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.title}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product GTIN</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.gtin}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.id}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product multiple GTINs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">CustomInt0 mapping of the product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.MultipleGTINs}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CustomInt0 mapping of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CustomInt0}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CustomString6 mapping of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CustomString6}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product cost price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CostPrice}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.price}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product sale price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.sale_price}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product serial number entry type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.SerialNumberEntryType}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product age group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.age_group}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product size</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.size}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CustomString12 mapping of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CustomString12}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CustomString4 mapping of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CustomString4}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product brand</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.brand}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product additional prices</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductListPrice1}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product additional prices 2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductListPrice2}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product tax code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductTaxCode}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receip</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product color</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductColor}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product color</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.color}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product size </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductSize}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional colors of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductColor1}, {ProductColor2}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional sizes of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductSize1}, {ProductSize2}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Notes on the product level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_notes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductLevelNotes}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirmation</li>

                <li>Customer Order Confirmation</li>

                <li>Order Print Receipt</li>

                <li>Share Cart</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.description}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product condition</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.condition}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product status</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductStatus}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Share Payment Link (10.1.1)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product sales price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductListPrice}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Subtotal of product list</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductListSubtotal}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Discount percentage of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_discount_percentage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Discount name of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_discount_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total product price adjustment discount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_discount_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_price_adjustment_discount_value}</p>
              <p style="margin-bottom:0;">Must be configured between {product_price_adjustment_placeholder_start} and
                {product_price_adjustment_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total product price after the adjustment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_price_adjustment_price}</p>
              <p style="margin-bottom:0;">Must be configured between {product_price_adjustment_placeholder_start} and
                {product_price_adjustment_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product price adjustment description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_price_adjustment_description}</p>
              <p style="margin-bottom:0;">Must be configured between {product_price_adjustment_placeholder_start} and
                {product_price_adjustment_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product image URL </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductImageUrl}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional images of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductImageUrl1}, {ProductImageUrl2}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product swatch URL</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.colorswatchurl}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product cart URL</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{product_cart_url}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product URL</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductUrl}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional URLs of the product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductUrl1}, {ProductUrl2}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product link</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.link}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product image link</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.image_link}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product search image URL</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.searchimageurl}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product quantity </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_qty</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductQuantity}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional quantities of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductQuantity1}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fulfillment location of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductFulfillmentLocation}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Pickup location of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_pickup_location</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductPickupLocation}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product's online inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.onlineinventory}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product return reason code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductReturnsReasonCode}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product return reason description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_return_reason</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductReturnsReasonName}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product item group ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_variant_group_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.item_group_id}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Poduct case pack ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CasePackID}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product case quantity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.CasePackQuantity}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.product_type}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Google category of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.google_product_category}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional titles of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductTitle1}, {ProductTitle2}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Cart</li>

                <li>Share Collection</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional charges of product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_additional_charges</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.AdditionalCharges}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional IDs of the product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{ProductID1}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Additional image links of the product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.additional_image_link}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product that is on sale</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product.isOnSale}</p>
              <p style="margin-bottom:0;">This is a dynamic tag. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&amp;release=264.0.0&amp;type=5" title="Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Start of the even product template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_template_even_start_1}</p>
              <p>{product_template_even_start_2}</p>
              <p>{product_template_even_start_3}</p>
              <p>{product_template_even_start_4}</p>
              <p style="margin-bottom:0;">Must be configured between {product_template_placeholder_start} and
                {product_template_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">End of even product template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_template_even_end_1}</p>
              <p>{product_template_even_end_2}</p>
              <p>{product_template_even_end_3}</p>
              <p>{product_template_even_end_4}</p>
              <p style="margin-bottom:0;">Must be configured between {product_template_placeholder_start} and
                {product_template_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product level fulfillment type (In-Store or Online)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_fulfillment_type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product sub level fulfillment type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ps_p_sub_fulfillment_type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{omni_fulfillment}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Omni fulfillment display label</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_omni_fulfillment_display_text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product fulfillment prefix</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_fulfillment_prefix</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product pickup information</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_pickup_info</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">- </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">- </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product pickup date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_pickup_date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_pickup_date}</p>
              <p style="margin-bottom:0;">Must be configured between {product_pickup_info_start} and {product_pickup_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product delivery date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_delivery_date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_delivery_date}</p>
              <p style="margin-bottom:0;">Must be configured between {product_shipping_info_start} and
                {product_shipping_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product shipping address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_shipping_address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_shipping_address}</p>
              <p style="margin-bottom:0;">Must be configured between {product_shipping_info_start} and
                {product_shipping_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product shipping method</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_shipping_method_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_shipping_method_name}</p>
              <p style="margin-bottom:0;">Must be configured between {product_shipping_info_start} and
                {product_shipping_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product shipping charge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{item_shipping_charge}</p>
              <p style="margin-bottom:0;">Must be configured between {product_shipping_info_start} and
                {product_shipping_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product shipping discount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{item_shipping_discount}</p>
              <p style="margin-bottom:0;">Must be configured between {product_shipping_info_start}
                and {product_shipping_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product shipping discount text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{item_shipping_discount_text}</p>
              <p style="margin-bottom:0;">Must be configured between
                {product_shipping_info_start} and {product_shipping_info_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>