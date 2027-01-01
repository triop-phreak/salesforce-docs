---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a56ab6e56d5db539cc02d1f45d82a1f4aad905a235ae00abdee0ad1f1e964df7
title: Einstein Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bc0f552ebab93a492093f4df5a773ed6c4ed188a6dca699933d2de860ad9598
description: Use the B2C Commerce Reports & Dashboards Einstein Dashboard to review the performance of Einstein recommendations. The data can help you develop recommendation strategies that increase conversion and revenue.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Einstein Dashboard

Use the B2C Commerce Reports & Dashboards Einstein Dashboard to review the performance of Einstein recommendations. The data can help you develop recommendation strategies that increase conversion and revenue.

The dashboard has metrics for average order value, adds to cart, and cart conversion, and shows Einstein recommendations over time.

By default, the dashboard displays a summary view across all sites, with the ability to review details by site. It also includes the ability to filter by site and date range.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Data for the Einstein Dashboard has a 48-hour latency period, while the other dashboard reports have a 24-hour-latency period. Einstein performance data typically runs 2 days behind to allow for extra processing time due to the data volume.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Einstein Dashboard is available only for production instances. It is not available for non-production instances such as on-demand sandboxes (ODS), Development instances, or Staging instances.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Dashboard Definitions">
      <caption>Dashboard Definitions</caption>
      <colgroup>
        <col style="width:19.493177387914233%">
        <col style="width:80.50682261208577%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42074e51">Term</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42074e54">Definition</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Recommendation Name</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">Known as recommendation zone or Recommender in Einstein Data. A Recommender
            is always associated with one or more content slots.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Views</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">The number of times content slots associated with a recommender appear to a
            site visitor in a given time period. It doesn't matter if the slot is rendered
            "below the fold". The content slot counts as a view if it’s served on the page
            that the visitor views.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Clicks</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">Number of times the user clicks any product displayed in the content slot
            associated with a Recommender.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">CTR</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">Click-Through-Rate measured as Clicks/Views</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Adds To Cart</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">The number of distinct products added to a cart where that product was the
            first one the shopper clicked within a Recommender. The add-to-cart must occur
            in the same session or up to 7 consecutive days following the click event. Only
            products the shopper clicked and added to the cart within 7 consecutive days
            are attributed to that Recommender.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">ATC Rate</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">Add-to-Cart Rate measured as Add-to-Cart/Clicks.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Conversions or products purchased</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">The number of distinct products purchased, not orders placed, when the
            product is the first one clicked from within a Recommender. The purchase must
            occur in the same session or up to 7 consecutive days following the Click
            event.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Conversion Rate</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">Calculated as Conversions/Add-to-Cart.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e51 ">Attributed Revenue</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d42074e54 ">
            <p>The merchandise value of a converted product. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> B2C Commerce attributes
                  revenue to a recommender when: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<ul>
                    <li>The add-to-cart event occurs in the same session or up to 7
                      consecutive days following the associated recommender click
                      event.</li>

                    <li>The checkout event occurs in the same session as the associated
                      add-to-cart event or up to 7 consecutive days following the
                      add-to-cart event.</li>

                  </ul>
                  It’s possible to see revenue associated with a recommender up to 14
                  days after the recommender click event. </div>
              </div>
            </div>
          </td>

        </tr>
      </tbody>
    </table>

**Attributed Revenue**

The Attributed Revenue report tracks, at the currency level, the daily monetary impact of products added directly to the cart and purchased from a recommendation slot on the page. A positive trend indicates that your recommendations influence revenue. A negative trend can indicate a need to modify your recommendation strategy.

To track revenue, the metric follows four Einstein attributable shopper events: recommender view, recommender product click, add to cart, and checkout. B2C Commerce attributes revenue to Einstein only when the shopper adds the item to the cart within 7 days of the last Einstein recommender click, and checkout occurs within 7 days from the add-to-cart action.

For Example:

- **Day 1 Recommender View**–Shopper A visits a sit page with a recommender for the XYZ t-shirt.
- **Day 1 Recommender Product Click**–Shopper A clicks the same recommender for the XYT t-shirt.
- **Day 7 Add to Cart**–Shopper A adds the XYZ t-shirt to their cart.
- **Day 14 Checkout**–Shopper A completes the checkout for the t-shirt.

In this scenario, B2C Commerce attributes the revenue for the completed order to Einstein on day 1, the last time Shopper A clicked the recommender for the XYZ t-shirt. B2C Commerce attributes revenue to Einstein only when the shopper adds the item to the cart within 7 days of the last Einstein recommender click, and checkout occurs within 7 days from the add-to-cart action. It’s possible to see revenue associated with a recommender up to 14 days after the recommender click event.

**Click Through Rate**

The Click Through Rate report plots, the percentage of Einstein recommendations that result in click throughs. The click through rate gives you insight into how customers receive recommendations. For example, a positive trend suggests your recommendations generate product interest.

**Adds To Cart**

The Adds To Cart report plots the number of items added to customer carts as a result of click-throughs on Einstein recommendations. Use the add-to-cart data to evaluate the general success of recommendations over time. For example, a successful recommendation strategy shows a positive trend in add to cart rates.

**Cart Conversion Rate**

The Cart Conversion Rate report shows the percentage of recommendation clicks that result in purchased orders. A high conversion rate suggests a positive customer response to your recommendation strategy.

**Performance by Recommendation**

Use the Performance by Recommendation report to evaluate the performance of individual Einstein recommendation. For each recommendation, the report lists the following metrics:

- Clicks
- CTR
- Adds To Cart
- Conversions
- Attributed Revenue

Use the report to evaluate how customers respond to a specific recommendation. For example, a recommendation with a high number of clicks but a low conversion rate can indicate a need to modify the recommendation target.

**Value of Conversion**

Select a recommendation, listed in the Performance by Recommendation table, and review conversion data for that recommendation. For the selected recommendation, the table lists the recommendation name and the following metrics:

- Views
- Clicks
- Cart Adds
- Products purchased
- Attributed Revenue

Review conversion metrics for products targeted by the recommendation. For each product, the table lists the following metrics:

- ID
- Product Name
- Views
- Clicks
- CTR
- Cart Adds
- ATC Rate
- Products Purchased
- Cart Conversion
- Revenue Attributed