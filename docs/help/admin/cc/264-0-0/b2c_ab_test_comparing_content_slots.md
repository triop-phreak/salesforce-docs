---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cd1867ebe14dd023ed84ce2930dcb66776bbaf5673ae950c8e93017d25b6abb
title: "Example: Compare Content Slots with an A/B Test"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_comparing_content_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_content_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e84f67bf78771365ded1b52ade63b9502ee274dd06788472ff1f5b70efc1d836
description: Use an A/B test to find out which of two creative content sets in a content slot gets more registered shoppers to check out. This example compares the content sets against a control group, with checkout rate as the key metric.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Example: Compare Content Slots with an A/B Test

Use an A/B test to find out which of two creative content sets in a content slot gets more registered shoppers to check out. This example compares the content sets against a control group, with checkout rate as the key metric.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The site is losing customers during the checkout process. You want to eliminate checkout as a variable, though the impact that creative pieces have on conversion rate isn't clear. You create two content assets, each representing a different set of creative content, and a slot configuration for each.

To create a test like this one, see [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.") and [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

## Test Configuration

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:37.5%">
          <col style="width:37.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97015e71">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97015e74">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97015e77">Why</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">A/B Test ID</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 "><code>Creative-Test-1</code></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">Identifies the test in the A/B Tests list. Enable the test.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">Key metric</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 "><code>Checkout Rate</code></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">Measures how many visits lead to checkout, which is where the site loses
              customers.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">Participation expiration</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 "><strong class="uicontrol">Per Session</strong></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">The same customer can see different content in different visits. The customer
              enters a test group again when they return.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">Schedule</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 ">All day, the coming Monday through Wednesday</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">Qualifier</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 "><code>Registered Customers</code> customer group</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">Segments</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 ">
              <ul>
                <li>Test group 1, allocated 40%</li>

                <li>Test group 2, allocated 40%</li>

              </ul>
            </td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">The remaining 20% goes to the control group.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e71 ">Slot configurations</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e74 ">Two slot configurations, one for each content asset. Assign each configuration
              to its matching test group.</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d97015e77 ">Each test group sees one set of creative content. The control group sees the
              current content.</td>

          </tr>
        </tbody>
      </table>

## Results

After the test runs several days, one test group shows a higher `Average Discount Amount with Coupon` metric, but the other shows a higher `Checkout Rate`, the key metric.

The `Average Discount Amount with Coupon` metric is higher because the content includes a coupon code, while the other content doesn't. Based on these findings and the impact during checkout, the marketing department moves forward with a site-wide creative effort based on the winning piece.

#### See Also

- [Content Slots in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_content_slots.htm&release=264.0.0&type=5 "You can embed a content slot in any part of your storefront site, to show products, categories, content assets, or static HTML based on a schedule. A content asset can be a flash graphic, product carousel, product search result set, or marketing graphic. Use Business Manager to create and schedule a slot configuration, instead of changing storefront code.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")
- [A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5 "Review examples of A/B tests for promotions, content slots, search sorting, and product templates.")