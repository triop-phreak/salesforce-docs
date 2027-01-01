---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c679d92596d52bb39b34a605b17922fdbe07d9ae46c87c80a5cbd0684e7db1d2
title: Analyze Your Data with Reporting and Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reporting_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reporting_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26c2207fa9ddb9f090a6100552ed5efeb365500962b2de0bea7f66e1eb4970ca
description: Use the multiple reporting options available in TPM to analyze data that’s stored in processing services and in Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Analyze Your Data with Reporting and Analytics

Use the multiple reporting options available in TPM to analyze data that’s stored in processing services and in Salesforce.

Here are the available reporting and analytics options:

- TPM Profit and Loss Statements (P&L) to view promotion and individual account performance.
- Lightning Reports and Dashboards for simple, out-of-the-box reports.
- Real-time Reporting for flexible account and promotion reporting.
- Trade Promotion Effectiveness (TPE) to create custom analytical reports, for example, Trend Analysis and Process Event Analytics dashboards.

## TPM P&L

Here’s the list of profit and loss statements available.

- Account Plan P&L: To review account plans and promotion KPIs in real-time. An account plan P&L can have data for up to 18 months. You can configure multiple account P&Ls—one for each customer type. You can create a separate account plan P&Ls for manufacturers and retailers. In an account plan, you can group different KPIs, aggregate weekly and monthly data, and view data at product hierarchy levels. See [Create an Account Plan View](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_create_view.htm&release=264.0.0&type=5 "Configure filters for time frame, customer, and products into a named account plan view from the Trade Calendar P&L page. You can copy, rename, or edit views afterward.").
- Customer Business Plan (CBP): To manage sales forecasts with configurable and editable building blocks. Similar to account plan P&Ls, you can group KPIs, aggregate weekly and monthly data, and view data at product hierarchy levels. However, unlike account plans, in CBPs, you can adjust the baseline volume. To use CBPs, you must configure Business Years. In a CBP, you can see data for only one Business, whereas in an account plan you can see data for up to 18 months. See [Create a Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_cbp_create.htm&release=264.0.0&type=5 "Create a Customer Business Plan (CBP) for an account and product category to set the KPIs you want to track for that combination.").
- Promotion P&L: To analyze promotions—the planned and actual values. You can configure promotion P&Ls to view manufacturer and retailer KPIs, real-time calculations for the KPIs, total and weekly data, and the sell-in and sell-out time frames.
- Promotion Scenario Planning: To review and compare multiple promotion scenarios. You can create up to five scenarios with 15 KPIs. The KPIs in a promotion scenario are calculated in real-time. See [Create a Scenario](https://help.salesforce.com/s/articleView?id=ind.tpm_cbp_scenario_edit_kpis.htm&release=264.0.0&type=5 "Create a scenario in your customer business plan (CBP) from the promotion and KPI data of your active CBP. Exclude promotions from a scenario and observe the impact of KPI adjustments in the CBP.").
- Promotion-Account Plan Integration: To review the real-time impact of a promotion on your account plan. Integrate an account plan report on the promotion page with configurable KPIs and see how the promotion impacts the account plan without saving the promotion. See [Embed Reports on Promotion Record Page](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_embedding_rtr_reports.htm&release=264.0.0&type=5 "To see the impact of a promotion on an account plan, embed an account plan real-time report on the Promotion page. The report appears at the top of a promotion record and the KPIs can be filtered—for example, by the promotion record's account and year.").
- Rate-based Fund P&L: To view the KPIs related to a rate-based fund. You can configure the P&L to show the actual and planned KPI values at multiple product levels.
- Claims P&L: To view the KPIs related to a claim-tactic. You can configure the P&L to see the actual and planned values for the products added to the claim-tactic.

## Lightning Reports and Dashboards

Create reports by using the data that are stored in Salesforce. For example, Checkbook dashboard, Claims dashboard, and Funds reports. The reports typically use KPI mapped values. See [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&type=5&language=en_US) and [KPI Maps](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_map_parent.htm&release=264.0.0&type=5 "KPI maps link Salesforce fields on promotions, tactics, and funds to the KPI values calculated and stored in CG Cloud Processing Service, so those values sync back to your records.").

## Real-Time Reports

Create reports by using the data stored in CG Processing services. You can use out-of-the-box real-time reports or configure new ones depending on your requirements. When you configure a real-time report, add filter criteria, group KPIs, create different layouts, or create user-specific views. See [Configure a Real-Time Report](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_configure_rtr.htm&release=264.0.0&type=5 "Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.").

## TPE

Use data-driven dashboards to analyze trade promotion data, evaluate the effectiveness of a promotion, and plan future promotions. See [Trade Promotion Effectiveness](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpe.htm&release=264.0.0&type=5 "Trade Promotion Effectiveness (TPE) is a CRM Analytics solution that provides dashboards for analyzing trade promotion data and evaluating promotion effectiveness.").

- **[Real-Time Reporting](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr.htm&release=264.0.0&type=5)**  
    Real-Time Reporting (RTR) builds fact-based account and promotion reports using the same KPIs and calculation rules as a P&L, giving live visibility during planning, execution, and post-event analysis.
- **[Trade Promotion Effectiveness with CRMA](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpe.htm&release=264.0.0&type=5)**  
    Trade Promotion Effectiveness (TPE) is a CRM Analytics solution that provides dashboards for analyzing trade promotion data and evaluating promotion effectiveness.
- **[Trade Promotion Effectiveness Analytics with Tableau Next](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_overview.htm&release=264.0.0&type=5)**  
    Trade Promotion Effectiveness Analytics with Tableau Next uses a unified semantic data model in Data 360 to compare planned versus actual promotion KPIs, helping Key Account Managers, Finance, and Sales optimize future promotion planning.