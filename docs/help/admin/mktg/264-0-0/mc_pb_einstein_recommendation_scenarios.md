---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6906493d8699eb454eeff133ee5b3859658f2bb68067d9323535815187a54da0
title: Einstein Recommendation Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_einstein_recommendation_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_recommendation_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25c0648bccfe7134ae9ad87f9065fccf00f0ec782347b133e36eb2f3c9adba1
description: These scenarios help you produce Einstein Recommendations for email or the web in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Recommendation Scenarios

These scenarios help you produce Einstein Recommendations for email or the web in Marketing Cloud Engagement.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip To apply custom logic to a scenario, use Rule Manager.

## Reference Item Scenarios

These scenarios require one or more specific reference items. These items typically include a value passed in a SKU or CATEGORY parameter via a recommendation call or email HTML content.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e57">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e60">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e63">Catalog Field Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e66">Collect Field Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Bought Bought</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who bought the item passed in the
              parameter also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Bought Bought Merge</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who bought any of the items passed in the
              parameter for this cart also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackCart</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Click Bought</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who clicked the item passed in the
              parameter also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Category Bought</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who viewed an item in the category
              attribute passed in the <kbd>category=</kbd> parameter
              also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Category View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers and visitors who viewed an item in the category
              attribute passed in the <kbd>category=</kbd> parameter
              also viewed these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p style="margin-bottom:0;">ContentID</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Search Bought</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who used the search term passed in a
              <kbd>search=</kbd> parameter bought these
              items.
            </td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Search View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who used the search term passed in a
              <kbd>search=</kbd> parameter viewed these
              items.
            </td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p style="margin-bottom:0;">ContentID</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">The most popular item based on purchases, clicks, or views with
              the attribute passed in the <kbd>category=</kbd>
              parameter. When no attribute is passed, but the
              <kbd>item</kbd> parameter is included, the system
              chooses a reference item tag value at random.
            </td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Tag Intersection</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Most popular items with an intersection of attributes that match
              the attributes of the parameter value for the item viewed by the
              subscriber or visitor.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Tag Recent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Newly available items with the attribute passed in the
              <kbd>category=</kbd> parameter. When no attribute is
              passed, but the <kbd>item</kbd> parameter is included,
              the system chooses a reference item tag value at random.
            </td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p>Attribute</p>
              <p style="margin-bottom:0;">Release Date</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Tag Enjoyed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Most viewed and purchased items with the attribute passed in the
              <kbd>category=</kbd> parameter. When no attribute is
              passed, the system chooses a reference item tag value at random. Use
              at least one Collect field.
            </td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackPageView</p>
              <p>trackCart</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">Tag Top Rated</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Top rated item with the attribute passed in the
              <kbd>category=</kbd> parameter. When no attribute is
              passed, the system chooses a reference item tag value at
              random.
            </td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>ContentID</p>
              <p>Attribute</p>
              <p style="margin-bottom:0;">Rating</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">View Bought</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who viewed the item passed in the
              parameter also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">View View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who viewed the item passed in the
              parameter also viewed these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p style="margin-bottom:0;">ContentID</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e57 ">View View Merge</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e60 ">Subscribers or visitors who viewed any of the items passed in the
              parameter for this cart also viewed these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e63 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e66 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackCart</p>
            </td>

          </tr>
        </tbody>
      </table>

## User Data Scenarios

These scenarios are based on a user’s Predictive Intelligence profile and personal site behavior.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e536">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e539">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e542">Catalog Field Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e545">Collect Field Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">Bought Bought Last Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who bought the last item added to the
              cart also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">
              <p>trackCart</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">Bought Bought Last Purchase</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who bought the item last purchased also
              bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">Favorite Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Most popular items with attributes that match the subscriber’s or
              visitor’s interest based on their affinity profile. These
              recommendations are based on the user’s top affinity. Returns the
              most popular items that match the single top tag on their weighted
              affinity graph.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">Attributes</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">Last Views Merge</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who viewed any of the last 7 items viewed
              by this subscriber or visitor also viewed these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p style="margin-bottom:0;">ContentID</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">Recently Viewed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Any of the last 7 items viewed by the subscriber or
              visitor.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p style="margin-bottom:0;">ContentID</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">User Affinities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Recommendations based on the user’s complete affinity profile.
              Returns items that match the top five affinities listed in their
              contact profile, based on purchases, clicks, and views over time.
              Preference is given to items that are tagged with multiple
              attributes on the top five affinity list.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">Attributes</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">View Bought Last Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who viewed this item in a cart also
              bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">
              <p>trackPageView</p>
              <p>trackCart</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">View Bought Last Purchase</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who viewed the item last purchased by
              this subscriber or visitor also bought these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">View View Last Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who viewed this item in the cart also
              viewed these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackCart</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e536 ">View View Last Purchase</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e539 ">Subscribers or visitors who viewed the item last purchased by the
              subscriber or visitor also viewed these items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e542 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e545 ">
              <p>trackPageView</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
        </tbody>
      </table>

## Site Data Scenarios

These scenarios are based on the collected aggregated site behavior. No information is personalized at the user level.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e846">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e849">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e852">Catalog Field Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43075e855">Collect Field Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e846 ">New Releases</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e849 ">This information includes 100 items across the site where the
              ReleaseDate parameter is in the past 14 days. The values are sorted
              by newest date.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e852 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">ReleaseDate</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e855 ">trackPageView</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e846 ">Top Enjoyed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e849 ">Most popular products across the site based on a combination of
              viewed and purchased items.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e852 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p>ContentID</p>
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e855 ">
              <p>trackPageView</p>
              <p>trackCart</p>
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e846 ">Top Grossing</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e849 ">Highest grossing items in terms of total revenue
              generated.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e852 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e855 ">
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e846 ">Top Sellers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e849 ">Top selling products across the site based on units sold.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e852 ">
              <p>SKU</p>
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e855 ">
              <p style="margin-bottom:0;">trackConversion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e846 ">Top Views</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e849 ">Up to 100 of the most viewed items across the site.</td>

            <td data-label="Catalog Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e852 ">
              <p>SKU</p>
              <p>ProductCode</p>
              <p style="margin-bottom:0;">ContentID</p>
            </td>

            <td data-label="Collect Field Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d43075e855 ">trackPageView</td>

          </tr>
        </tbody>
      </table>