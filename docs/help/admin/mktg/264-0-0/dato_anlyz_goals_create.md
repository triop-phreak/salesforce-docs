---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54603aa82a185370cc48516083a952812e8bd71606280746b5077fd4237fd81d
title: Create a Goal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_goals_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_goals_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26201ee294cde043a5eb98232d54feaa0c535c3343ed5510b9ad39e871f735d3
description: Use goals to track your campaign KPIs and improve the outcome.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Goal

Use goals to track your campaign KPIs and improve the outcome.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d89821e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d89821e38 ">To create and manage goals</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89821e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Analyze & Act** tab.
2. Expand **Goals** and then expand **Goals List**.
3. Click **Add New**.
4. In the **General** section:
    1. Name your Goal - This name is used as the name of the goal in the Goals List and the Scorecards subtabs.
    2. Select the measurement you want to target in your goal.
    3. Set the measurement type — Determine if your measurement is summable or non-summable. Non-summable measurements usually relate to percentage measurements. The measurement type affects how the goal is calculated.
    4. Determine how the goal’s success is measured:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">At Least</strong></td><td class="slds-cell-wrap">The goal is a success if the measurement is at least the given value or higher than the goal’s value. For example, when tracking CTR, set the lowest value that is considered successful as the baseline and any value higher than the baseline will be displayed as a success.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Exactly</strong></td><td class="slds-cell-wrap">The goal is a success if the measurement matches the exact value set for the goal. This goal type is suitable for measurements that calculate a budget.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">At Most</strong></td><td class="slds-cell-wrap">The goal is a success if the measurement is lower than the goal’s set value. This goal type is suitable for measurements like CPA.</td></tr></tbody></table>
    5. Set the goal’s time period, and the days to include. When tracking a campaign, you might want to set the goal’s date range to match the campaign’s start and end dates.
    6. If you want to make the time period more granular, you can apply a target value to the time period. For example, if you select **Quarter**, the goal monitors the results for every quarter in comparison to the set target value.
    7. Select a dimension for the goal to be affiliated with. For example, if you select **Campaign Name**, the goal monitors each campaign name in comparison to the target value. When selecting a dimension, you can set a Dimension Hierarchy that allows you to drill down your view when visualizing goals.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note The target value applies only to the selected dimension and not to its lower hierarchies.
    8. Define the goal’s granularity. For example, if your goal is monitoring five campaigns, you can apply a different value to each campaign, or you can apply a single goal value for all the entities. If you choose to apply multiple values, the **Values** section is populated with the relevant values.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note When choosing either a **Period Granularity** or a **Dimension**, the field you choose has to contain data relevant to the date range of the goal. If there’s no data included, the **Values** section can’t be populated.
    9. Set the ranges for the success rate of the goal.
    10. Select whether to set the goal’s value manually or automatically. The **Automatic** option is typically used for checking ongoing values against your initial planning, for example, comparing impressions to booked impressions. If you select **Automatic**, select the fill measurement from the dropdown.
    11. If you didn’t configure the period granularity, you can use prediction sampling to pace your goal by defining the number of days being measured. Prediction sampling affects only the Average Daily Value, Predicted, and Goal Delivery Rate fields.
    12. Select the rate calculation:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Target Until Today</strong></td><td class="slds-cell-wrap">Compares the number of impressions reached so far at the given pace to your desired goal and provides a percentage of the success rate on the dashboard.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Entire Goal</strong></td><td class="slds-cell-wrap">Calculates your goal’s success rate by comparing the current status to your ultimate target or the point you would be at currently within the goal’s date range. For example, a goal set to reach 3,000 impressions within 30 days would ideally reach at least 100 impressions per day to be successful.</td></tr></tbody></table>
    13. If you want your goal to **Run After** a specific data stream is processed, select the data stream from the dropdown.