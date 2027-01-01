---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c848b048af964bb31f6fe559d805a92c1cb32fd2b716cc5c00d96252f9a8cf47
title: Focus Your Strategic Efforts with Sales Account Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_plans_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_plans_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31546ee2e8b388da463b67f6078e84bfbcdfb7e49b123252c3e1cff70327d559
description: In a sales account plan, you can research and analyze accounts, set objectives with actionable metrics, and keep tabs on growth and development.
products:
  - Sales Cloud
release: "264"
---
# Focus Your Strategic Efforts with Sales Account Plans

In a sales account plan, you can research and analyze accounts, set objectives with actionable metrics, and keep tabs on growth and development.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_warning.png)

Warning Turning on sales account plans in Government Cloud Plus orgs can send data outside the authorization boundary. Contact your Salesforce account executive for more details.

## Accessing Sales Account Plans

Access sales account plans from the Account Plans related list on the account home page.

![An Account record page showing the Account Plans related list and the button to create an account plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_related_list.png)

Or, from the App Launcher, search for Account Plans.

## Getting to Know Your Account Plan

The sales account plan details page is your home for long-term account growth strategy planning.

![The sales account plan details page, with the Account Information panel expanded](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_dashboard.png)

Review account KPIs (1), find an overview of the account plan details (2), and capture and evaluate customer needs (3). Determine and track measurable objectives (4), and go to the account’s buyer relationship map (5).

## Viewing Key Metrics on the Account Plan KPIs Dashboard

The Account Plan KPIs dashboard shows the number of open opportunities by stage for an account. The dashboard shows up to 10 stages with the most open opportunities, but open opportunities in other stages are grouped in Other. Closed opportunities, both won and lost, aren’t included in the count of opportunities.

You can’t customize the Account Plan KPIs dashboard. However, you can add your own dashboard by using Lightning App Builder.

![The Account Plan KPIs dashboard, showing open opportunities for an account by stage, revenue, and opportunity win rate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_kpi.png)

The Account Plan KPIs dashboard also provides these metrics.

 
| KPI | DESCRIPTION |
| --- | --- |
| Revenue | The sum of amounts from Closed Won opportunities for the quarter, either current or previous. |
| Opportunity Win Rate | The percentage of Closed Won opportunities for the quarter. The Opportunity Win Rate is calculated from Closed Won opportunities where the Amount field is populated. The number of Closed Won opportunities is divided by the total number of closed opportunities (both won and lost), and then the result is multiplied by 100. |

## Identifying and Evaluating Account Needs

In the SWOT Analysis panel, identify the account’s strengths, weaknesses, opportunities, and threads. This analysis helps remove barriers and implement new strategies for your long-term growth strategy. Format and organize your thoughts with the built-in rich text editor.

![The expanded SWOT Analysis panel, showing strengths, weaknesses, opportunities, and threats](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_needs_swot.png)

In the Customer Landscape and Competitive Landscape panels, gather details that help your sales teams fully understand the account’s biggest areas of opportunity and risk within the marketplace.

![The sales account plan details page with callouts for the Customer Landscape and Competitive Landscape sections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_needs_landscapes.png)

## Identifying Potential Sales Opportunities with Product Whitespace

The Product Whitespace map shows top-selling products from Closed Won opportunities in the past year across related accounts so that you can find potential products for upselling and cross-selling. By default, the map shows product data for the account associated with the account plan. When the account is part of a hierarchy, the map includes data for up to four other accounts closest to it in the hierarchy.

You can’t customize the Product Whitespace map, but you can modify which information appears. To adjust the default view, click **Account Hierarchy** (1) and select up to 20 accounts to show. View data by product family or name (2), and filter by metrics such as opportunity product amount, count, or quantity (3).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To show the amount metric in the Product Whitespace map, give users Read access to the Total Price field on Opportunity Products in their profile or permission set.

Lighter colors represent zero or lower values of the metric, and darker colors represent higher values. The maximum value helps calculate the range of values represented by a color. As a result, small values can appear in white, and similar values can appear in two different colors despite being close.

![The Product Whitespace map for an account hierarchy, showing products by opportunity product count. The lighter colored tiles represent lower values, while darker colored tiles represent higher values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_whitespace.png)

## Measuring Account Growth Objectives

The Objectives panel shows progress toward measurable goals that support your long-term growth strategy for the account. Measure the currency, percent, or number value that aligns with a specific goal, such as achieving a certain amount of revenue. To calculate an objective’s current value automatically, use a calculation definition that identifies the specific object, field, and other conditions you care about, and then select specific records to track. See [Sales Account Plan Objectives, Measures, and Calculation Definitions](https://help.salesforce.com/s/articleView?id=sales.account_plans_objective_measures.htm&release=264.0.0&type=5 "Add specific, actionable, and measurable goals to your team’s long-term growth strategy with sales account plans. When adding an objective to a sales account plan, you can specify how to measure the objective, select a calculation definition, and select related records. The objective measure, calculation definition, and related records selections determine how the objective tracks activity and how the objective’s current value updates.").

![The Objectives panel, showing two objectives with values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_plans_objectives.png)

The Strategic Tracker (1) links to sales action plans that organize the specific tasks and events for your sales team members as they work toward an objective. See [Strategic Tracker with Sales Action Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_strategic_tracker.htm&release=264.0.0&type=5 "Give your sales team members specific steps to complete as they work toward completing account plan objectives. Each objective’s Strategic Tracker uses sales action plans to organize the tasks and events that you want team members to complete.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Sales action plans are available on a rolling basis starting in Spring ’25. To access sales action plans in a sandbox, they must be available in production first. Then, run the Match Production Licenses to Sandbox tool or request a refresh. See [Push Updated Licenses to Sandbox Orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_licenses_and_sandbox.htm&type=5&language=en_US).

To see a more detailed view of the objective, select **View Objective** (2) from the objective’s actions dropdown.

## Visualizing Account Contacts

Gain insight into the relationships between the account’s contacts by easily linking to the account’s buyer relationship map from an account plan. When the Buyer Relationship Map is turned on, you can access the map from an account plan with one click.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Buyer Relationship Map is managed separately from sales account plans.

#### See Also

- [Set Up Sales Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_setup.htm&release=264.0.0&type=5 "To get started with long-term account growth strategies, turn on sales account plans, assign a permission set, update page layouts, and set up related features.")
- [Select Who Can Use Sales Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_setup_assign_users.htm&release=264.0.0&type=5 "By default, only Salesforce admins can access the sales account plan objects. To get your sales teams started with account planning, assign the Manage Account Plans permission set to them and optimize your sharing settings.")
- [Manage a Sales Team](https://help.salesforce.com/s/articleView?id=sales.sales_core_manage_sales_team.htm&type=5&language=en_US)
- [Buyer Relationship Map](https://help.salesforce.com/s/articleView?id=sales.buyer_relationship_map.htm&type=5&language=en_US)
- [_Knowledge Article_: Account Plan KPIs Dashboard Stage Groupings](https://help.salesforce.com/s/articleView?id=003876651&type=1&&language=en_US)