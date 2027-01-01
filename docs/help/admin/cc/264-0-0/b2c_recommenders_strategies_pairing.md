---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad5865fa0ddfe145359f12854ff89bfe18a9e6cbb64382e308800de9903d3918
title: B2C Commerce Einstein Recommenders and Available Strategies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommenders_strategies_pairing.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_strategies_pairing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50cf2f29a8e8ff180deb593100933422d3527e5c2b035bb9c19425ef02b432eb
description: Find the strategies available for each B2C Commerce Einstein recommender type, and the default primary and secondary strategies.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Recommenders and Available Strategies

Find the strategies available for each B2C Commerce Einstein recommender type, and the default primary and secondary strategies.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This table lists the strategies available for each recommender type, and the default primary and secondary strategies.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.94459833795014%">
          <col style="width:13.850415512465375%">
          <col style="width:24.23822714681441%">
          <col style="width:21.46814404432133%">
          <col style="width:20.49861495844876%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83294e53">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83294e56">Anchor Expected</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83294e59">Typical Placement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83294e62">Available Strategies</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83294e65">Default Primary and Secondary Strategies</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e53 ">Product to Product</td>

            <td data-label="Anchor Expected" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e56 ">product-id</td>

            <td data-label="Typical Placement" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e59 ">Product details pages (PDPs)</td>

            <td data-label="Available Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e62 "><a name="b2c_recommenders_strategies_pairing__ul_clc_1cy_cmb"><!-- --></a>
              <ul id="b2c_recommenders_strategies_pairing__ul_clc_1cy_cmb">
                <li>Product affinity algorithm</li>

                <li>Customers who viewed also viewed</li>

                <li>Customers who viewed ultimately bought</li>

                <li>Customers who bought also bought</li>

                <li>Real-time personalized</li>

              </ul>
            </td>

            <td data-label="Default Primary and Secondary Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e65 "><a name="b2c_recommenders_strategies_pairing__ol_dlc_1cy_cmb"><!-- --></a>
              <ol id="b2c_recommenders_strategies_pairing__ol_dlc_1cy_cmb">
                <li>Customers who viewed also viewed</li>

                <li>Product affinity algorithm</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e53 ">Products in All Categories</td>

            <td data-label="Anchor Expected" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e56 ">None</td>

            <td data-label="Typical Placement" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e59 "><a name="b2c_recommenders_strategies_pairing__ul_elc_1cy_cmb"><!-- --></a>
              <ul id="b2c_recommenders_strategies_pairing__ul_elc_1cy_cmb">
                <li>Home page</li>

                <li>My Account page</li>

                <li>My Recommendations page</li>

                <li>Footer</li>

                <li>Cart</li>

                <li>Mini-cart</li>

                <li>Wishlist</li>

                <li>Checkout</li>

              </ul>
            </td>

            <td data-label="Available Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e62 "><a name="b2c_recommenders_strategies_pairing__ul_flc_1cy_cmb"><!-- --></a>
              <ul id="b2c_recommenders_strategies_pairing__ul_flc_1cy_cmb">
                <li>Recent top sellers</li>

                <li>Recent most viewed</li>

                <li>Real-time personalized</li>

              </ul>
            </td>

            <td data-label="Default Primary and Secondary Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e65 "><a name="b2c_recommenders_strategies_pairing__ol_glc_1cy_cmb"><!-- --></a>
              <ol id="b2c_recommenders_strategies_pairing__ol_glc_1cy_cmb">
                <li>Real-time personalized</li>

                <li>Recent top sellers</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e53 ">Products in a Category</td>

            <td data-label="Anchor Expected" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e56 ">category-id</td>

            <td data-label="Typical Placement" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e59 ">Category pages</td>

            <td data-label="Available Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e62 "><a name="b2c_recommenders_strategies_pairing__ul_hlc_1cy_cmb"><!-- --></a>
              <ul id="b2c_recommenders_strategies_pairing__ul_hlc_1cy_cmb">
                <li>Recent top sellers</li>

                <li>Recent most viewed</li>

                <li>Real-time personalized</li>

              </ul>
            </td>

            <td data-label="Default Primary and Secondary Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e65 "><a name="b2c_recommenders_strategies_pairing__ol_ilc_1cy_cmb"><!-- --></a>
              <ol id="b2c_recommenders_strategies_pairing__ol_ilc_1cy_cmb">
                <li>Real-time personalized</li>

                <li>Recent top sellers</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e53 ">Recently Viewed</td>

            <td data-label="Anchor Expected" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e56 ">None</td>

            <td data-label="Typical Placement" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e59 ">Any page</td>

            <td data-label="Available Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e62 ">Recently viewed</td>

            <td data-label="Default Primary and Secondary Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e65 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e53 ">Complete the Set</td>

            <td data-label="Anchor Expected" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e56 ">product-id</td>

            <td data-label="Typical Placement" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e59 "><a name="b2c_recommenders_strategies_pairing__ul_jlc_1cy_cmb"><!-- --></a>
              <ul id="b2c_recommenders_strategies_pairing__ul_jlc_1cy_cmb">
                <li>PDPs</li>

                <li>Cart</li>

              </ul>
            </td>

            <td data-label="Available Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e62 ">Complete the Set</td>

            <td data-label="Default Primary and Secondary Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d83294e65 ">None</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [B2C Commerce Einstein Recommender Types](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_types.htm&release=264.0.0&type=5 "B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.")
- [B2C Commerce Einstein Recommender Strategies](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_strategies.htm&release=264.0.0&type=5 "Strategies are the algorithms that generate a recommender's list of product IDs. Choose up to three, in priority order, so each one backfills the one before it.")