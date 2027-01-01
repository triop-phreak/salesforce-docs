---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ba338f4c257e1e37a3af74829cbb2bc89d3edbed7eca04acb4da95446eed698
title: Product Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1db6c20e6ecb06a9196e8b096913e2a6ba8b5ed484f59b991b48f2aa63175696
description: Create a robust user experience in the POS app by viewing product details such as search results and filters.
products:
  - Commerce
release: "264"
---
# Product Feed

Create a robust user experience in the POS app by viewing product details such as search results and filters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note With [catalog unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&language=en_US&type=5) enabled, B2C Commerce becomes the source of truth for product information. Field mappings and product feeds become view-only in Point of Sale CMS.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Product feeds should follow the [Google product feed spec](https://support.google.com/merchants/answer/188494?hl=en).

## Format

The feed formats are CSV (comma-separated), TSV (tab-separated), and pipe separated.

## Feed types

- Full Feed Import - This is a complete product feed with all the products and all the columns.
- Delta Feed Import - This feed is a subset of the full product feed, and you can run it more frequently than a full product feed import. As part of the delta feed import, you can add new products and update information about existing products (price, promotion text, etc.).
    - Upload a Product Delta (Delete feed) to delete a product from a delta feed.

## Frequency

- Full Product Feed - Most customers provide a full product feed once a month.
- Delta Product Feed - The system loads deltas daily at a set frequency.

## Content

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Save all feed files in a UTF-8 (not to be confused with UTF-8 with BOM) format, or you'll receive an error during upload.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e119">Target Field </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e122">CMS Alias</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e125">Required </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e128">Important</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e131">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e135">Max Character Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136552e138">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">additional_image_link</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">AdditionalImageURL</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">
              <p>The pipe-separated values of additional image URLs. The recommended image size is
                50 kb.</p>
              <p style="margin-bottom:0;">Important: URLs can't contain spaces. URL encode them, replacing spaces with either a
                plus (+) sign or %20.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">color</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Color</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">100</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The color of a product, if applicable.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">description</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Description</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The product description. Use basic HTML tags (for example, &lt;br&gt; &lt;li&gt; &lt;ul&gt;) to
              format content.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">id</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ProductID</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Required</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">Customize a product's unique identifier, which can include hyphens, based on the
              merchant's preference (for example, Style-Color-Size).</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">image_link</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ImageURL</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">300</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">
              <p>The image URLs for a product. The recommended image size is 50 kb.</p>
              <p style="margin-bottom:0;">Important: URLs can't contain spaces. URL encode them, replacing spaces with either a
                plus (+) sign or %20.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">item_group_id</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">VariantGroupID</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Required</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The identifier to group products together (for example, Variant Master i.d.).</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">link</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ProductURL</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">300</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The URL of the product details.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">price</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ListPrice</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Required</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Decimal(10,2)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The list price of a product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">product_type</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">MerchantCategory</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">A pipe-separated list of category names that this product belongs to.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">sale_price</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SalesPrice</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Decimal(10,2)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The sale price of a product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">size</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Size</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The size of a product, if applicable.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">title</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ProductTitle</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">Yes</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The product title. The max field size is 256 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">AdditionalCharges</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">AdditionalCharges</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The additional charges of a product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">age_group</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">AgeGroup</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">20</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The age group of a product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">agerangehigh</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Integer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The higher end of the age range. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">agerangelow</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Integer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The lower end of the age range.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">availability</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Availability</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">20</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The availability of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">AvailabilityEndTime</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">AvailabilityEndTime</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">TimeStamp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The availability start date of the product in ISO format (for example,
              YYYY-MM-DDTHH:MM:SSZ).</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">AvailabilityStartTime</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">AvailabilityStartTime</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">TimeStamp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The availability end date of the product in ISO format (for example,
              YYYY-MM-DDTHH:MM:SSZ). </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">brand</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Brand</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The brand of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">bundle</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">45</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The bundle product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CasePackID</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CasePackID</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The case pack ID.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CasePackQuantity</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CasePackQuantity</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Integer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The number of items in a case pack.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">categoryfeaturedcolor</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CategoryFeaturedColor</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">512</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The category featured color of the products.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">categorysortorder</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CategorySortOrder</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">1024</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The pipe-separated values for the sort position of a product within a
              category.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">colorswatchurl</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ColorSwatchUrl</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">384</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The image link for color swatches.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">condition</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ProductCondition</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">12</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The condition of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CostPrice</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CostPrice</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Decimal(10,2)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The cost of one case pack</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CurrencyCode</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CurrencyCode</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The currency code of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CustomDateTime0 - CustomDateTime1</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CustomDateTime0 - CustomDateTime1</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">TimeStamp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">A custom target field for date and time.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CustomDecimal0 - CustomDecimal1</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CustomDecimal0 - CustomDecimal1</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Decimal(10,2)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">A custom target field for decimal values.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CustomInt0 - CustomInt1</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CustomInt0 - CustomInt1</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Integer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">A custom target field for integers. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CustomString0 - CustomString12</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CustomString0 - CustomString12</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">65,535</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">A custom target field for string values.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">CustomText0 - CustomText9</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">CustomText0 - CustomText9</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">1024</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">A custom target field for text (for example, banner text, banner image URL). </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">gender</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Gender</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">20</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The gender of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">google_product_category</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">GoogleCategory</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">512</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The Google product category. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">gtin</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">GTIN</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">Yes</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">
              <p style="margin-bottom:0;">The barcode ID of a product. Required for scanning products offline. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">internalproductid</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The internal product ID.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">IsOnRaffle</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">IsOnRaffle</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Boolean</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">True/False</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">Is the product on the raffle? </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">IsOnSale</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">IsOnSale</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Boolean</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">
              <p style="margin-bottom:0;">True/False</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">When the sale price of an item is lower than the listed price, the "isOnSale" is set
              to "True" at the product level. The promo engine primarily uses this feature, allowing
              promotions based on the value of "isOnSale".</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">item_sub_group_id</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SubVariantGroupID</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The product subgroup ID includes the subVariantID, which incorporates the size and
              color of a product. This is not to be confused with item_group_id, which includes the
              variantID and incorporates only the style of the product. Since the item_sub_group_id
              determines groupings of products based on size and color, having generic values (for
              example, socks, shirt, etc.) can cause inconsistent product filtering.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">language</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">language</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The language of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">manufacturer</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">Manufacturer</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The manufacturer of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">manufacturerdetails</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ManufacturerDetails</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The manufacturer details of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">manufacturerlocation</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ManufacturerLocation</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The manufacturer's location of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">material</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">512</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The material of the product. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">MaxQuantity</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">MaxQuantity</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Integer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The max quantity of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">merchantsku</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The merchant SKU of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">mpn</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">MPN</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The manufacturer part number (MPN).</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">MultipleGTINs</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">MultipleGTINs</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">Additional GTINs of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">NegativeInventoryNotAllowedFor</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">NegativeInventoryNotAllowedFor</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">16,000,000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">Pipe-separated fulfillment subtypes that are not allowed to have negative inventory.
              For example, "DEFAULT|PICKUP_LATER|BOPIS"</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">onlineinventory</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">OnlineInventory</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Integer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The current online inventory.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">processingtime</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">32</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The processing time. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">ProductClass</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ProductClass</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">48</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">
              <p>The class of products. For example, GiftCard products aren't discountable.</p>
              <p style="margin-bottom:0;">Merchandise: Regular products, which are taxable and discountable.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">productlocation</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ProductLocation</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The product location.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">promotion_effective_date (deprecated)</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">PromotionStart</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">TimeStamp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The effective date of the product promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">promotion_price (deprecated)</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">PromotionPrice</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">Decimal(10,2)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The promotion price. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">promotion_title</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">PromotionTitle</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The promotion text to be displayed with the product.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">promotionid</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The promotion ID.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">ReviewFormType</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">ReviewFormType</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The type of review form. </td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">sale_price_effective_date</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SalePriceStart</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">TimeStamp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The start date of the sale price.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">searchimageurl</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SearchImageURL</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">512</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The image URL for the product list page. The recommended image size is 20 kb.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">SerialNumberEntryType</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SerialNumberEntryType</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The serial number entry type.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">SerialNumberRequired</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SerialNumberRequired</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Boolean</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">True/False</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">For high-value items, if a serial number is required during the sale and
              return.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">shipping</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">128</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The shipping methods.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">shipping_weight</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">N/A</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">Number</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">64</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The shipping weight.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">sizeguideurl</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">SizeGuideURL</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">256</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The image URL for the size guide.</td>

          </tr>
          <tr class="">
            <td data-label="Target Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e119 ">timezone_id</td>

            <td data-label="CMS Alias" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e122 ">TimeZoneID</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e125 ">No</td>

            <td data-label="Important" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e128 ">No</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e131 ">String</td>

            <td data-label="Max Character Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e135 ">3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136552e138 ">The timezone ID.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note When configuring a case-insensitive [search for products](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_product_search_settings.htm&release=264.0.0&type=5 "Configure the product search function in the Point of Sale CMS to define the data fields used to match query text in search requests."), it is recommended to map ProductTitle to any of the following case-insensitive fields: color, material, MPN, and any CustomStrings.

- **[Product Feed Known Issues and Restrictions](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_data_feeds_spec_prod_feed_issues.htm&release=264.0.0&type=5)**  
    Understand product feeds limitations within Point of Sale CMS and how to work around them.
- **[Troubleshooting Product Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_prod_troubleshoot.htm&release=264.0.0&type=5)**  
    Understand and solve issues that can occur when working with Product Feeds in Retail Cloud.