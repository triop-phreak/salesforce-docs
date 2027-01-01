---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b77f089a1616cd9466fd4456bdd182ff9ecab1d1cc11fac8968272fd9b2c9b9
title: Create a Budget Allocation Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_meridian_budget_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_budget_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a2397a92611c937f51f3fe3705d7b226be23c407de2a7d03c289f8f2820c32c
description: A budget allocation plan recommends how to distribute marketing spend across channels using your trained Meridian model. Before you change your spending, use the plan to maximize return on investment (ROI) for a fixed yearly budget or to find the yearly budget that reaches a target ROI or target marginal ROI.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Create a Budget Allocation Plan

A budget allocation plan recommends how to distribute marketing spend across channels using your trained Meridian model. Before you change your spending, use the plan to maximize return on investment (ROI) for a fixed yearly budget or to find the yearly budget that reaches a target ROI or target marginal ROI.

1. From the App Launcher, find and select **Marketing Intelligence**.
2. Select **Planning Center**, and then select **Meridian Modeling**.
3. From the row menu of a trained model, select **Budget Plan**. To use a different model, click **Change Model**.
4. Under **Budget Settings**, select an optimization goal and enter the budget or ROI target for that goal. Treat the value you enter as a yearly goal.
    
    The optimization goals are:
    
    - **Maximize ROI with Fixed Budget** uses the total yearly budget that you enter and assigns the budget across channels to maximize ROI.
    - **Target Marginal ROI with Flexible Budget** finds the yearly budget that reaches the marginal ROI that you enter. Enter the target as a decimal multiplier. For example, 1.3 means $1.30 returned per $1.00 spent.
    - **Target ROI with Flexible Budge**t finds the yearly budget that reaches the ROI you enter. Enter the target as a decimal multiplier. For example, 1.3 means $1.30 returned per $1.00 spent.
5. Click **Generate**.
6. Under **Recommended Budget**, select the start month. Optionally apply a **Monthly Index** or **Quarterly Index**.
7. Click **Apply**.
8. Review the recommended budget, and export it if needed.

By default, Meridian allocates the total yearly budget by channel and doesn’t break it down by month or quarter.

The monthly and quarterly indexes determine how the optimized budget is spread across the months or quarters in the period. Higher-index periods, such as peak seasons, receive a larger share of spend. Lower-index periods get less.

- **Monthly Index** shifts more of the budget into months when marketing is typically more effective.
- **Quarterly Index** shifts more of the budget into quarters when marketing is typically more effective.

#### See Also

- [Budget Reallocation in Marketing Intelligence (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_budget_reallocation_overview.htm&release=264.0.0&type=5 "Budget Reallocation analyzes campaign performance and recommends daily budget changes within or across channels. You review and approve every recommendation before Budget Reallocation applies the proposed change.")