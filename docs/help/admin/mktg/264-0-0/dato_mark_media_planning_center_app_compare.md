---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d33f384df754768c6022ea5f2ec5b4e5c609ca47df6b5b3ae6072c35e4de4858
title: Compare Multiple Versions of the Same Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_media_planning_center_app_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_media_planning_center_app_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ac5c92df04ce877f1c229b678ae7396ab8bd95412bc251d5e9a0509aa7b065d
description: Media Planning Center Scenario Planning allows you to compare multiple versions of the same plan, by their projected KPIs.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Compare Multiple Versions of the Same Plan

Media Planning Center Scenario Planning allows you to compare multiple versions of the same plan, by their projected KPIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102464e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102464e38 ">To view installed Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102464e38 ">Admin, Power User, or Viewer</td>

          </tr>
        </tbody>
      </table>

With this view, identify the plan that’s likely to produce the best results for you. The existing scenarios for budget allocations appear at the top of your screen allowing you to manage multiple versions of the same plan from one instance. To see a demo, check out this [video](https://salesforce.vidyard.com/watch/xv4v6SVHNsNvh5fcQSvsZT).

1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **Media Planning Center** app.
3. To view an existing plan, click a plan from the scenario panel(1).
    
    ![buget allocation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_scenario.png)
4. To add a plan, click the + icon next to the scenario panel(2).
5. To copy a plan from an existing scenario, select **Copy from an Existing Scenario** and then select a scenario from the dropdown.
6. To create a plan from scratch, select **Start from Scratch**.
7. Click **Add**.
    
    After you add a scenario, the original scenario becomes the ‘main’ scenario and is identified with a crown icon. The main scenario acts as a focal point of comparison for additional scenarios created. For example, adding or changing budgeting figures in a new scenario immediately presents the difference between newly added budgets, and budgets that exist in the main scenario.
8. To see a simulation for the selected scenarios, select the **Simulate** tab.
    
    The simulation forecasts each plan’s KPI totals by the end of the plan’s defined timeframe.
    
    ![simulate tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_simulate.png)
9. To reconfigure, which of the multiple scenarios is considered to be the main scenario, click the menu icon, and then select **Set as main scenario**.
10. To change the forecasting method by which the KPIs are projected, on the left-hand side, select a forecasting method.
    
    ![forecast modes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_simulate_forecast.png)