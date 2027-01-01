---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cca285909cf220be05a944fd0357880aeb3a09ebbd2a73b04160d0412bd7de
title: How Affinities are Calculated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_calculated_affinities_how_calculated.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_how_calculated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1c9ce27a88aaeca0ad3a4cb69fc217b23c45b4df66a34f186722696d9ce1dd
description: Personalization uses a standard summation model when calculating affinity. This model uses various factors that dictate affinity scoring output.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# How Affinities are Calculated

Personalization uses a standard summation model when calculating affinity. This model uses various factors that dictate affinity scoring output.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20821e36">factor</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20821e39">score effect</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e36 ">Engagement Signals</td>

          <td data-label="score effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e39 ">Engagement signals defined on the calculated affinity object function as event
            definitions. When an engagement signal is registered that is referenced in a
            calculated affinity (eg. product view), the affinity score is automatically updated.
            Real-time CA’s update in real-time.</td>

        </tr>
        <tr class="">
          <td data-label="factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e36 ">Signal Strength</td>

          <td data-label="score effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e39 ">Engagement signals strength is classified as high, medium, or low. A high
            strength signal affects a score by 5 points, a medium signal by 3 points, and a low
            signal by 1 point. Signal strength values impact the overall score in either the
            positive or negative direction, depending on their individual impact settings.
          </td>

        </tr>
        <tr class="">
          <td data-label="factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e36 ">Signal Impact</td>

          <td data-label="score effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e39 ">You can define whether engagement signals have a positive or negative impact on
            the affinity score. For example, you can define certain signals (views, add to carts,
            or purchases) as positive, and other signals (returns or complaints) as negative.
            Positive signals add points to the affinity score. Negative signals subtract points
            from the score.</td>

        </tr>
        <tr class="">
          <td data-label="factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e36 ">Lookback Window</td>

          <td data-label="score effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e39 ">The lookback window defines how far back engagement events are referenced for
            affinity calculations. For example, for a lookback of 30 days, the affinity
            calculation includes only engagement events that occurred in the last 30 days.</td>

        </tr>
        <tr class="">
          <td data-label="factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e36 ">Decay</td>

          <td data-label="score effect" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e39 ">
            <p>Affinity decay considers how recently, and how often, engagement occurs within
              the lookback window, and uses an exponential model when calculating the decay of the
              affinity value.</p>
            <p style="margin-bottom:0;">Following the calculated insight refresh schedule (every hour for
              real-time calculated insights), Personalization calculates affinity decay using a
              batch process. The decay calculation exponentially decreases the affinity to 1% of
              its starting value over the defined lookback window in days.</p>
          </td>

        </tr>
      </tbody>
    </table>

To better understand how affinity is calculated, refer to this example configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20821e111">Configuration Setting</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20821e114">Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e111 ">Affinity Type</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e114 ">Real-Time</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e111 ">Lookback Window</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e114 ">30 days</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e111 ">Decay</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e114 ">Enabled</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e111 ">Affinity Object</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e114 ">Goods Product</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e111 ">Selected Object Fields</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e114 ">Brand</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e111 ">Engagement Signal (Strength; Impact)</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20821e114 "><a name="persnl_calculated_affinities_how_calculated__ul_wnw_5ll_thc"><!-- --></a>
            <ul id="persnl_calculated_affinities_how_calculated__ul_wnw_5ll_thc">
              <li>Product View (Low; Positive)</li>

              <li>Add to Cart (Medium; Positive)</li>

              <li>Purchase (High; Positive)</li>

              <li>Return (Medium; Negative)</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

When you save these configuration settings, a real-time affinity calculated insight is created and added to the profile data graph you selected when defining the calculated affinity. As engagement signals are registered, the affinity calculation updates the score based on signal strength and impact. As an example, this table shows an engagement pattern for a single day, and the associated score impact for each engagement.

  
| Signal Registered | Impact | Brand Score |
| --- | --- | --- |
| View | +1 | BrandA: 1 |
| View | +1 | BrandA: 2 |
| View | +1 | BrandA: 3 |
| Add to Cart | +3 | BrandA: 6 |
| Purchase | +5 | BrandA: 11 |

The affinity score starts at 0, increases for positive engagement signals, and decreases for negative engagement signals. Decay is factored in using a batch process that’s based on the calculated insight refresh schedule.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important When defining affinity engagement scoring for use with targeting rules, segmentation logic, and recommendation filters, make sure to consider the rate at which engagement signal scores can increase or decrease. Creating a rule or segment that targets people with a very high affinity score can require a lot of engagement events before reaching the affinity level you set. For example, defining only two, low-strength engagement signals for an affinity, but creating a rule or segment with an affinity score minimum of 70, can result in very few people becoming eligible for the rule or segment.

#### See Also

- [Using Calculated Affinities](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_using.htm&release=264.0.0&type=5 "Calculated affinities (CAs) measure characteristics that indicate a natural interest in or liking of an object. You can create real-time calculated affinities, and use them with personalization decision targeting rules, segments, and recommendation filters, to generate highly-focused personalized content based on customer preferences.")
- [Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&release=264.0.0&type=5 "An engagement signal is a set of data that provides information about an engagement action performed by an individual. Examples of engagement signals include purchases, web clicks, opening or responding to an email response, or downloading a PDF.")
- [Configure a Real-Time Calculated Affinity](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_rt_configure.htm&release=264.0.0&type=5 "Define calculated affinity within specific boundaries. These boundaries include the selected data space, objects, and fields that you want to calculate affinity against, and within a defined engagement timeframe. You also specify the strength of an engagement signal, and the relative impact the signal has when calculating the affinity.")
- [Calculated Affinities](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities.htm&release=264.0.0&type=5 "Calculated affinities enable you to gauge an individual’s interest in objects and their selected attributes. The output of a calculated affinity provides a numerical score to indicate preference. Personalization uses this value in segmentation, decision targeting, recommendation filtering, and when grounding Salesforce AI Agents to improve decision-making, enhance personalized output, and build trust.")