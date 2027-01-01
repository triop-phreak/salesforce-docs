---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de56cbce80b7a2f888d84bde8a8655b00487ab914e444639bcdb05cf3989e44c
title: B2C Commerce Einstein Privacy and Consent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_privacy_and_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_privacy_and_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a755102af723be60115958389237e83c0fe4d4202764c54bd381ca0ab6b2081
description: Set the default tracking preference for your site, and review how opting out of tracking changes each B2C Commerce Einstein feature.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Privacy and Consent

Set the default tracking preference for your site, and review how opting out of tracking changes each B2C Commerce Einstein feature.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

With every click, Einstein collects shopper browsing events and updates the shopper's predictive model in real time to calculate the most relevant experiences for the shopper.

Einstein uses a do-not-track cookie to limit tracking for B2C Commerce shoppers who prefer not to be tracked. In Business Manager, the privacy preference sets the default tracking behavior for all new sessions on the site. For new sites, the default setting is Disabled, so Einstein doesn't collect tracking data until you turn it on.

To set the default privacy preference, see [Set Privacy Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5 "When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information."). Then review how opting out of tracking changes each B2C Commerce Einstein feature. Overall functionality impact relates to the number of shoppers who opt out of tracking.

## Product Recommendations

This table describes the impact of using do-not-track (DNT) cookies for B2C Commerce Einstein product recommendations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e64">
              <p style="margin-bottom:0;">Recommender Strategies</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e70">
              <p style="margin-bottom:0;">Impact</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e76">
              <p style="margin-bottom:0;">Result</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recommender Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e64 ">
              <p style="margin-bottom:0;">Recent top selling</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e70 ">
              <p style="margin-bottom:0;">Works</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e76 ">You can still serve recommendations to the shopper, but Einstein doesn't use
              the shopper's purchase activity to improve strategy recommendations.</td>

          </tr>
          <tr class="">
            <td data-label="Recommender Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e64 ">
              <ul>
                <li>Shoppers who viewed also viewed</li>

                <li>Shoppers who viewed ultimately bought</li>

                <li>Shoppers who bought also bought</li>

                <li>Product affinity algorithm</li>

                <li>Recent most viewed</li>

              </ul>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e70 ">
              <p style="margin-bottom:0;">Works</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e76 ">You can still serve recommendations to the shopper, but Einstein doesn't use
              the shopper's activity to improve strategy recommendations.</td>

          </tr>
          <tr class="">
            <td data-label="Recommender Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e64 ">Complete the Set</td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e70 ">Works</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e76 ">Complete the Set recommendations function as expected. Do-not-track
              cookies have no impact on Complete the Set recommendations, because they
              aren't personalized to individual shopper activities.</td>

          </tr>
          <tr class="">
            <td data-label="Recommender Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e64 ">
              <p style="margin-bottom:0;">Recently viewed</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e70 ">
              <p style="margin-bottom:0;">Doesn't work</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e76 ">
              <p style="margin-bottom:0;">Do-not-track disables activity tracking, so you can't follow a
                shopper's recently viewed activity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommender Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e64 ">
              <p style="margin-bottom:0;">Real-time personalized</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e70 ">
              <p style="margin-bottom:0;">Doesn't work</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e76 ">
              <p style="margin-bottom:0;">Do-not-track disables activity tracking, so you can't follow a
                shopper's behavior and personalize recommendations.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Commerce Insights and Search Dictionaries

This table describes the general impact for Einstein Commerce Insights and Einstein Search Dictionaries in B2C Commerce.

  
| Feature | Impact | Result |
| --- | --- | --- |
| Einstein Commerce Insights | Works | Still displays results, excluding the data of shoppers who have opted out. |
| Einstein Search Dictionaries | Works | Continues to work. Einstein doesn't use search queries from a do-not-track shopper to suggest recommendations. |

## Predictive Sort

When shoppers don't consent to tracking, Einstein doesn't calculate a Predictive Sort score.

This table describes the impact of using DNT cookies for B2C Commerce Einstein Predictive Sort.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e278">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e284">
              <p style="margin-bottom:0;">Impact</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e290">
              <p style="margin-bottom:0;">Result</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e278 ">
              <p style="margin-bottom:0;">Predictive Sort as only attribute</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e284 ">
              <p style="margin-bottom:0;">Doesn't work</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e290 ">
              <p style="margin-bottom:0;">If a merchant uses only Predictive Sort as a sorting rule, the
                fallback sorting order is equivalent to product indexing order in
                the search index. The same sorting order occurs when there are no
                sorting rules on a page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e278 ">
              <p style="margin-bottom:0;">Predictive Sort as one of several attributes in the sorting rule</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e284 ">
              <p style="margin-bottom:0;">Works</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e290 ">
              <p style="margin-bottom:0;">Einstein ignores the Predictive Sort attribute.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e278 ">
              <p style="margin-bottom:0;">Predictive Sort as part of a Dynamic Attribute</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e284 ">
              <p style="margin-bottom:0;">Works</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e290 ">
              <p style="margin-bottom:0;">The calculation occurs as normal, but Einstein omits the Predictive Sort
                score.</p>
            </td>

          </tr>
        </tbody>
      </table>

To mitigate do-not-track risks for Predictive Sort, include Predictive Sort in an existing dynamic sorting rule. This method includes the sorting rule as a combination of different attributes.

For example, a sorting rule can be weighted with data such as text relevancy on keyword search results pages or active data on category grid pages.

## Search Recommendations

This table describes the impact of using DNT cookies for B2C Commerce Einstein Search Recommendations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e393">
              <p style="margin-bottom:0;">Type of Recommendation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e399">
              <p style="margin-bottom:0;">Impact</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30449e405">
              <p style="margin-bottom:0;">Result</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type of Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e393 ">
              <p style="margin-bottom:0;">Popular searches</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e399 ">
              <p style="margin-bottom:0;">Works</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e405 ">You can still serve recommendations to the shopper, but Einstein doesn't use
              the shopper's activity to improve strategy recommendations.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e393 ">
              <p style="margin-bottom:0;">Recent searches</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e399 ">
              <p style="margin-bottom:0;">Doesn't work</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e405 ">
              <p style="margin-bottom:0;">Do-not-track disables activity tracking, so you can't follow a
                shopper's recently viewed activity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e393 ">
              <p style="margin-bottom:0;">Suggested searches</p>
            </td>

            <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e399 ">
              <p style="margin-bottom:0;">Doesn't work</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e405 ">
              <p style="margin-bottom:0;">Depends on recent searches.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Einstein Data Usage by Feature](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_data_usage_features.htm&release=264.0.0&type=5 "As an Einstein customer, it is important for you to know what data is being used in B2C Commerce and B2B Commerce products. These tables list the data that is used by each feature.")
- [B2C Commerce Einstein Data Sources](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_and_data.htm&release=264.0.0&type=5 "B2C Commerce Einstein uses catalog, order, and clickstream data to personalize the storefront.")