---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c26b347605b8e001d03030fd6662c3a6e1319fe4f68fb5e68126d1f8b87d0ad0
title: Set Up the Media Planning Center App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_media_planning_center_app_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_media_planning_center_app_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d6ab3ac5de7030c1f0ddf1e4162580be00161be9ffa2d87b91cba1bd174942f
description: The Media Planning Center app manages media plans, analyzes spending, and optimizes budget.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Media Planning Center App

The Media Planning Center app manages media plans, analyzes spending, and optimizes budget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20045e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20045e38 ">To install Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20045e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

After the app installs you must define the time frame of the media plan for budget allocation and set your spend and success measures.

1. Install the Media Planning Center app.
    1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
    2. Select the app and click **Get it Now**.
    3. Click **Next**.
2. Define the time frame you want to plan your budget allocation for.
    
    The time frame is made up of two components, the date range and the increments that this range is subdivided into.
    
    1. Select the increments.
    2. Set the date range using the calendar. As you set the dates, a preview of your budgeting plan appears at the bottom of the page and changes as you make adjustments.
        
        ![timeframe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_timeframe.png)
        
        Partial date ranges that conflict with your selected increments aren’t supported. If you select monthly increments and have a date range with a partial month in it, the partial month is auto-selected as the entire month. The same applies to weekly, and quarterly increments.
    3. To set your plan according to your organization’s fiscal calendar, select **Use Workspace custom calendar**.
        
        ![timframe month](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_custom.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note You must have a custom calendar setup in your workspace. Contact your account manager for more information.
        
        It’s suggested that you have custom calendar installed for the previous year, as well as the current one. This way you can compare by correlating date ranges.
    4. Click **Next**.
3. Select the dimensions by which you want to perform your budget allocation and define the hierarchy between them.
    1. These dimensions can be any dimensions that you have in your workspace. You can have a total of 5 dimensions.
    2. It’s recommended that you select dimensions that are at a high level and denote activity types you can strategize by. For example, channel, platform, strategy, market, and target audience.
        
        ![hierarchy level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_hierarchy.png)
    3. As you make your selections, the dimensions are placed in a hierarchy relative to one another. The lowest level represents the level the budget is allocated for. Each level is a summation of the levels below it, and the top level represents the sum.![level diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_hierarchy_levels.png)
    4. To change the positions of the different levels in the hierarchy, drag a level and change the position if needed.
    5. Click **Next**.
4. Define the measurement you use to visualize media cost in your workspace.
    
    The Media Planning Center must know how you measure cost because all of its comparisons, forecasts, and optimization calculations are cost-based.
    
    These calculations treat your selected spend measurement as the historical ‘actual’ spend value, which is aligned with your ‘planned’ spend for example, your budget.
    
    You can use any measurement that you have in the system, such as mapped measurements, calculated measurements, or even system-generated calculated measurements.
    
    ![measure spend](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_cost_measurement.png)
5. Define which measurements (KPIs) you use to measure the success of your objectives.
    1. Select **Single KPI**, if you have one objective.
    2. Select **Multiple KPIs by Objective**, if you have more than one objective and each one is measured differently. Then, select the dimension that holds your objective values from the dropdown.
        
        ![measure success](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_measure_success.png)
    3. After selecting your dimension, all the objective values available for the selected dimension appear. You now must define how you want to measure the objective. For example, if your objective is to increase awareness, what measurement do you use to quantify awareness? Is it Impressions? Is it Reach?
        
        ![objectives](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_objectives.png)
    4. Click **Next**.
6. Review the outline of your plan and when you’re done click **Finish**.
    
    ![review and validate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_review.png)