---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be4320d632ecf3cbe9afab806e444c22da40d59e4c4f40e2bbcd684655db185
title: Monitor Usage for Consumption-Based Products in Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_monitor_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a7fbf5a2fa15429c0db4574653183c91178c44e2219ba431ee1114d644a41b
description: Digital Wallet Consumption Cards provides consumption information for monitoring and observing usage trends over time. It uses Data 360 core features to collect usage data from various services, process it in near real-time, and store the consumption records as data lake objects (DLOs). This architecture allows Digital Wallet to provide granular, unified tracking of consumption-based products, including Data 360, Agentforce, and more.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Monitor Usage for Consumption-Based Products in Digital Wallet

Digital Wallet Consumption Cards provides consumption information for monitoring and observing usage trends over time. It uses Data 360 core features to collect usage data from various services, process it in near real-time, and store the consumption records as data lake objects (DLOs). This architecture allows Digital Wallet to provide granular, unified tracking of consumption-based products, including Data 360, Agentforce, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12043e67">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12043e67 ">To access Consumption Cards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12043e67 ">View Consumption </td>

        </tr>
      </tbody>
    </table>

## How Does Digital Wallet Track Consumption?

Digital Wallet gives you a variety of ways to monitor your consumption, helping you do the following:

- Understand your total usage spanning all active contracts that have the same Digital Wallet-enabled products
- Track overall product usage to understand how much you’ve used and how much you have left
- Detect trends over time and identify patterns for better budgeting and buying decisions

Consumption information is updated multiple times a day but can take longer in some situations. If the information in Digital Wallet differs from your invoice, your monthly statement is the definitive source of truth for consumption details.

## Consumption Cards Homepage

If your org uses Data Cloud in production and sandbox environments, Digital Wallet displays usage for both environments. Active entitlements for Data Cloud sandboxes say “Sandbox” in the relevant card name. See Salesforce Help: [Data Cloud in a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox.htm&language=en_US) for more information. If the sandbox card has been retired, any remaining credits or storage allocations have been moved to the production card.

![Consumption Cards homepage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-homepage-numbered-with-dc-sandbox.png)

- **Last Processed** (1) – The date and time that Digital Wallet last synced your org’s usage data. Time is in your org’s default time zone.
- **Card Name** (2) – Name of the Digital Wallet consumption card.
- **Credits or Capacity Consumed** (3) – The total credits or capacity your org has used from that consumption card since the Last Processed date and time.
- **Credits or Capacity Remaining** – (4) The credits or capacity your org has left on that card’s entitlement until it reaches the total credits or capacity amount.
- **Total Credits or Capacity** – (5) The number of credits or capacity allocated to your org through the contracts that feed into that card’s entitlement.
- **Start Date** (6) – When the contract that feeds into that card began. If you see “Multiple” instead of a date here, then multiple contracts are fueling the card.
- **End Date** (7) – When the contract that feeds into that card ends. If you see “Multiple” instead of a date here, then multiple contracts are fueling the card.
- **Contract** (8) – Click the contract number or “Multiple” to go to see a list view of the contracts containing the entitlements associated with that card and how the usage has been drawn down from the contracts. If you see “Multiple” instead of a single contract number, then multiple contracts are fueling the card.
- **Pricing Model or Retired Badge** (9) – Indicates the pricing model for the contract or if a card has been retired. Retired indicates that the remaining entitlements have been converted and added to another existing card. For example, the remaining entitlements for a Data Cloud sandbox card were moved to its production card.

Retired cards appear as long as the contract associated with them is active. The historical consumption data for the retired card appears only on the retired card, while any new consumption appears on the production card.

## Ways to Monitor Consumption

As your company draws down your credits and capacity, Digital Wallet gives you a variety of ways to monitor your consumption:

- A bird’s eye view of your org’s usage.
- Bar charts detailing data on a specific day and time period.
- Tables and pie charts that drill down into consumption by service or resource type.
- Out-of-the box Data 360 reports and Tableau Next visualizations that provide deep insights to analyze current usage and predict future trends.

![Consumption Insights page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-insights-pie-chart.png)

- **[Buying Models for Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_buying_models.htm&release=264.0.0&type=5)**  
    Salesforce consumption-based products, such as Agentforce and Data 360, have multiple buying models: pre-purchased, pre-committed, pay-as-you-go, and unlimited. Digital Wallet supports the usage tracking and analysis for all of these buying models.
- **[View Consumption by Type, Org, and Time Period in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_nav_usage_insights.htm&release=264.0.0&type=5)**  
    The Consumption Insights page in Digital Wallet enables you to dig into the consumption data for a set of usage types within a time period or on a specific day.
- **[Digital Wallet-Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&release=264.0.0&type=5)**  
    Consumption-based products that have been enabled in Digital Wallet have an associated consumption card on the Consumption Cards tab in Digital Wallet. You can also find links to each product’s rate card and information on what counts as usage (usage types).
- **[Spot Potential Overages with Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_spot_overages.htm&release=264.0.0&type=5)**  
    Learn how to spot potential consumption overages in your org’s via your Digital Wallet homepage, the Digital Wallet Consumption Insights page, the Consumption Threshold Alerts flow, or the Monthly Account Summary email, if you receive one.
- **[Multi-Contract Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_multiple_contracts.htm&release=264.0.0&type=5)**  
    A multi-contract scenario happens when your company purchases the same Digital Wallet entitlement under multiple contracts on the same org. Learn how to identify a multi-contract sceanrio in Digital Wallet.
- **[Understand Entitlement Pooling for Data Cloud One](https://help.salesforce.com/s/articleView?id=xcloud.wallet_entitlement_pooling.htm&release=264.0.0&type=5)**  
    In a Data Cloud One configuration, Data 360 pools your entitlements in the home org, while all other products, such as Flex Credits, keep separate entitlements in the org in which usage is generated.
- **[Consumption Overviews in the Monthly Account Summary](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monthly_account_summary.htm&release=264.0.0&type=5)**  
    The Monthly Account Summary email is a monthly usage statement you can use to get an overview of your org’s consumption. Learn more about it on this page.
- **[Data Aggregation Types and Calculations in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_aggregation_types.htm&release=264.0.0&type=5)**  
    Dig into the way Digital Wallet amasses and calculates your consumption data within each Digital Wallet card.

#### See Also

- [Digital Wallet-Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&release=264.0.0&type=5 "Consumption-based products that have been enabled in Digital Wallet have an associated consumption card on the Consumption Cards tab in Digital Wallet. You can also find links to each product’s rate card and information on what counts as usage (usage types).")
- [Consumption Insights Dashboard (Data 360 Reports)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.")
- [Consumption Analytics Dashboard (Tableau Next)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_dash.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard, powered by Tableau Next, provides deeper and actionable usage insights. It enables you to drill down to granular analysis for standard consumption tags, for example, flex credits usage per agent or action, and Data 360 consumption by resource.")
- [_Salesforce Help_: Billing Considerations for Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_billing_considerations.htm&language=en_US)
- [_Salesforce Help_: Pre-Commit Usage Types for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_usage_types.htm&language=en_US)