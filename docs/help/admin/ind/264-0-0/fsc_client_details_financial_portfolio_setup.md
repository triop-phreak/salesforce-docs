---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbce932204fc621ca35bd56e3d2fbbbcb8d2a7d011bb892c97b6413350933ec5
title: Set Up and Configure Financial Portfolio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_client_details_financial_portfolio_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_client_details_financial_portfolio_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b43d0ea022dba89fff5c2390e016e73f5b7e31f1020d99a71d2a683ae66f1813
description: Set up Financial Portfolio by assigning permissions and configuring connectors, then create Financial Portfolio Configurations to define the cards, layout, and data sources that show on your advisors' Client Details pages.
products:
  - Financial Services
release: "264"
---
# Set Up and Configure Financial Portfolio

Set up Financial Portfolio by assigning permissions and configuring connectors, then create Financial Portfolio Configurations to define the cards, layout, and data sources that show on your advisors' Client Details pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d242280e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">To use Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">Agent Platform Builder permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">Execute Prompt Templates user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">To use Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242280e66 ">Data Cloud org: Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Create an Identity Resolution Ruleset](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset_create.htm&language=en_US)

## Set Up Financial Portfolio Using BridgeFT

Assign permissions, set up the Connector Library and BridgeFT connector to connect your client's custodial and portfolio performance data.

1. Assign Financial Services, Agentforce, Prompt Templates, and Data 360 permissions.
2. [Set up the Connector Library](https://help.salesforce.com/s/articleView?id=ind.fsc_connector_library.htm&release=264.0.0&type=5 "Connector Library provides one-click, certified data provider installations to automate ingestion, eliminate manual errors, and centralize real-time information for seamless activation. Admins can connect custodial and portfolio management data providers directly from Setup, without IT support. From a single interface, admins configure credentials, Data 360, advisor codes, and data streams to power advisor experiences like the Client Detail page and alerts.").
3. [Set up BridgeFT Connector](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_bridgeft_connector_overview.htm&release=264.0.0&type=5 "Unify custodial account data from BridgeFT with your Financial Services client records for a complete view of client wealth. The BridgeFT Connector for Agentic Advisor brings custodial and portfolio management data into Financial Services Cloud through the Connector Library.").

## Set Up Financial Portfolio by Connecting Custodial Data

Unify client custodial account data with your Financial Services client records for a complete view of client wealth without using the BridgeFT connector. Review the supported data ingestion methods that allow you to connect the data to Financial Services.

1. Assign Financial Services, Agentforce, Prompt Templates, and Data 360 permissions.
2. [Connect Custodial Data](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_connect_custodial_data.htm&type=5&language=en_US) without using BridgeFT.

## Create a Financial Portfolio Configuration

Create and manage Financial Portfolio configurations to define the cards, layout, and data sources for your advisor's Client Details pages.

Before you get started, create an [Identity Resolution Ruleset](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset_create.htm&language=en_US). Rulesets contain match and reconciliation rules that tell the customer data platform how to link multiple sources of data into a unified profile. Unified profile information is stored in data model objects created by the ruleset. The FSC Agentic Advisor Data Kit includes the FSC Individual Ruleset.

Chart Type Presets   
| Chart Type | Preset | Description |
| --- | --- | --- |
| Line Chart | Recent AUM Trend | See how a client's assets under management have shifted over a configurable date range, with the latest value and year-to-date change in view. |
| Bar Chart | Top Positions | Quickly identify a client's largest holdings by market value to assess concentration risk without digging into position details. |
| Bar Chart | Portfolio Drift | See where a client's actual allocation has drifted from targets by asset class so you can prioritize rebalancing conversations. |
| Bar Chart | Withdrawals and Deposits | Review a client's quarterly cash flow patterns and flag large withdrawals that may warrant a follow-up conversation. |
| Database | Account Performance Summary | Compare performance across all of a client's linked accounts for month, quarter, and year-to-date periods without leaving the record page. |
| Database | Tax Efficiency | Review year-to-date realized gains and closed positions to inform tax-loss harvesting strategies and year-end planning. |
| Database | Transaction Ledger | View clients most recent transactions across all linked accounts, with the ability to drill into counterparty and reference details. |
| Tree Grid | Hierarchical | Explore all of a client's positions in a drillable grid, organized by account and asset class, with the option to expand into individual lots. |
| Progress Bar | Liquidity Monitor | See whether a client's cash reserves meet the required minimum and quickly identify any liquidity shortfalls. |

1. In Setup, in the quick find box, find, and then select **Financial Portfolio**.
2. Click **New Configuration**.
3. Define your configuration.
    1. Enter a configuration **Name** and **Developer Name**.
    2. Enter a configuration description.
    3. Select an **Identity Resolution Ruleset**.
        
        Determines how to match customer records to this configuration. The Ruleset determines the data space. The FSC Agentic Advisor Data Kit includes the FSC Individual Ruleset.
    4. Click **Next**.
4. Add a card.
    1. In the **Basics** section, select a **Chart Type**.
        
        The card type determines how data is shown on the component. For example, display trends over time as a line chart or compare values as a bar chart.
    2. Select a card **Preset**.
        
        Presets pre-fill the card title, description, and chart mappings for a configuration template. Every card requires a preset to make sure that its chart mappings stay compatible with the data source.
    3. Enter a **Card Name**, **Developer Name**, and **Description**.
5. Configure the **Data Mappings** section.
    1. Select a **Flow**.
        
        The active autolaunched flow that supplies this card's data. You can change or clear this selection at any time.
    2. Add an **X-Axis Chart Mapping**. Enter a **Display Label**, **Field Name**, and select a **Type**.
        
        Plot your data by configuring the X-axis to see your chart in action.
    3. Add a **Y-Axis Chart Mapping**. Enter a **Display Label**, **Field Name**, and select a **Type**.
        
        Plot your data by configuring the Y-axis to set your series.
    4. Add a **KPI Mapping**. Enter a **Display Label**, **Field Name**, and select a **Type**.
        
        KPI Mapping is how you connect raw data to the specific metrics you want to track and show.
6. Configure the **Layout**.
    1. Select a **Tier**.
        
        The tier determines the level of details shown on the component. For example, KPI Only shows key performance indicators for the account.
    2. Select a **Section**.
        
        The section determines where the chart shows on the component.
7. Save and activate the configuration.