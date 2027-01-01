---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fd951b260ad0ccbcb417aac35a3db385dd30ae237cc5edb682dd3f5deba19c1
title: Create Custom Report Types for Einstein Opportunity Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_opportunity_scoring_custom_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring_custom_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fb946bc1d70e1ed01bf187c1f10d01a7cc2c5fced38198e6f9a6850a6d45f33
description: Run reports that show how Einstein Opportunity Scoring impacts your business or what factors have the biggest affect on your deals. First, set up custom report types so that sales managers and other teammates can create the reports they need.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Create Custom Report Types for Einstein Opportunity Scoring

Run reports that show how Einstein Opportunity Scoring impacts your business or what factors have the biggest affect on your deals. First, set up custom report types so that sales managers and other teammates can create the reports they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to eligible customers for no extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2285e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e58 ">To create or update Opportunity Scoring custom report types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e58 ">Manage Custom Report Types AND Use Einstein Opportunity Scoring</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e58 ">To create or update custom reports types related to model factors:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e58 ">View Opportunity Scoring Model Factors AND Use Einstein Opportunity Scoring</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e58 ">To delete custom report types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e58 ">Modify All Data</td>
          </tr>
        </tbody>
      </table>

1. Make sure you’re familiar with custom report types and the general steps for creating and maintaining them.
2. Create custom report types with the appropriate object relationships, and configure them as necessary.
3. To get started, check out these examples of custom report types to use with Einstein Opportunity Scoring.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.630196936542667%">
              <col style="width:16.630196936542667%">
              <col style="width:14.00437636761488%">
              <col style="width:12.582056892778992%">
              <col style="width:40.153172866520784%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2285e96">Report type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2285e98">Lets teammates run reports that show</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2285e100">Primary Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2285e102">Related Objects</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2285e104">Make sure you also</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Report type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e96 ">Opportunity Scores by Bucket</td>
                <td data-label="Lets teammates run reports that show" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e98 ">Opportunities by score bucket (low, medium, high)</td>
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e100 ">Opportunities</td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e102 ">Opportunity Scores</td>
                <td data-label="Make sure you also" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e104 ">
                  <ul>
                    <li>Add the <samp class="parmname">Opportunity Score</samp> field to the Opportunity Score page
                      layout if you’re not using the default page layout.</li>
                    <li>Tell users to <a href="https://help.salesforce.com/articleView?id=reports_bucketing_adding.htm&amp;language=en_US" target="_blank">add a bucket column</a> when they create a
                      report with this report type.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Report type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e96 ">Opportunity Weighted Amount by Score</td>
                <td data-label="Lets teammates run reports that show" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e98 ">Opportunity amount weighted by score</td>
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e100 ">Opportunities</td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e102 ">Opportunity Scores</td>
                <td data-label="Make sure you also" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e104 ">
                  <ul>
                    <li>Add the <samp class="parmname">Opportunity Score</samp> field to the Opportunity Score page
                      layout if you’re not using the default page layout.</li>
                    <li>Tell users to do the following when they create a report with this report type.<ul>
                        <li>Group the report by the opportunity ID</li>
                        <li>Add a summary formula to the report. <code>Opportunity.Amount:SUM*(SCORE_Opportunity.Score:SUM/100)</code></li>
                      </ul>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Report type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e96 ">Orders Related to Opportunities with High Scores</td>
                <td data-label="Lets teammates run reports that show" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e98 ">Opportunities with a high score that have orders</td>
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e100 ">Opportunities</td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e102 ">
                  <p>Opportunity Scores</p>
                  <p style="margin-bottom:0;">Orders</p>
                </td>
                <td data-label="Make sure you also" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e104 ">
                  <ul>
                    <li>Add the <samp class="parmname">Opportunity Score</samp> field to the Opportunity Score page
                      layout if you’re not using the default page layout.</li>
                    <li>Enable Orders</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Report type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e96 ">Top Model Factors for Opportunities</td>
                <td data-label="Lets teammates run reports that show" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e98 ">Top positive and negative model factors for their opportunities</td>
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e100 ">Sales AI Score Model Factors</td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e102 ">–</td>
                <td data-label="Make sure you also" class="slds-cell-wrap" style="vertical-align:top;" headers="d2285e104 ">
                  <ul>
                    <li>Add the Cycle Type field to the report so that users can filter reports by
                      Opportunity Scoring model factors. After you create the report type, click
                      <strong class="uicontrol">Edit layout</strong>. Click <strong class="uicontrol">Add fields related via
                        lookup</strong>. Click the Sales AI Score Cycle object, and then select the Cycle
                      Type field.
                    </li>
                    <li>Tell users to do the following when they create a report with this report type.<ul>
                        <li>Filter the report by <kbd>status='Active'</kbd><span> and
                            <kbd>SalesAiScoreCycle.CycleType
                              ='OpportunityScoreModeling'</kbd></span>.</li>
                        <li>Sort the report by the Score Correlation field to see the top positive or negative
                          model factors.</li>
                        <li>Focus on the Factor Summary Org Language and Score Correlation fields.</li>
                      </ul>
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
4. Deploy the report types you want to make available.
5. Let your sales teams know that they can create reports using these custom report types.

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Add a Summary Formula Column to a Report](https://help.salesforce.com/s/articleView?id=analytics.building_custom_summary_formulas.htm&type=5&language=en_US)
- [Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring.htm&release=264.0.0&type=5 "Let artificial intelligence help you and your team focus on the right opportunities so you can close more deals. Each opportunity is given a score, from 1 to 99, which is available on opportunity records and list views. If you use forecasts in Salesforce, opportunity scores are also available on the forecasts page. Plus, use scores with reports, Process Builder, and workflows. Einstein Opportunity Scoring is available to users with or without a Sales Cloud Einstein license.")