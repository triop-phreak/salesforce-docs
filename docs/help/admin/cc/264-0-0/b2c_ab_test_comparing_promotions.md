---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e39fc2c64af70d7f195ecda1b240a78c702d98ec55de875bc8a0da748c352921
title: "Example: Compare Promotions with an A/B Test"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_comparing_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47980b8c763f6a105cab33ccb2d352708df39e281ad1bc0d03173ed5aa49edd8
description: Use an A/B test to find out which of three order-level promotions drives the most conversions. This example compares free shipping, a percentage discount, and a fixed-amount discount against a control group.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Example: Compare Promotions with an A/B Test

Use an A/B test to find out which of three order-level promotions drives the most conversions. This example compares free shipping, a percentage discount, and a fixed-amount discount against a control group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You're preparing a new campaign and want to know which promotion to use. You need an answer before the summer clearance begins next Monday. You compare these promotions:

- Free shipping on orders over $100
- 10% off orders over $100
- $25 off orders over $200

To create a test like this one, see [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.") and [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

## Test Configuration

Before you create the test, make sure that the three promotions exist in Business Manager. Create the test on a staging instance, and then replicate it to production.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:37.5%">
          <col style="width:37.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22035e87">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22035e90">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22035e93">Why</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">A/B Test ID</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 "><code>Content Promotion Test</code></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">Identifies the test in the A/B Tests list. Enable the test.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Notifications</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 ">An email address</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">B2C Commerce sends an email when the key metric reaches statistical
              significance.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Key metric</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 "><strong class="uicontrol">Orders</strong></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">The test looks for the promotion with the highest conversion rate. Also compare
              <code>Average Order Value</code>, which you want to maximize, and
              <code>Average Discount Amount</code>, which you want to minimize.
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Participation expiration</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 "><strong class="uicontrol">Per Customer</strong></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">Customers who return during the test see the same promotion. B2C Commerce
              tracks the assignment in the customer profile.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Qualifier</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 "><code>Everyone</code> customer group</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">All customers can participate.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Segments</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 ">
              <ul>
                <li>Free Shipping over 100, allocated 30%</li>

                <li>10% off 100, allocated 30%</li>

                <li>$25 off 200, allocated 30%</li>

              </ul>
            </td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">Business Manager automatically allocates the remaining 10% to the control
              group.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Slot configurations</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 ">Three configurations for the Header Banner slot, each with the banner for one
              promotion. Assign each configuration to its matching segment.</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">Each segment sees a banner that advertises its promotion. The control group
              sees the current banner.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e87 ">Schedule</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e90 ">Starts at midnight and ends at 9 PM on Saturday</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d22035e93 ">The test finishes before the summer clearance begins on Monday. The test takes
              effect at midnight after you replicate it.</td>

          </tr>
        </tbody>
      </table>

## Results

On the Results page, you see these differences between the segments:

- Orders. The Free Shipping over $100 segment shows a statistically significant difference in Order Rate at 5%. The other segments show a roughly equal Order Rate of 4%.
- Average Order Value. The $25 off $200 segment has a statistically significant difference at $59.50. The other segments show a roughly equal Average Order Value around $47.
- Average Revenue per Visit. The Free Shipping over 100 segment is higher, but the difference isn't statistically significant.

You conclude that the Free shipping over $100 and $25 off $200 promotions perform better than the control group. Use these two promotions for your site.

#### See Also

- [A/B Test Rank Precedence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_rank_precedence.htm&release=264.0.0&type=5 "When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.")
- [Campaigns and Promotions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_campaigns_and_promotions.htm&release=264.0.0&type=5 "In the Business Manager Online Marketing module, create campaigns and A/B tests that act as wrappers, containing experiences that include promotions, content slots, and sorting rules. Slot configurations and sorting rules, however, don't require assignment to campaigns or A/B tests to take effect. Slot configurations can be scheduled outside the context of an A/B test. A default sorting rule can be set for a category in a storefront catalog outside the context of a campaign or A/B test.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")
- [A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5 "Review examples of A/B tests for promotions, content slots, search sorting, and product templates.")