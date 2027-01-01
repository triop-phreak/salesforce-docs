---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c03c6bb09ffc845a60be27a3fe63b8ae54a1e0ffe7856a1c9464dcca1ad1e376
title: View Consumption by Type, Org, and Time Period in Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_nav_usage_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_nav_usage_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56f392f5d3717a33ff86d52576b1bca5ddca36ac83dc28ec793b8105e2abb816
description: The Consumption Insights page in Digital Wallet enables you to dig into the consumption data for a set of usage types within a time period or on a specific day.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# View Consumption by Type, Org, and Time Period in Digital Wallet

The Consumption Insights page in Digital Wallet enables you to dig into the consumption data for a set of usage types within a time period or on a specific day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5848e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5848e66 ">To use Digital Wallet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5848e66 ">
              <p style="margin-bottom:0;">View Consumption user permission </p>
            </td>

          </tr>
        </tbody>
      </table>

From the Digital Wallet home page, click **View Consumption Details** to view this page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Because the Consumption Insights page must sync information from multiple sources, there can be missing data or delays in displaying data in the bar charts and other insights on this page. It’s recommended that you use the credit and capacity consumption data on the homepage as the latest snapshot of the data in the system. However, if the information in Digital Wallet differs from your invoice, your monthly statement is the definitive source of truth for consumption details.

![Shows Digital Wallet Consumption Insights page with callouts to describe the key features](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-insights-page-with-callouts.png)

1. A badge by the consumption card name indicates the pricing model or card status, if applicable (retired or dormant). See [Digital Wallet glossary](https://help.salesforce.com/s/articleView?id=xcloud.wallet_glossary.htm&release=264.0.0&type=5 "Review Digital Wallet’s key terms to help you understand your consumption data in Digital Wallet’s interface.") for pricing model descriptions.
2. To view overall usage for all the usage types associated with this card, look at the Credits Consumed, Credits Remaining, and Total Credits in the header. In the page header, the Credits Consumed value lists the credits consumed for the listed contract or multiple contracts. Click **Multiple** to see all active contracts for this org.
3. To change the time period, click the Consumption Period dropdown arrow above the bar chart. Select a time period from the list. You don't see historic usage details if you select a time period window that occurs before Digital Wallet was enabled for the entitlement you're viewing. The Credits Consumed value lists the credits consumed during the specified time period, and can include usage for both active and expired contracts.
4. Narrow the view to see only usage for a specific [Data Cloud One companion](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connections.htm&language=en_US) org, sandbox, scratch org, or Marketing Cloud Engagement tenant. Click the **View By** search box to select the desired org. Which options appear will vary based on consumption card.
    
    Data Cloud One companion orgs and sandboxes can be identified by their name and 18-digit org ID, while Marketing Cloud Engagement tenants can be identified by their tenant name (often company name or business unit) and Member ID (MID), if available. Alternatively, if the tenant name can't be determined, a Marketing Cloud Engagement tenant is listed as MCE: Enterprise ID (EID)-MID, for example, `MCE:526001200-526001200`.
5. To view usage for this card on a specific day, click the corresponding bar in the bar chart. Rollover text appears and shows the amount of usage consumed that day for all the usage types associated with the card.
6. Turn on **Show Breakdown** to see the usage types consumed in the bar chart.
7. Multipliers are specific to a usage type. See the feature's rate card for multiplier details. You can quickly access the rate card for a feature in [Digital Wallet-Enabled Features, Products, and Rate Cards](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&release=264.0.0&type=5 "Consumption-based products that have been enabled in Digital Wallet have an associated consumption card on the Consumption Cards tab in Digital Wallet. You can also find links to each product’s rate card and information on what counts as usage (usage types).").
8. To view consumption by type in as a pie chart, click the pie chart icon to the right of the table. To see more details about that segment, hover over a segment in the pie chart. The pie chart view is only available when enough data points are present.