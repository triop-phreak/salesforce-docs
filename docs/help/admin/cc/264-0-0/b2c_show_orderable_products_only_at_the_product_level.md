---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe7c0591c3331fc681ec550e46ca6ff6a1485f95e9c80adbe7b843d2a2353c98
title: Show Orderable Products Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_show_orderable_products_only_at_the_product_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_show_orderable_products_only_at_the_product_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313c3d361440ec75e71c4aa51dfa8f270e44ba6428966acff4d0b0c017891746
description: Configure products so that only products that are available for order show in your B2C Commerce storefront search results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Show Orderable Products Only

Configure products so that only products that are available for order show in your B2C Commerce storefront search results.

Control if a product appears in a search result when it's unavailable (ATS=0). Use the _Searchable If Unavailable_ product attribute setting to control search results on a product-by-product basis.

Use the _Show Orderable Products Only_ search preference to control at the site-level if unavailable products appear in search results. Also use the _Search_ API pipelet _Show Orderable Products Only_ parameter and the _dw.catalog.ProductSearchModel_ to programmatically override both the site-level and product-level settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To use this feature, configure the corresponding site to use the _Availability Search Index._

The Show Orderable Products Only search preference controls whether unavailable products appear in search results at the site level. When Shop the Store is enabled, the search results consider both site and store inventory. See [Shop the Store](https://help.salesforce.com/s/articleView?id=cc.b2c_shop_the_store.htm&language=en_US).

The _Searchable If Unavailable_ product attribute is defined and can be viewed by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then selecting **Administration** | **Site Development** | **System Object Types** | **Product** | **Attribute Definitions**.

- If this attribute isn’t defined, B2C Commerce uses the site preference as the default behavior.
- If this attribute is set to _Yes,_ the product appears in the search results even if it's unavailable.
- If this attribute is set to _No,_ the product doesn’t appear in the search results if it isn't available.

Edit this attribute on the product page and via bulk editing (Update/Delete Product attribute > attribute selection). Use this attribute for an advanced product search (Search Result > By Attribute). Import and export this setting (_searchable-if-unavailable-flag_) in catalog.xsd.

## Examples

Here are some examples:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37803e135">Products</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37803e138">Site search Preference</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37803e141">Results</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">Example 1 - Out-of-stock products appear in search results</td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">&nbsp;</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">
              <ul>
                <li>
                  <em>Men's Leather Luggage Fisherman Bag</em> has two colors <em>Black</em>
                  and <em>Brown;</em> color <em>Brown</em> is <em>out-of-stock</em>
                </li>

                <li>
                  <em>Women's B-Flaps Shoulder Bag</em> has one color <em>Cognac;</em> color
                  <em>Cognac</em> is <em>out-of-stock</em>
                </li>

              </ul>
            </td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">
              <em>Show orderable products only</em> is set to <em>No.</em>
            </td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">
              <p>When the customer searches for <em>bags, </em>B2C Commerce shows:</p>
              <ul>
                <li>
                  <em>Men's Leather Luggage Fisherman Bag</em> in the colors <em>Black</em>
                  and <em>Brown</em>
                </li>

                <li>
                  <em>Women's B-Flaps Shoulder Bag</em> in the color <em>Cognac</em>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">Example 2 - Out-of-stock products don't appear in search results</td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">&nbsp;</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">
              <ul>
                <li>
                  <em>Men's Leather Luggage Fisherman Bag</em> has two colors <em>Black</em>
                  and <em>Brown;</em> color <em>Brown</em> is <em>out-of-stock</em>
                </li>

                <li>
                  <em>Women's B-Flaps Shoulder Bag</em> has one color <em>Cognac;</em> color
                  <em>Cognac</em> is <em>out-of-stock</em>
                </li>

              </ul>
            </td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">
              <em>Show orderable products only</em> is set to <em>Yes.</em>
            </td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">
              <p>When the customer searches for <em>bags, </em>B2C Commerce shows:</p>
              <ul>
                <li>
                  <em>Men's Leather Luggage Fisherman Bag</em> in the color <em>Black</em>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">Example 3 - Out-of-stock products don't appear in search results for
              some products</td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">&nbsp;</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">
              <ul>
                <li>
                  <em>Men's Leather Luggage Fisherman Bag</em> has two colors <em>Black</em>
                  and <em>Brown;</em> color <em>Brown</em> is <em>out-of-stock</em>
                </li>

                <li>
                  <em>Women's B-Flaps Shoulder Bag</em> has one color <em>Cognac;</em> color
                  <em>Cognac</em> is <em>out-of-stock</em>
                </li>

              </ul>
            </td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">
              <p>
                <em>Show orderable products only</em> if set to <em>Yes.</em>
              </p>
              <p>For product <em>Men's Leather Luggage Fisherman Bag,</em> attribute
                <em>Searchable If Unavailable</em> is set to <em>Yes</em> (on base product
                level).
              </p>
              <p style="margin-bottom:0;">For product <em>Women's B-Flaps Shoulder Bag,</em> attribute <em>Searchable
                  If Unavailable</em> is undefined.</p>
            </td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">
              <p>When the customer searches for <em>bags, </em>B2C Commerce shows:</p>
              <ul>
                <li>
                  <em>Men's Leather Luggage Fisherman Bag</em> in the colors <em>Black</em>
                  and <em>Brown</em>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">Example 4 - Using new attribute to remove discontinued product from
              search</td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">&nbsp;</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">
              <ul>
                <li>
                  <em>Women's Silver Cloud Bracelet</em> is out-of-stock and
                  back-ordered
                </li>

                <li>
                  <em>Women's Wrap Bracelet</em> is out-of-stock and discontinued
                </li>

              </ul>
            </td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">
              <p>
                <em>Show orderable products only</em> if set to <em>No.</em>
              </p>
              <p style="margin-bottom:0;">
                <em>Searchable If Unavailable</em> is undefined for both products.
              </p>
            </td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">
              <p>When the customer searches for <em>bracelet, </em>B2C Commerce shows:</p>
              <ul>
                <li>Women's Silver Cloud Bracelet</li>

                <li>Women's Wrap Bracelet</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">&nbsp;</td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">
              <p>
                <em>Show orderable products only</em> is set to <em>No.</em>
              </p>
              <p style="margin-bottom:0;">User sets <em>Searchable If Unavailable</em> to <em>No</em> for product
                <em>Women's Wrap Bracelet,</em> and then rebuilds the product search
                index.
              </p>
            </td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">
              <p>When the customer searches for <em>gps</em>, B2C Commerce shows:</p>
              <ul>
                <li>Women's Silver Cloud Bracelet</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">Example 5 - In-Store-Only products</td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">&nbsp;</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e135 ">
              <p>
                <em>Women's New Rain Handbag</em> is only sold in stores, but merchandised
                on the website. Product has no inventory on the website.
              </p>
              <p>The custom attribute <em>In-Store Only</em> is set to <em>Yes</em> for
                product <em>Women's New Rain Handbag.</em>
              </p>
              <p style="margin-bottom:0;">Custom code is in place to show a message for products flagged as
                <em>In-Store Only.</em>
              </p>
            </td>

            <td data-label="Site search Preference" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e138 ">
              <em>Show orderable products only</em> is set to <em>Yes.</em>
            </td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d37803e141 ">
              <p>When the customer searches for <em>bags</em>, B2C Commerce shows:</p>
              <ul>
                <li>Women's New Rain Handbag</li>

              </ul>
              <p style="margin-bottom:0;">The customer clicks the product to navigate to the product details page
                and a message appears: "In-store only!"</p>
            </td>

          </tr>
        </tbody>
      </table>