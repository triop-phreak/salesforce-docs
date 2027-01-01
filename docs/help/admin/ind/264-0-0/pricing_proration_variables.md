---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e279ad44389238aa048d75d41a5b80d83d1354a222b65f91b5409ddcca31fb4d
title: Learn About the Proration Multiplier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_proration_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_proration_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 743ffdc180ac8c2da317b73a7ec3adace6685d88e73936b314c09ea1a3edd5d2
description: The proration multiplier is used to adjust the price of a product or service based on a customer’s usage. This multiplier can be calculated when a customer subscribes to a service partway through a pricing period or when there are changes to the service, such as upgrades, downgrades, or cancellations. The multiplier calculation is based on how long the customer uses the service during the pricing period.
products:
  - Revenue Cloud
release: "264"
---
# Learn About the Proration Multiplier

The proration multiplier is used to adjust the price of a product or service based on a customer’s usage. This multiplier can be calculated when a customer subscribes to a service partway through a pricing period or when there are changes to the service, such as upgrades, downgrades, or cancellations. The multiplier calculation is based on how long the customer uses the service during the pricing period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip Salesforce Pricing supports month-plus-day ‌proration types for any frequency term.

Here's how Salesforce Pricing calculates prorated subscription costs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106537e87">Subscription Prorate Precision</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106537e90">Calculate the Prorate Multiplier</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106537e93">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Subscription Prorate Precision" class="slds-cell-wrap" style="vertical-align:top;" headers="d106537e87 ">Month</td>

            <td data-label="Calculate the Prorate Multiplier" class="slds-cell-wrap" style="vertical-align:top;" headers="d106537e90 ">Calculate the duration of the subscription term in full months and divide it by
              the product’s subscription term. If the duration includes a partial month,
              Salesforce Pricing adjusts the total number of months to the nearest whole
              number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d106537e93 ">
              <p>A service costs $50 per month. If a customer subscribes on the 15th of the
                month and the month ends on the 30th, the customer only uses the service for half
                the month (15 days out of 30). </p>
              <p>To calculate the proration multiplier, use this
                formula - <code>Proration Multiplier = Time Used/ Total Time in Period
                  </code></p>
              <p>In this case: 15 days/ 30 days = 0.5</p>
              <p style="margin-bottom:0;"> To calculate the
                adjusted price: $50 X 0.5 = $25.</p>
            </td>

          </tr>
        </tbody>
      </table>