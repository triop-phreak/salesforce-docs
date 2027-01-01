---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d820b7c4fac636fd4c4c8b50de5c5b76f5bf5b32a037d48be78c6974cc99d94
title: Product Bundles Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_product_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d03fb5ffc3074c308bc6d7b3100804342d8778571f95c83234a368707216077
description: Product bundles in Point of Sale consist of Shop-the-Look and selling multiple items as a set.
products:
  - Commerce
release: "264"
---
# Product Bundles Feed

Product bundles in Point of Sale consist of Shop-the-Look and selling multiple items as a set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This topic describes the legacy product bundle experience for Point of Sale. These bundles remain supported for existing customers, but they aren't part of the current product bundle feature. For the current product bundles, see [Product Bundles in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_product_bundles.htm&release=264.0.0&type=5 "A product bundle groups a parent item with required child items. It sells, returns, and ships as one unit.").

## Format

The feed formats are CSV (comma-separated) and TSV (tab-separated).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.

## Set Up

Go to **Feeds** | **Manual Upload** | **Products** | **Product Bundle**.

![A screenshot shows the options for setting up a product bundles data feed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_bundles.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note You can omit the category feed part if you have not loaded product categories.

## Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259501e99">CMS Field Display Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259501e102">Mandatory</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259501e105">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259501e108">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259501e111">Example Data</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">bundle_id</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The product bundle ID.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">MSTR101351</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">description</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">A description of the bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">Lace-up boots add an unexpected edge to a sequined party dress.</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">end_date</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The end date of the product bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">image_url</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The link to the image for the hero shot of the bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">https://www.merchant.com/bundle1.jpg</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">is_active</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">This indicates if the bundle is active or not. This must be true in order for the
              bundle to be shown in the search results.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">Boolean</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">product_variant_ids</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">
              <p>A list of variant IDs belonging to the bundle, separated by a specified delimiter such as
                a pipe (|) when running the feed.</p>
              <p style="margin-bottom:0;">Important: In the bundles feed, please provide only variant IDs; product IDs may cause
                errors on the POS app. </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">US_MH98ZD2D2L| US_30H9SWHL9L| US_40R0KEHP2S| US_558262</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">start_date</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The start date of the product bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">title</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The display name that appears on the PLP page.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">Sequined Dress, Whitney Shoulder Bag, Tilda Combat Boot, Perry Sunglasses</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">add_all_item</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">This attribute marks if all the items from the bundle need to be added to a
              cart.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">Boolean</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">category</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The category of the bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">category_rank</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The category rank of the bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 "> </td>

          </tr>
          <tr class="">
            <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e99 ">scan_code</td>

            <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e102 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e105 ">The scan code for the bundle.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e108 ">String</td>

            <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d259501e111 ">X342445</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

- **Field mappings** \- Product bundles have their own field mappings.
- **is\_active must be true** - The bundle will not be shown if is\_active is not marked as true for a given bundle.
- **File format issues** - the file format must match the sample file attached to this article. When manipulating the file, please use a text editor. The columns should not be wrapped with quotation marks. This can happen when exporting an excel file. Typically, the first column is the bundle ID, so every line in the feed file should begin with the bundle ID.
- In the initial file upload, the required Target Fields (denoted by an asterisk) must be mapped so they can be available as columns. However, they don’t need to have values and just need to line up with the schema.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example feed: [productbundlessamplefile.tsv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/productbundlessamplefile.tsv)