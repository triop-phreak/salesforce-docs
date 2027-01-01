---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 229028fb09df22ac52758080bbf8df4b9f71d79eb070f384f785187a2351357e
title: "Example: Compare Search Sorting Rules with an A/B Test"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_comparing_search_sorting.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_search_sorting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368f3e41a4851ecf5ea122978c2a2c6947d9142937267164ca6b8723982f20f2
description: Use an A/B test to find out which of two sorting rules produces the highest revenue for a category. This example uses the Top Sellers and Best Margin active data to define two new sorting rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Example: Compare Search Sorting Rules with an A/B Test

Use an A/B test to find out which of two sorting rules produces the highest revenue for a category. This example uses the Top Sellers and Best Margin active data to define two new sorting rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You want to know whether sorting a category by top sellers or by best margin produces more revenue than the sorting rule that the site uses today. Before you create the test, define the two sorting rules.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50652e71">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50652e74">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50652e77">Why</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e71 ">Notifications</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e74 ">An email address</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e77 ">B2C Commerce sends an email when the key metric reaches statistical
              significance. Enable the test.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e71 ">Key metric</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e74 "><code>Average Order Value</code></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e77 ">Measures the revenue each sorting rule produces per order.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e71 ">Participation expiration</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e74 "><code>Session</code></td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e77 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e71 ">Schedule</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e74 ">August 2 through August 31</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e77 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e71 ">Qualifier</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e74 "><em>Everyone</em> customer group</td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e77 ">The test is available to all customers.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e71 ">Segments</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e74 ">
              <ul>
                <li>A segment that sets <em>Top Sellers</em> as the default sorting rule for a
                  search refined by that category, allocated 50%</li>

                <li>A segment that sets <em>Best Margin</em> as the default sorting rule for a
                  search refined by that category, allocated 45%</li>

              </ul>
            </td>

            <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d50652e77 ">The control group gets a different rule, <em>Fastest Sellers</em>, because it's
              configured site-wide as the default for that category. The control group is
              allocated 5%.</td>

          </tr>
        </tbody>
      </table>

## Results

You replicate the test in July, and it takes effect on August 2. You check the results occasionally, but there's no clear conclusion. The test ends on August 31, and you check the results for a final time. There were minimal differences among the groups for some metrics, including `Average Order Value`, but even with 2,500 orders, none of these differences were statistically significant.

## Follow-Up Test

Redesign the `Top Sellers` and `Best Margin` rules to use Sales Velocity for the last 7 days, instead of the last 365 days. This change might show whether the sort order is more responsive to current trends. Copy the test and run it again for the 30 days after Labor Day. The changes to the sorting rules themselves are enough to affect the test. It's not necessary to change the test groups. Replicate the changed sorting rules and the copied A/B test to production.

Two weeks later, an email indicates that the `Top Sellers` rule shows a statistically higher `Average Order Value`. The timeliness of the active data was the key difference. Select the `Top Sellers` rule as the default.

#### See Also

- [Sorting Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_sorting_rules.htm&release=264.0.0&type=5 "Use B2C Commerce sorting rules to control the order in which search results appear to help your customers quickly find the products they’re interested in.")
- [A/B Test Sorting Rule Inheritance for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_sorting_rule_inheritance.htm&release=264.0.0&type=5 "Sorting rules that you assign to categories in an A/B test follow the same inheritance as sorting rules in a campaign. To get the result you want, assign rules only to the categories whose rule changes, and let the other categories inherit.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")
- [A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5 "Review examples of A/B tests for promotions, content slots, search sorting, and product templates.")