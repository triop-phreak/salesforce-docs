---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07428b4d38d26bcb7ecbb2f9b0cb03d68d6872dcf82a508286e2dfdf7d791dad
title: Sample Strategies for Next Best Action Recommendations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_sample_strategies_for_next_best_action_recommendations_70912.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_sample_strategies_for_next_best_action_recommendations_70912.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97e85e30dacc730cbf072c71b2979c5b0e4e63ea84a025f5dd183b052e1c6f9b
description: In Multiplay Subscription Management, a strategy called SFI-NBARecommendationStrategy is used to search for and display the recommended products in the Next Best Action section of the agent console. Here's an overview of the rules that are implemented by this strategy along with suggestions for setting up new rules.
products:
  - Communications
release: "264"
---
# Sample Strategies for Next Best Action Recommendations (Managed Package)

In Multiplay Subscription Management, a strategy called SFI-NBARecommendationStrategy is used to search for and display the recommended products in the Next Best Action section of the agent console. Here's an overview of the rules that are implemented by this strategy along with suggestions for setting up new rules.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To access this strategy and view or modify it, see [Customize the Criteria for Recommending Next Best Action](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_criteria_for_recommending_next_best_action_70859.htm&release=264.0.0&type=5 "The secret sauce of next best action recommendations is the strategy. A strategy is a process automation flow that holds all the decision points, criteria, and values for determining whether retention or lock-in products are recommended for a subscriber. Based on the values you provide in the strategy, the strategy returns a list of products that match the specified search criteria. The strategy ensures that the best products are returned for a given subscriber's usage patterns.").

Here are the criteria considered by SFI-NBARecommendationStrategy to decide if a subscriber is eligible for a next best action recommendation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e62">
              <p style="margin-bottom:0;">Recommendation Eligibility Criteria</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e68">
              <p style="margin-bottom:0;">For Lock-in Recommendation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e74">
              <p style="margin-bottom:0;">For Retention Recommendation</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recommendation Eligibility Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e62 ">
              <p style="margin-bottom:0;">Churn Score</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e68 ">
              <p style="margin-bottom:0;">Low (less than 20)</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e74 ">
              <p style="margin-bottom:0;">High (60 or higher)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommendation Eligibility Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e62 ">
              <p style="margin-bottom:0;">Tenure</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e68 ">
              <p style="margin-bottom:0;">More than three months</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e74 ">
              <p style="margin-bottom:0;">More than three months</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommendation Eligibility Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e62 ">
              <p style="margin-bottom:0;">Payment Frequency Trend</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e68 ">
              <p style="margin-bottom:0;">Not considered</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e74 ">
              <p style="margin-bottom:0;">Trending down (less than 0)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommendation Eligibility Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e62 ">
              <p style="margin-bottom:0;">Last 30 Days Usage (GB)</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e68 ">
              <p style="margin-bottom:0;">Not considered</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e74 ">
              <p style="margin-bottom:0;">Trending down (less than 0)</p>
            </td>

          </tr>
        </tbody>
      </table>

If a subscriber meets the criteria for a next best action recommendation, then SFI-NBARecommendationStrategy looks for products that meet the following criteria.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e186">
              <p style="margin-bottom:0;">Recommendation Product Criteria</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e192">
              <p style="margin-bottom:0;">For Lock-in Recommendation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e198">
              <p style="margin-bottom:0;">For Retention Recommendation</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recommendation Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e186 ">
              <p style="margin-bottom:0;">Product Type</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e192 ">
              <p style="margin-bottom:0;">Lock-in Add On</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e198 ">
              <ul>
                <li>
                  <p>Retention Add On</p>
                </li>

                <li>
                  <p>Retention Top Up</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommendation Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e186 ">
              <p style="margin-bottom:0;">Main Feature Term in Days</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e192 ">
              <p style="margin-bottom:0;">365</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e198 ">
              <p style="margin-bottom:0;">Not considered</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommendation Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e186 ">
              <p style="margin-bottom:0;">Main Feature Unit of Measure</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e192 ">
              <p style="margin-bottom:0;">GB</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e198 ">
              <p style="margin-bottom:0;">GB</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recommendation Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e186 ">
              <p style="margin-bottom:0;">Main Feature Quantity</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e192 ">
              <p style="margin-bottom:0;">&gt;= Last 30 Days Usage (GB) * 12</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e198 ">
              <p style="margin-bottom:0;">&gt;= Last 30 Days Usage (GB) </p>
            </td>

          </tr>
        </tbody>
      </table>

In the default implementation, SFI-NBARecommendationStrategy returns the following recommendation products:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e321">
              <p style="margin-bottom:0;">Recommended Product</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e327">
              <p style="margin-bottom:0;">For Lock-in Recommendation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18064e333">
              <p style="margin-bottom:0;">For Retention Recommendation</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recommended Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e321 ">
              <p style="margin-bottom:0;">Product Name</p>
            </td>

            <td data-label="For Lock-in Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e327 ">
              <p style="margin-bottom:0;">8GB Data for 12 Months</p>
            </td>

            <td data-label="For Retention Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d18064e333 ">
              <p style="margin-bottom:0;">5GB 500 Minutes &amp; 500 Texts 30 Days</p>
            </td>

          </tr>
        </tbody>
      </table>

You can modify the strategy to consider different criteria in determining if a subscriber is eligible for a next best action recommendation. For example, you could create more heavily discounted products for subscribers with a higher churn score. Alternatively, you could consider different trends in determining eligibility for retention recommendations.

Further, you can consider and define different salient features on recommendation products. For example, on broadband products, you might consider upload or download speed rather than data usage, while on monthly subscription products you might consider monthly spend as a search criterion.

You could also extend your strategy to select the best match in the recommended products by filtering the recommendations based on price, quantity, or other criteria.