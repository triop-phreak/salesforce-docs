---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46fc31168d5eeb72727a762cac1f69896ce85b045bea7e8845babba10517e55f
title: Analyze Report Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/ri_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.ri_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71aff3879bb19f93bc8f3526b266ad22e132edb5a1bbb896192426cef863b68d
description: Let Einstein Discovery for Reports augment your report with AI and comprehensive statistical analysis to produce Einstein Discovery-powered insights into your data. Einstein does the analytic heavy lifting for you. Your efforts aren’t required to group report data, or summarize it, or chart it (unless you really want to).
products:
  - Cross Cloud
release: "264"
---
# Analyze Report Data

Let Einstein Discovery for Reports augment your report with AI and comprehensive statistical analysis to produce Einstein Discovery-powered insights into your data. Einstein does the analytic heavy lifting for you. Your efforts aren’t required to group report data, or summarize it, or chart it (unless you really want to).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49449e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49449e72 ">To start an analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49449e72 ">Can Run Einstein Discovery for Reports</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note

- For an introduction, check out the [Einstein Data Insights: Quick Look](https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look) Trailhead module.
- Consider [Report Tips for Einstein Discovery for Reports](https://help.salesforce.com/s/articleView?id=analytics.ri_report_tips.htm&release=264.0.0&type=5 "Consider these tips to optimize your report analysis. To learn more, see Einstein Discovery for Reports: Limits and Allocations.").

To get insights into your report data:

1. Run a Tabular and Summary report that has at least 2 columns and 50 rows of data.
    
    For help with building a report, see [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&release=264.0.0&type=5 "When you have questions about your Salesforce data, like “How much revenue did we earn in the South East last quarter?”, “Which lead source is generating the most closed opportunities?”, or “What is the average age of all open cases?”, build a report to get the answers.") in Salesforce Help.
2. In the Toolbar, click **Analyze**.
    
    ![Run report and click the Analyze button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_analyze_button.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note If the **Analyze** button is visible but disabled, then be sure to enable **Detail Rows** at the bottom of the run page. The **Insights** button is enabled only when **Detail Rows** is enabled.
    
    If there are no existing analyses on a report, Einstein Discovery for Reports automatically runs an initial analysis. Einstein counts the number of values (frequency count) in the report and looks for statistically significant occurrences of values in the report data.
    
    ![Einstein Discovery in Reports shows you progress while it analyzes your report data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_analyzing.png)
    
    Einstein displays the results of its Occurrences analysis.
    
    ![Einstein Discovery in Reports shows the results of its occurrences analysis.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_occurrences.png)
    
    You can initiate a new insight by clicking the Einstein icon and move on to Step 3.
    
    ![Using the Einstein button to start a new insight.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_new_insight.png)
    
    Otherwise, you can filter to a specific insight by clicking it.
    
    ![Attrition descriptive insights.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_occurrences_insights.png)
    
    When you finish scrolling through the Occurrences insights, click Home on the toolbar to create other analyses.
    
    ![Home button on the far right side of the toolbar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_home.png)
    
    The Einstein Discovery for Reports panel appears.
    
    ![Einstein Discovery in Reports prompts you to select an outcome for analysis as well as whether to minimize or maximize that outcome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_goal.png)
    
    If you see a **My Past Analyses** for this report, you can click one to run a past analysis, and then skip the next two steps.
3. If you want, change the focus of Einstein’s analysis. From **I Want to Analyze**, select a different outcome from the list of candidate report columns, or select **Occurrences** if you want to analyze the number of times (frequency count) a value has occurred. From **with a goal to** dropdown, select whether you want Einstein’s analysis to **Maximize** or **Minimize** the outcome. If you can’t find the variable you want, edit the report and add the desired column. Outcomes can be numeric fields (measures) or text fields with two values (such as w/lost, churn/not-churn, or public/private).
4. Click **Create Analysis**.
    
    Einstein begins analyzing your report data. When finished, Einstein shows you a summary of the findings (1) and the report columns (2), ranked by correlation to the goal you selected.
    
    ![Einstein analyzes your report data, shows a summary of the results, and shows report columns ranked by correlation percentage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_correlation.png)
    
    - If this analysis was run previously, Einstein displays a change summary that shows you the net difference between versions. To compare versions side-by-side, click the summary.
        
        ![Einstein analyzes your report and produces a list of insights.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_compare_versions.png)
    - The higher the correlation, expressed as a percentage, the stronger the statistical relationship, and the more likely it's worth a closer look.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
        
        Note Keep in mind that correlation is not causation. Correlation merely describes the strength of association between variables, not whether they causally affect each other.
5. Scroll down to review the list of insights that Einstein uncovered in its analysis.
    
    ![Einstein analyzes your report and produces a list of insights.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_insights_list.png)
    
    Einstein lists insights in order of statistical significance, starting with the insights that have the highest impact on the goal.
6. Click an insight that you're interested in learning more about.
    
    ![Expanded insight showing insight details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_insight_detail.png)
    
    Each insight contains a name, a chart, a summary headline, and descriptive text (insight title and supporting details).
    
    To display details about a particular segment in the chart, hover over it.
    
    ![Hover over a chart segment to show details about the data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_insight_hover_chart.png)
7. You can filter the insights list in several ways:
    
    - To filter by keyword, enter text in the search box.
    - To filter the insights list by impact (positive or negative) on the goal you selected for analysis, click
        
        ![Filter insights by positive or negative impact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_insight_filter.png)
    - By default, the only insights you see are the most statistically significant insights. To see all insights, scroll to the bottom of the insights list, and click **Show insights that are not significant**.
        
        ![Click the link to display insights that are not statistically significant.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_show_insignificant.png)
8. To refresh your analysis and create an analysis version, click the refresh button.
    
    ![Refresh the analysis.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_refresh.png)
    
    Einstein begins analyzing your report data. When finished, Einstein updates the list of insights resulting from its analysis.