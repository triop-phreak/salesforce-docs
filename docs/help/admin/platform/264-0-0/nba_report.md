---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c05b25b092d95e9b2e2fe1e685758c1fe2503446167b7a89179531f39cd5177a
title: Report On and Track a Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/nba_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.nba_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14d872448b44a79ec6904bc37c592353e6d7f57a2c3caa5d11f964f40f289b79
description: Create a custom report type to report on and track recommendation data and strategy metrics. You can see the monthly total recommendations that a Salesforce org’s strategies served. And you can analyze which recommendations are accepted and rejected, who responds to them, and more.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Report On and Track a Recommendation

Create a custom report type to report on and track recommendation data and strategy metrics. You can see the monthly total recommendations that a Salesforce org’s strategies served. And you can analyze which recommendations are accepted and rejected, who responds to them, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.nba_ref_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Next Best Action.">View supported editions for Next Best Action</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d291736e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291736e60 ">To create, edit and delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291736e60 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291736e60 ">To view recommendation metrics data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291736e60 ">Modify All Data or Manage Next Best Action Strategies</td>

          </tr>
        </tbody>
      </table>

Salesforce updates recommendation strategy metrics each time a strategy is executed or a recommendation is accepted or rejected. Analyze usage metrics to better understand how your strategies are performing. Use this knowledge to improve your strategies’ logic and increase their effectiveness.

For example, run A/B tests on two different strategies and compare their relative performance. If your service agents accept more recommendations served from Strategy B, use metrics to discover why.

1. For complete instructions on creating custom report types, search for Create a Custom Report Type in Salesforce Help.
2. For strategy-level data that’s aggregated for each calendar month, use the Recommendation Strategy Metrics primary object. For recommendation-level details, use the Recommendation Reactions primary object instead.
3. Using the Recommendation Strategy Metrics primary object, combine fields from it (like Recommendation Source ID) and the related strategy (like Context Record Type). Using the Recommendation Reactions primary object, include fields to report on, such as Context Record ID, Created Date, Last Modified Date, Recommendation Score, and Source ID.
4. To analyze a strategy’s performance, group your strategy executions by recommendation source ID, and the number of times a recommendation was served, accepted, and rejected. To compare performance between two different strategies, group your strategy executions by recommendation source ID. Add useful metadata to your report, such as recommendation description and create date.
5. Deploy the report types you want to make available to users.
6. Let users know that they can create reports using these custom report types.
    
    ![An example report built from Recommendation Reactions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/next_best_action/nba_recommendation_report.png)
7. Users can also create dashboards from the custom report type.
    
    ![A dashboard built from Recommendation Strategy Metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/next_best_action/nba_metrics_dashboard.png)

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&language=en_US)
- [_Connect REST API Developer Guide:_ Recommendation Reaction](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_n_b_a_reaction.htm)