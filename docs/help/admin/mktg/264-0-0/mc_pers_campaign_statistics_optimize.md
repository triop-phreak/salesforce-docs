---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bd5d5908b1f337762e7ccf7f42a96f4f5679c572106bbd4da39623c3cb14fb9
title: Campaign Statistics Optimizations by KPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_campaign_statistics_optimize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_optimize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 386b4bec2e4872df7d7823a7a7523ef666d875b8b03d4d1894dec1ae553e8973
description: Every campaign and use case is distinct, with their own nuances. However, when thinking about how to improve and optimize your campaign performance, these general guidelines can help.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Campaign Statistics Optimizations by KPI

Every campaign and use case is distinct, with their own nuances. However, when thinking about how to improve and optimize your campaign performance, these general guidelines can help.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.914473684210524%">
          <col style="width:22.861842105263158%">
          <col style="width:58.223684210526315%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66613e40">
              <p style="margin-bottom:0;">
                <strong>Key Performance Indicator (KPI)</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66613e49">
              <p style="margin-bottom:0;">
                <strong>What You See in Campaign Statistics</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66613e58">
              <p style="margin-bottom:0;">
                <strong>Recommended Optimizations</strong>
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key Performance Indicator (KPI)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e40 ">
              <p style="margin-bottom:0;">Click-Through Rate (CTR)</p>
            </td>

            <td data-label="What You See in Campaign Statistics" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e49 ">
              <p style="margin-bottom:0;">Control is beating the test click-through rate.</p>
            </td>

            <td data-label="Recommended Optimizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e58 ">
              <p>Consider changing one of these campaign components.</p>
              <ul>
                <li><strong>Messaging</strong>—Make the messaging more engaging.</li>

                <li><strong>Look and feel</strong>—Create a more prominent
                  call-to-action.</li>

                <li><strong>Recommendations</strong>—Review the recipe for potential
                  optimizations.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Performance Indicator (KPI)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e40 ">
              <p style="margin-bottom:0;">Conversion Rate</p>
            </td>

            <td data-label="What You See in Campaign Statistics" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e49 ">
              <p>Control is beating the test conversion rate.</p>
              <p style="margin-bottom:0;">Note: In many cases, the conversion rate can be the goal-completion rate.</p>
            </td>

            <td data-label="Recommended Optimizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e58 ">
              <p>Consider changing one of these campaign components, or consider pausing the campaign and revisiting your hypothesis.</p>
              <ul>
                <li><strong>Placement</strong>—Is the campaign distracting the visitor from
                  converting? Consider a different placement in a less distracting
                  location.</li>

                <li><strong>Customer journey</strong>—Is the campaign disrupting the
                  customer journey? Consider re-evaluating your hypothesis and changing
                  when the campaign triggers.</li>

                <li><strong>Recommendations</strong>—Is the recipe recommending items that
                  are distracting the visitor from their path to conversion? </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Performance Indicator (KPI)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e40 ">
              <p style="margin-bottom:0;">Average Order Value (AOV)</p>
            </td>

            <td data-label="What You See in Campaign Statistics" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e49 ">
              <p style="margin-bottom:0;">Control is beating the test average order value.</p>
            </td>

            <td data-label="Recommended Optimizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e58 ">
              <p>Consider changing one of these campaign components:</p>
              <ul>
                <li><strong>Offers or promotions</strong>—Is the campaign displaying an
                  offer that would lower the total purchase price? Are you seeing a
                  correlated increase in conversion rate?</li>

                <li><strong>Recommendations</strong>—Is the campaign recommending
                  lower-priced products? Consider adjusting the recipe, possibly by
                  adding a price inclusion rule.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Performance Indicator (KPI)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e40 ">
              <p style="margin-bottom:0;">Revenue Per User (RPU)</p>
            </td>

            <td data-label="What You See in Campaign Statistics" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e49 ">
              <p style="margin-bottom:0;">Control is beating the test revenue per user.</p>
            </td>

            <td data-label="Recommended Optimizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e58 ">
              <p>Revenue per user is a combination metric derived from the average order value and conversion rate. If the test experience is losing revenue per user, consider other optimizations listed in this chart. </p>
              <p>In addition, evaluate whether you selected the optimal audience for your campaign. Consider these examples:</p>
              <ul>
                <li>First-time purchasers could be turned off by your upsell attempts, while returning customers could be more receptive. Consider limiting the upsell campaign to returning purchasers.</li>

                <li>A campaign with an offer targeted at frequent visitors could be unnecessary. In fact, you could be training your customers to wait for offers before making a purchase. Consider limiting this type of campaign to new or lapsed visitors.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Performance Indicator (KPI)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e40 ">
              <p style="margin-bottom:0;">Impression Volume</p>
            </td>

            <td data-label="What You See in Campaign Statistics" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e49 ">
              <p style="margin-bottom:0;">Impression volume is below expectations.</p>
            </td>

            <td data-label="Recommended Optimizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e58 ">
              <p>Review the campaign and experience targeting rules.</p>
              <ul>
                <li>Is the audience for this campaign too narrow? Consider relaxing the targeting rules.</li>

                <li>Are the actions or pages targeted by the campaign tracking properly? Test the targeted actions yourself across browsers and devices and in an incognito window, and confirm they’re working properly. For web campaigns, use the <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-debugger.html" target="_blank">Campaign Debugger</a> feature in the Salesforce Interactions SDK Launcher Chrome Extension to validate that you see the action tracked.</li>

                <li>If the campaign targets a page element that loads slowly, it can prevent the campaign from rendering for visitors with poor internet connections. Work with your developer to confirm the web template is built properly and performant.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Performance Indicator (KPI)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e40 ">
              <p>Bounce Rate</p>
              <p style="margin-bottom:0;">(track bounce rate using a third-party analytics platform, such as Google Analytics)</p>
            </td>

            <td data-label="What You See in Campaign Statistics" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e49 ">
              <p style="margin-bottom:0;">The test experience causes a higher bounce rate or shorter visits, without conversion, than control.</p>
            </td>

            <td data-label="Recommended Optimizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d66613e58 ">
              <p>Your campaign could be distracting or annoying to your visitors.</p>
              <ul>
                <li>Review the campaign configuration and rules, and confirm that they’re configured properly. For example, a popup on every page load of a visit could be annoying. A best-sellers recommendations campaign targeting the checkout page could also be annoying or distracting.</li>

                <li>Review your hypothesis carefully, and determine if the campaign could be annoying or frustrating to your visitors. </li>

                <li>Ensure that your campaign loads quickly and, if it's replacing existing content, that it doesn’t flicker. Slow-loading campaigns can frustrate visitors. If your campaign isn’t loading with the rest of the page, work with your developer to improve the template.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Developer Documentation_: Campaign Debugger](https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-debugger.html)