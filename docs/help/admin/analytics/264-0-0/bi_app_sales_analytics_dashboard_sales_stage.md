---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b28e02c6f567cdc313eb83d3e64ae4286ec79761963ed5978edb2f160f1a65b8
title: Sales Analytics Sales Stage Analysis Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_sales_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_sales_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78e56a81e52e94233d70cd2cf92115cb83771f4891977455aa1b4812d5fbe7ba
description: Shows how deals move through stages of the sales process and if deals are moving smoothly. Also reveals bottlenecks and exposes at-risk opportunities.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Sales Stage Analysis Dashboard

Shows how deals move through stages of the sales process and if deals are moving smoothly. Also reveals bottlenecks and exposes at-risk opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66353e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">To use CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">Use CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">To use Sales Analytics:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">Access Sales Cloud Analytics Templates and Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">Manage CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66353e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Multi Org Sales Analytics Version Only. Use the **Data Source**menu to select the org data to view in the dashboard.

![The Multi Org Sales Company Overview dashboard showing Data Source menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_multi_org_sales_dashboard_detail.png)

## Default Behavior and Recommended Options

Compares how long current opportunities currently take in each stage of your process with the same data for historical deals. Click a stage in the main chart and the chart to the right shows deal movement from that stage to others. The main chart shows historic and current average number of days deals spend in that stage.

By comparing current with historical data, the dashboard determines which deals are at risk and displays them in neglected, stalled, and pushed opportunities charts at bottom of dashboard.

Data comes from the Opportunity History table, which supports only the standard amount and stage name fields.

The Stage Name filter uses stage names in the standard StageName field in the Opportunities object.

## Wizard and Other Setup Options

The Sales Analytics dataflow determines neglected opportunities. Change the threshold from the default 60 days to your team’s preferred length of time using the Dataflow Editor. See [Configure the Dataflow with the Dataflow Editor](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflow_configure_editor.htm&release=264.0.0&type=5 "Use Dataflow Editor, a point-and-click interface, to build your dataflow logic from scratch. Add transformations to determine what source data to use, how to transform that data, and which datasets to load the results into.").

## Datasets Used

- Opportunities
- Pipeline Trending

## KPI Calculations

Filters at Top

- **Account**. Account names related to opportunities in the dashboard.
- **Owner Name**. Names of opportunity owners. May include inactive users or users who do not own any deals in the selected period.
- **Owner Role**. Role name of opportunity owners.
- **Stage Name**. Names in the standard StageName field in the Opportunities object.
- **Record Type**. Opportunity record type names defined in your org.
- **Close Date**. Opportunity closed date based on Salesforce fiscal year settings.
- **Historical Time Frame**. Period used to calculate average time in stage.

Main Chart, Top

- **Historical Average**. Number of days each opportunity stay in each stage. Average days in stage for all opportunities in the OpportunityHistory object, based on period set in **Historical Time Frame** filter.
- **Open Opportunities**. Number of days current open opportunities stay in each stage. Average days in stage to date for all open opportunities with close dates within period selected in **Close Date** filter.

Opportunity Days in Each Stage. Shows number of opportunities moved from stage selected in main chart to other stages based on period set in **Historical Time Frame** filter.

Main Chart, Bottom

- Probability to close. Total closed won/Total opportunities based on the selected stage during period set in **Historical Time Frame** filter. If no stage is selected, shows win rate.
- Won Deals. Total amount won during period set in **Historical Time Frame** filter.
- Lost Deals. Total amount won during period set in **Historical Time Frame** filter.

Charts Below Main Chart

- Neglected Opportunities. Top open opportunities by amount that have not been touched in 60 days that are set to close in the selected period.
- Stalled Opportunities. Top open opportunities by amount that have stayed in current stage at least one day longer than historical average for all opportunities. Based on close date in the selected period.
- Pushed Opportunities. Top open opportunities by push count based on close date in the selected period.