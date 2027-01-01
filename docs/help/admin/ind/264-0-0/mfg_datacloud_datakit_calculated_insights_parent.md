---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4675c7568e4d4a95cf94644c57449ea3a4581a7baeee71dfccfe9a2b01709d23
title: Manufacturing Cloud Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datakit_calculated_insights_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_calculated_insights_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80cf4b9585928761745cfc6d38ee5212e2c6cdc8c1fcecfa9cddeae80e835201
description: Calculated insights are metrics created by using complex calculations that aggregate data based on numerous factors. The Manufacturing data kit contains predefined calculated insights that help sales and service managers analyze data related to asset revenue, customer revenue, and customer cases. Sales and service managers can use these calculated insights to elevate service operations, focus on high revenue-generating assets, and optimize scheduled maintenance of assets. The insights are created based on the digital state in Data 360 and are automatically recalculated when the base data changes.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Calculated Insights

Calculated insights are metrics created by using complex calculations that aggregate data based on numerous factors. The Manufacturing data kit contains predefined calculated insights that help sales and service managers analyze data related to asset revenue, customer revenue, and customer cases. Sales and service managers can use these calculated insights to elevate service operations, focus on high revenue-generating assets, and optimize scheduled maintenance of assets. The insights are created based on the digital state in Data 360 and are automatically recalculated when the base data changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Calculated insights are actionable because you can view them in CRM Analytics to understand data patterns, and you can build segments to analyze your customers. See [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&type=5&language=en_US) for more details.

## Calculated Insights in the Manufacturing Data Kit

Review the calculated insights that are included in the Manufacturing data kit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37937e88">Calculated Insight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37937e91">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Asset Lifetime Revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the lifetime revenue that a manufacturer generates from all sales
                and service activities related to an asset. The lifetime revenue for an asset is calculated
                by aggregating the revenue generated from the direct orders and work orders related to the
                asset. This calculated insight derives revenue values from the Asset Revenue Components and
                aggregates the results by asset.</p>
              <p style="margin-bottom:0;">Sales and service managers can use this calculated insight to make informed decisions
                about asset management, pricing strategies, and resource allocation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Asset Revenue Components</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the revenue that a manufacturer generates for an asset
                from different revenue streams. This calculated insight aggregates information
                from the Asset Revenue From Direct Sales and the Asset Revenue From Services
                calculated insights and groups the results by account and asset.</p>
              <p style="margin-bottom:0;">Sales and service managers can use this calculated insight to understand the revenue
                generated for an asset from each revenue stream.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Asset Revenue From Direct Sales</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the lifetime revenue that a manufacturer generates from direct
                orders for a specific asset. This calculated insights aggregates revenue from sales orders
                for an asset.</p>
              <p style="margin-bottom:0;">Sales managers can use this calculated insight to optimize sales performance and maximize
                revenue from orders.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Asset Revenue From Services</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the lifetime revenue that a manufacturer generates from services,
                repairs, and maintenance activities performed on a specific asset. This calculated insights
                aggregates revenue from work orders for an asset.</p>
              <p style="margin-bottom:0;">Sales and service managers can use this calculated insight to analyze the profitability
                from services and improve asset service strategies.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Count Of Closed Cases By Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates all cases in Closed status for an asset.</p>
              <p style="margin-bottom:0;">Service managers can use this calculated insight to monitor the resolution of cases
                related to specific assets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Count Of Closed Cases By Customer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates all cases in Closed status for an account.</p>
              <p style="margin-bottom:0;">Service managers can use this calculated insight to track the progress and resolution of
                customer issues.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Count Of Open Cases By Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates all open cases for an asset.</p>
              <p style="margin-bottom:0;">Service managers can use this calculated insight to prioritize assets with a high number
                of open cases.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Count Of Open Cases By Customer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates all open cases for an account.</p>
              <p style="margin-bottom:0;">Service managers can use this calculated insight to focus on resolving open cases for
                high-value customers or customers with the most urgent issues.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Count Of Total Cases By Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the total number of cases for an asset. This calculated insight
                considers cases in all statuses.</p>
              <p style="margin-bottom:0;">Service managers can use this calculated insight to understand the overall asset
                performance and customer satisfaction for the asset.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Count Of Total Cases By Customer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the total number of cases for an account. This calculated insight
                considers cases in all statuses.</p>
              <p style="margin-bottom:0;">Service managers can use this calculated insight to gauge the level of customer
                satisfaction and identity trends in customer issues.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e88 ">Customer Lifetime Revenue From Assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37937e91 ">
              <p>This insight calculates the lifetime revenue that a manufacturer generates from the sale
                and service of assets to a specific account. This calculated insight aggregates the
                lifetime revenue from the assets purchased by the account. It also aggregates the service
                and maintenance activities performed on the assets that the customer owns.</p>
              <p style="margin-bottom:0;">Sales and service managers can use this calculated insight to analyze the long-term
                revenue potential for a customer and identify opportunities to upsell and cross-sell
                products and services.</p>
            </td>

          </tr>
        </tbody>
      </table>